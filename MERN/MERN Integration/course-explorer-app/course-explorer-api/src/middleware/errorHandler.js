
import mongoose from "mongoose";

// Return a consistent JSON response for errors.
export function errorHandler(error, req, res, next) {
  console.error(error);

  // Handle Mongoose schema validation errors.
  if (error instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(error.errors).map(
      (item) => item.message
    );

    return res.status(400).json({
      success: false,
      message: "Course validation failed.",
      errors: messages
    });
  }

  // Handle malformed MongoDB ObjectId values if encountered.
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      message: "Invalid data format."
    });
  }

  // Do not expose stack traces or internal details to clients.
  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred."
  });
}
