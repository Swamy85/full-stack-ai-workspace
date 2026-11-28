import express from "express";
import cors from "cors";

import jobRoutes from "./routes/jobRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();


// ==============================
// GLOBAL MIDDLEWARE
// ==============================

app.use(cors());

app.use(express.json());


// ==============================
// BASIC ROUTE
// ==============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Job Portal API is running 🚀"
  });
});


// ==============================
// JOB ROUTES
// ==============================

app.use("/api/jobs", jobRoutes);


// ==============================
// 404 ROUTE
// ==============================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});


// ==============================
// ERROR HANDLER
// ==============================

app.use(errorHandler);


export default app;