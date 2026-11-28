
import { useCallback, useEffect, useMemo, useState } from "react";

import TaskCard from "./components/TaskCard.jsx";
import TaskForm from "./components/TaskForm.jsx";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/taskApi.js";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // READ: Load the current tasks from MongoDB through the API.
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getTasks();
      setTasks(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Retrieve tasks when the application mounts.
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // CREATE or UPDATE depending on whether a task is being edited.
  async function handleSave(taskData) {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setSuccess("Task updated successfully.");
      } else {
        await createTask(taskData);
        setSuccess("Task created successfully.");
      }

      // Clear edit mode and retrieve the latest database records.
      setEditingTask(null);
      await loadTasks();
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setSaving(false);
    }
  }

  // DELETE a task after the user confirms the action.
  async function handleDelete(task) {
    const confirmed = window.confirm(
      `Delete "${task.title}"? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(task._id);
    setError("");
    setSuccess("");

    try {
      await deleteTask(task._id);
      setSuccess("Task deleted successfully.");

      // Leave edit mode if the deleted task was being edited.
      if (editingTask?._id === task._id) {
        setEditingTask(null);
      }

      await loadTasks();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDeletingId(null);
    }
  }

  // Filter the loaded tasks by search text and selected status.
  const filteredTasks = useMemo(() => {
    const term = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch = [
        task.title,
        task.description,
        task.priority,
        task.status
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  // Derive dashboard counts from the current task list.
  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">TASK MANAGEMENT</p>
          <h1>TaskForge</h1>
          <p>
            Plan your work, prioritize what matters, and track every task
            from start to completion.
          </p>
        </div>

        <div className="hero-badge">
          <span>YOUR WORKSPACE</span>
          <strong>{tasks.length} tasks</strong>
        </div>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total tasks</span>
          <strong>{tasks.length}</strong>
        </article>

        <article className="stat-card">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </article>

        <article className="stat-card">
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </article>
      </section>

      {error && (
        <div className="notice error-notice" role="alert">
          <strong>Request failed</strong>
          <p>{error}</p>
        </div>
      )}

      {success && !error && (
        <div className="notice success-notice" role="status">
          {success}
        </div>
      )}

      <section className="main-layout">
        <section className="panel form-panel">
          <TaskForm
            editingTask={editingTask}
            onSave={handleSave}
            onCancel={() => setEditingTask(null)}
            saving={saving}
          />
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR WORK</p>
              <h2>Task board</h2>
            </div>

            <button
              type="button"
              className="refresh-button"
              onClick={loadTasks}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          <div className="filters">
            <input
              type="search"
              aria-label="Search tasks"
              placeholder="Search tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              aria-label="Filter tasks by status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <p className="result-count">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>

          {loading ? (
            <div className="empty-state">Loading tasks from the API...</div>
          ) : filteredTasks.length > 0 ? (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                  deleting={deletingId === task._id}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>
                {tasks.length === 0
                  ? "No tasks created yet"
                  : "No matching tasks"}
              </h3>
              <p>
                {tasks.length === 0
                  ? "Create your first task using the form."
                  : "Change the search term or status filter."}
              </p>
            </div>
          )}
        </section>
      </section>

      <footer className="app-footer">
        TaskForge · React · Express · MongoDB
      </footer>
    </main>
  );
}

export default App;
