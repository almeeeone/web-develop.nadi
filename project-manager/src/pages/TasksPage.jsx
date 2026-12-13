import TaskList from "../components/TaskList.jsx";

export default function TasksPage({ tasks, onTaskStatusChange, onTaskDelete }) {
  return (
    <section>
      <h2>Мои задачи</h2>
      <TaskList tasks={tasks} onStatusChange={onTaskStatusChange} onDelete={onTaskDelete} />
    </section>
  );
}
