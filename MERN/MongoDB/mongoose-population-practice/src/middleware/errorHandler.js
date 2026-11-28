export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err.message);

  if (err.name === "CastError" || err.name === "BSONError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format"
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate document"
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};