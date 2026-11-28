
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Shared HTTP helper for all TaskForge API calls.
async function request(endpoint, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      }
    });
  } catch {
    throw new Error(
      "Cannot connect to TaskForge API. Check whether the backend is running."
    );
  }

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The API returned an invalid JSON response.");
  }

  // Convert HTTP errors into errors React can display.
  if (!response.ok) {
    throw new Error(
      result.message || `Request failed with status ${response.status}.`
    );
  }

  return result;
}

// READ: Retrieve all tasks.
export async function getTasks() {
  const result = await request("/tasks");
  return result.data;
}

// CREATE: Add a new task.
export async function createTask(taskData) {
  const result = await request("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData)
  });

  return result.data;
}

// UPDATE: Replace a task's editable fields.
export async function updateTask(id, taskData) {
  const result = await request(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(taskData)
  });

  return result.data;
}

// DELETE: Remove a task by its MongoDB ID.
export async function deleteTask(id) {
  const result = await request(`/tasks/${id}`, {
    method: "DELETE"
  });

  return result.data;
}
