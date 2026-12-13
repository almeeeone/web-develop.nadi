import TaskRow from "./TaskRow.jsx";

export default function TaskList({ tasks, onStatusChange, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">Задачи не добавлены</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskRow
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
