
import express from "express";
import cors from "cors";

import taskRoutes from "./routes/taskRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Allow the React/Vite development origin.
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

// Parse JSON request bodies.
app.use(express.json());

// Health endpoint.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskForge API is running."
  });
});

// Mount all CRUD endpoints.
app.use("/api/tasks", taskRoutes);

// Return JSON for unknown routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Keep the error handler after the routes.
app.use(errorHandler);

export default app;
