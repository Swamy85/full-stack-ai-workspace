import express from "express";
import cors from "cors";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Allow the Vite frontend to access the API.
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

// Parse JSON request bodies before routes access req.body.
app.use(express.json({ limit: "20kb" }));

// Health-check endpoint.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FeedbackFlow API is running."
  });
});

// Register the feedback endpoints.
app.use("/api/feedback", feedbackRoutes);

// Register these after all valid routes.
app.use(notFound);
app.use(errorHandler);

export default app;