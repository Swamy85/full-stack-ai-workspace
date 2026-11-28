
import express from "express";
import cors from "cors";

import courseRoutes from "./routes/courseRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Allow requests from the Vite development server.
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

// Parse JSON request bodies so controllers can read req.body.
app.use(express.json());

// A simple health endpoint confirms that Express is responding.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Course Explorer API is running."
  });
});

// Mount the course routes under /api/courses.
app.use("/api/courses", courseRoutes);

// Return JSON for URLs that don't match any route.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Error middleware must be registered after the routes.
app.use(errorHandler);

export default app;
