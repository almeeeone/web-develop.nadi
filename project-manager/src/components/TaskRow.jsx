import { formatDate, isOverdue } from "../utils/format.js";
import StatusBadge from "./StatusBadge.jsx";

const STATUS_ORDER = ["new", "in-progress", "done"];

export default function TaskRow({ task, onStatusChange, onDelete }) {
  const overdue = isOverdue(task.deadline, task.status);
  const nextStatus = STATUS_ORDER[(STATUS_ORDER.indexOf(task.status) + 1) % STATUS_ORDER.length];

  return (
    <li className={overdue ? "task task--overdue" : "task"}>
      <div className="task__details">
        <strong>{task.title}</strong>
        <span>Исполнитель: {task.assignee}</span>
        <span>
          Срок: <time dateTime={task.deadline}>{formatDate(task.deadline)}</time>
        </span>
      </div>
      <div className="task__actions">
        <button
          type="button"
          className="task__status"
          aria-label={"Изменить статус: " + task.title}
          onClick={() => onStatusChange(task.id, nextStatus)}
        >
          <StatusBadge status={task.status} />
        </button>
        <button type="button" className="btn-danger" onClick={() => onDelete(task.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}
