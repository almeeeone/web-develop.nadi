import ProjectCard from "./ProjectCard.jsx";

export default function ProjectList({ projects, onDelete, onStatusChange }) {
  if (projects.length === 0) {
    return <p className="empty">Проекты не найдены. Измените условия отбора.</p>;
  }

  return (
    <section className="project-list">
      {projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </section>
  );
}
