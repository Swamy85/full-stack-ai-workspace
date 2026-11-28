
import mongoose from "mongoose";
import Task from "../models/Task.js";

// Error type used when a requested task cannot be found.
export class TaskServiceError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "TaskServiceError";
    this.statusCode = statusCode;
  }
}

// Check that a supplied ID is a valid MongoDB ObjectId.
function validateTaskId(id) {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw new TaskServiceError("Invalid task ID.", 400);
  }
}

// Retrieve every task, newest first.
export async function listTasks() {
  return Task.find().sort({ createdAt: -1 });
}

// Retrieve one task by its MongoDB ID.
export async function findTaskById(id) {
  validateTaskId(id);

  const task = await Task.findById(id);

  if (!task) {
    throw new TaskServiceError("Task not found.", 404);
  }

  return task;
}

// Create a task after validating the incoming fields.
export async function createTask(input) {
  const { title, description, priority, status } = input;

  if (typeof title !== "string" || title.trim().length < 3) {
    throw new TaskServiceError(
      "Title must contain at least 3 characters."
    );
  }

  // Mongoose validates priority, status and description constraints.
  return Task.create({
    title: title.trim(),
    description: description ?? "",
    priority: priority ?? "Medium",
    status: status ?? "Pending"
  });
}

// Update the task's fields using a full PUT-style update.
export async function updateTask(id, input) {
  validateTaskId(id);

  const { title, description, priority, status } = input;

  // PUT requires a valid title; other fields have defaults.
  if (typeof title !== "string" || title.trim().length < 3) {
    throw new TaskServiceError(
      "Title must contain at least 3 characters."
    );
  }

  const updatedTask = await Task.findByIdAndUpdate(
    id,
    {
      title: title.trim(),
      description: description ?? "",
      priority: priority ?? "Medium",
      status: status ?? "Pending"
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!updatedTask) {
    throw new TaskServiceError("Task not found.", 404);
  }

  return updatedTask;
}

// Delete a task by its MongoDB ID.
export async function deleteTask(id) {
  validateTaskId(id);

  const deletedTask = await Task.findByIdAndDelete(id);

  if (!deletedTask) {
    throw new TaskServiceError("Task not found.", 404);
  }

  return deletedTask;
}
