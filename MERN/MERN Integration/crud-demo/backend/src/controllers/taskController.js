
import {
  listTasks,
  findTaskById,
  createTask,
  updateTask,
  deleteTask
} from "../services/taskService.js";

// GET /api/tasks
export async function getTasks(req, res, next) {
  try {
    const tasks = await listTasks();

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/tasks/:id
export async function getTask(req, res, next) {
  try {
    const task = await findTaskById(req.params.id);

    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/tasks
export async function postTask(req, res, next) {
  try {
    const task = await createTask(req.body);

    return res.status(201).json({
      success: true,
      message: "Task created successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/tasks/:id
export async function putTask(req, res, next) {
  try {
    const task = await updateTask(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Task updated successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/tasks/:id
export async function removeTask(req, res, next) {
  try {
    const task = await deleteTask(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
}
