import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Navigation from "./components/Navigation.jsx";
import Footer from "./components/Footer.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { getProgress } from "./utils/format.js";
import { tasks as defaultTasks } from "./data/tasks.js";

function readSavedList(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

const SORTERS = {
  deadline: (a, b) => a.endDate.localeCompare(b.endDate),
  title: (a, b) => a.title.localeCompare(b.title, "ru"),
  progress: (a, b) => getProgress(b.tasksDone, b.tasksTotal) - getProgress(a.tasksDone, a.tasksTotal),
};

export default function App() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState(() => readSavedList("pms.tasks", defaultTasks));
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("deadline");

  const projectsWithProgress = projects.map(project => {
    const projectTasks = tasks.filter(task => task.projectId === project.id);
    return {
      ...project,
      tasksTotal: projectTasks.length,
      tasksDone: projectTasks.filter(task => task.status === "done").length,
    };
  });

  const visibleProjects = projectsWithProgress
    .filter(project => status === "all" || project.status === status)
    .filter(project => project.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort(SORTERS[sort]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProjects() {
      try {
        const response = await fetch("/data/projects.json", { signal: controller.signal });
        if (!response.ok) {
          throw new Error("Сервер вернул статус " + response.status);
        }
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Ожидался массив проектов");
        if (!controller.signal.aborted) {
          setProjects(readSavedList("pms.projects", data));
        }
      } catch (error) {
        if (!controller.signal.aborted) setError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchProjects();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (isLoading || error) return;
    try {
      const storage = localStorage;
      const savedProjects = storage.getItem("pms.projects");
      storage.setItem("pms.projects", JSON.stringify(projects));

      try {
        storage.setItem("pms.tasks", JSON.stringify(tasks));
      } catch {
        // Вернуть предыдущий список проектов, если задачи сохранить не удалось.
        if (savedProjects === null) {
          storage.removeItem("pms.projects");
        } else {
          storage.setItem("pms.projects", savedProjects);
        }
      }
    } catch {
      // При недоступном хранилище данные остаются в состоянии приложения.
    }
  }, [isLoading, error, projects, tasks]);

  function handleCreate(project) {
    setProjects(previous => [...previous, project]);
  }

  function handleDelete(id) {
    setProjects(previous => previous.filter(project => project.id !== id));
    setTasks(previous => previous.filter(task => task.projectId !== id));
  }

  function handleStatusChange(id, nextStatus) {
    setProjects(previous => previous.map(project =>
      project.id === id ? { ...project, status: nextStatus } : project
    ));
  }

  function handleTaskStatusChange(id, nextStatus) {
    setTasks(previous => previous.map(task =>
      task.id === id ? { ...task, status: nextStatus } : task
    ));
  }

  function handleTaskDelete(id) {
    setTasks(previous => previous.filter(task => task.id !== id));
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Navigation />
        <main className="content">
          <Routes>
            <Route path="/" element={
              <ProjectsPage
                projects={projectsWithProgress}
                visibleProjects={visibleProjects}
                query={query}
                status={status}
                sort={sort}
                onSortChange={setSort}
                onQueryChange={setQuery}
                onStatusChange={setStatus}
                isLoading={isLoading}
                error={error}
                onCreate={handleCreate}
                onDelete={handleDelete}
                onProjectStatusChange={handleStatusChange}
              />
            } />
            <Route path="/projects/:id" element={
              <ProjectPage
                projects={projectsWithProgress}
                tasks={tasks}
                onTaskStatusChange={handleTaskStatusChange}
                onTaskDelete={handleTaskDelete}
                isLoading={isLoading}
                error={error}
              />
            } />
            <Route path="/tasks" element={
              <TasksPage
                tasks={tasks}
                onTaskStatusChange={handleTaskStatusChange}
                onTaskDelete={handleTaskDelete}
              />
            } />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
