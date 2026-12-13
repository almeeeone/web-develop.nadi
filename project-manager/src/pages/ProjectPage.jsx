import { Link, useParams } from "react-router-dom";
import ProgressBar from "../components/ProgressBar.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import TaskList from "../components/TaskList.jsx";
import { formatDate } from "../utils/format.js";

export default function ProjectPage({ projects, tasks, onTaskStatusChange, onTaskDelete, isLoading, error }) {
  const { id } = useParams();
  if (isLoading) return <p className="loading" role="status">Загрузка проектов...</p>;
  if (error) return <p className="error" role="alert">Не удалось загрузить данные. Обновите страницу.</p>;

  const project = projects.find(item => item.id === Number(id));
  if (!project) {
    return (
      <div>
        <p className="empty">Проект не найден.</p>
        <Link to="/">Вернуться к списку проектов</Link>
      </div>
    );
  }

  const projectTasks = tasks.filter(task => task.projectId === project.id);

  return (
    <article className="project-page">
      <Link to="/" className="back-link">← К списку проектов</Link>
      <h2>{project.title}</h2>
      <p>Заказчик: {project.client}</p>
      <p>Руководитель: {project.manager}</p>
      <p>Срок завершения: {formatDate(project.endDate)}</p>
      <StatusBadge status={project.status} />
      <ProgressBar done={project.tasksDone} total={project.tasksTotal} />
      <h3>Задачи проекта ({projectTasks.length})</h3>
      <TaskList tasks={projectTasks} onStatusChange={onTaskStatusChange} onDelete={onTaskDelete} />
    </article>
  );
}
