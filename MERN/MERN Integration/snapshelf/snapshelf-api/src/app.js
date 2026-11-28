import express from "express";
import cors from "cors";
import multer from "multer";
import uploadRoutes from "./routes/uploadRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SnapShelf API is running"
  });
});

app.use("/api/uploads", uploadRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use((error, req, res, next) => {
  console.error(error.message);

  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "File exceeds the 5 MB size limit"
        : error.code === "LIMIT_FILE_COUNT"
          ? "Only one file may be uploaded at a time"
          : "Upload limits were exceeded";

    return res.status(400).json({
      success: false,
      message
    });
  }

  const statusCode = error.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: statusCode === 500
      ? "An unexpected server error occurred"
      : error.message
  });
});

export default app;