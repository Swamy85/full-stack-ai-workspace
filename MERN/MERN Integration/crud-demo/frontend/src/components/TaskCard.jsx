
function TaskCard({ task, onEdit, onDelete, deleting }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          {task.priority} priority
        </span>

        <span className={`status status-${task.status.toLowerCase().replaceAll(" ", "-")}`}>
          {task.status}
        </span>
      </div>

      <h3>{task.title}</h3>

      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      <div className="task-meta">
        <span>
          Created{" "}
          {new Date(task.createdAt).toLocaleDateString("en-IN")}
        </span>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="edit-button"
          onClick={() => onEdit(task)}
          disabled={deleting}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(task)}
          disabled={deleting}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
