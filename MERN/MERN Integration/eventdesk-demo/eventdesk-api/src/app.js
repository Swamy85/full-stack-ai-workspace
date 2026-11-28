
import express from "express";
import cors from "cors";

import eventRoutes from "./routes/eventRoutes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Permit the local React/Vite development origin.
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

// Parse incoming JSON request bodies.
app.use(express.json());

// Verify that the Express application is reachable.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventDesk API is running."
  });
});

// Mount the event API.
app.use("/api/events", eventRoutes);

// Register the 404 handler after application routes.
app.use(notFound);

// Register the error handler last.
app.use(errorHandler);

export default app;
