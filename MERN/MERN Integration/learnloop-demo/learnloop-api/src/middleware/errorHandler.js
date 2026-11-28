
import mongoose from "mongoose";

// Return consistent JSON errors to API clients.
export function errorHandler(error, req, res, next) {
  console.error(error);

  // Handle Mongoose schema validation failures.
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      success: false,
      message: "Resource validation failed.",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  // Handle invalid database value formats.
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      message: "Invalid data format."
    });
  }

  // Handle known application errors.
  if (error.statusCode && error.statusCode < 500) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  // Handle malformed JSON bodies.
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({
      success: false,
      message: "Request body contains invalid JSON."
    });
  }

  // Do not expose internal stack traces to the browser.
  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred."
  });
}
