export const errorHandler = (err, req, res, next) => {

  console.error("❌ Error:", err.message);


  // ==========================================
  // MONGOOSE VALIDATION ERROR
  // ==========================================

  if (err.name === "ValidationError") {

    const errors = Object.values(err.errors).map(
      (error) => ({
        field: error.path,
        message: error.message
      })
    );

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors
    });
  }


  // ==========================================
  // INVALID OBJECT ID
  // ==========================================

  if (err.name === "CastError") {

    return res.status(400).json({
      success: false,
      message: "Invalid job ID"
    });
  }


  // ==========================================
  // GENERAL ERROR
  // ==========================================

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};