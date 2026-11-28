
import express from "express";
import cors from "cors";

import resourceRoutes from "./routes/resourceRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Allow requests from the local Vite frontend.
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

// Parse incoming JSON request bodies.
app.use(express.json());

// Health endpoint for checking API availability.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LearnLoop API is running."
  });
});

// Register the resource API.
app.use("/api/resources", resourceRoutes);

// Handle unmatched routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Register error middleware after routes.
app.use(errorHandler);

export default app;
