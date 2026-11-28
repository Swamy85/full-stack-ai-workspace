export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err.message);

  // Duplicate key error (e.g., duplicate application or email)
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate record: This entry already exists"
    });
  }

  // Invalid ObjectId format
  if (err.name === "CastError" || err.name === "BSONError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format"
    });
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};