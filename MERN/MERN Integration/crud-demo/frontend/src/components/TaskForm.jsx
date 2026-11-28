
import { useEffect, useState } from "react";

// Values used when creating a new task.
const emptyTask = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending"
};

function TaskForm({ editingTask, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyTask);
  const [formError, setFormError] = useState("");

  // Fill the form when editing, or reset it when creating.
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || "",
        priority: editingTask.priority,
        status: editingTask.status
      });
    } else {
      setForm(emptyTask);
    }

    setFormError("");
  }, [editingTask]);

  // Update the changed form field.
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  // Validate and submit the task.
  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    if (form.title.trim().length < 3) {
      setFormError("Task title must contain at least 3 characters.");
      return;
    }

    if (form.description.trim().length > 500) {
      setFormError("Description cannot exceed 500 characters.");
      return;
    }

    try {
      await onSave({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        status: form.status
      });
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">
            {editingTask ? "UPDATE TASK" : "NEW TASK"}
          </p>
          <h2>{editingTask ? "Edit task" : "Create a task"}</h2>
        </div>
      </div>

      <label htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. Complete Java revision"
        maxLength={100}
        required
      />

      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Add a few details..."
        rows="3"
        maxLength={500}
      />

      <div className="form-row">
        <div>
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div>
          <label htmlFor="task-status">Status</label>
          <select
            id="task-status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : editingTask
              ? "Save changes"
              : "Create task"}
        </button>

        {editingTask && (
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
