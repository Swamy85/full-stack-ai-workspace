
import mongoose from "mongoose";
import { ServiceError } from "../services/eventService.js";

// Convert known failures into useful HTTP responses.
export function errorHandler(error, req, res, next) {
  console.error(error);

  // Errors intentionally raised by the service layer.
  if (error instanceof ServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  // Mongoose schema validation failures.
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      success: false,
      message: "Event validation failed.",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  // Invalid MongoDB field values.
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
