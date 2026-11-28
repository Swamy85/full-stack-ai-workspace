import express from "express";

import jobRoutes from "./routes/jobRoutes.js";

import { requestId } from "./middleware/requestId.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";


const app = express();


// ========================================
// Global Middleware
// ========================================

// Parse JSON request bodies
app.use(express.json());

// Add request ID
app.use(requestId);


// ========================================
// Health Check
// ========================================

app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Job Portal API is running"
    });
});


// ========================================
// Routes
// ========================================

app.use("/jobs", jobRoutes);


// ========================================
// 404 Handler
// ========================================

// Runs when no route matched
app.use(notFound);


// ========================================
// Centralized Error Handler
// ========================================

// Must come AFTER routes and 404 handler
app.use(errorHandler);


export default app;