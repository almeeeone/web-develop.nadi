import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Toolbar from "../components/Toolbar.jsx";
import ProjectList from "../components/ProjectList.jsx";
import ProjectForm from "../components/ProjectForm.jsx";
import Modal from "../components/Modal.jsx";

export default function ProjectsPage({
  projects, visibleProjects, query, status, sort, onQueryChange, onStatusChange, onSortChange,
  isLoading, error, onCreate, onDelete, onProjectStatusChange,
}) {
  const [isModalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  function handleCreate(project) {
    onCreate(project);
    setModalOpen(false);
    navigate("/projects/" + project.id);
  }

  return (
    <>
      <h2>Проекты ({visibleProjects.length} из {projects.length})</h2>
      <button
        type="button"
        className="projects-create"
        disabled={isLoading || Boolean(error)}
        onClick={() => setModalOpen(true)}
      >
        Создать проект
      </button>
      <Toolbar
        query={query}
        status={status}
        sort={sort}
        onSortChange={onSortChange}
        onQueryChange={onQueryChange}
        onStatusChange={onStatusChange}
      />
      {isLoading && <p className="loading" role="status">Загрузка проектов...</p>}
      {!isLoading && error && (
        <p className="error" role="alert">Не удалось загрузить данные. Обновите страницу.</p>
      )}
      {!isLoading && !error && (
        <ProjectList
          projects={visibleProjects}
          onDelete={onDelete}
          onStatusChange={onProjectStatusChange}
        />
      )}
      {isModalOpen && (
        <Modal title="Новый проект" onClose={() => setModalOpen(false)}>
          <ProjectForm onCreate={handleCreate} />
        </Modal>
      )}
    </>
  );
}
