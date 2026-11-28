// Convert errors into consistent JSON responses.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error.";

  // Invalid JSON sent in the request body.
  if (error instanceof SyntaxError && "body" in error) {
    statusCode = 400;
    message = "Request body contains invalid JSON.";
  }

  // Mongoose schema validation errors.
  if (error.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(" ");
  }

  // Invalid values that cannot be converted to the expected type.
  if (error.name === "CastError") {
    statusCode = 400;
    message = "One or more values have an invalid format.";
  }

  // Keep internal error details out of production responses.
  if (statusCode >= 500) {
    console.error(error);
    message = "Something went wrong on the server.";
  }

  return res.status(statusCode).json({
    success: false,
    message
  });
}