
import mongoose from "mongoose";
import { TaskServiceError } from "../services/taskService.js";

// Convert backend errors into consistent JSON responses.
export function errorHandler(error, req, res, next) {
  console.error(error);

  // Errors deliberately raised by the task service.
  if (error instanceof TaskServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  // Schema validation errors.
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      success: false,
      message: "Task validation failed.",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  // Invalid MongoDB value formats.
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      message: "Invalid data format."
    });
  }

  // Malformed JSON request bodies.
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({
      success: false,
      message: "Request body contains invalid JSON."
    });
  }

  // Hide internal details from API clients.
  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred."
  });
}
