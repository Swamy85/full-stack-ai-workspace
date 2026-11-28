
import express from "express";

import {
  getTasks,
  getTask,
  postTask,
  putTask,
  removeTask
} from "../controllers/taskController.js";

const router = express.Router();

// Read the complete task collection.
router.get("/", getTasks);

// Read a specific task.
router.get("/:id", getTask);

// Create a new task.
router.post("/", postTask);

// Replace the task's editable fields.
router.put("/:id", putTask);

// Delete a specific task.
router.delete("/:id", removeTask);

export default router;
