import express from "express";

import jobRoutes from "./routes/jobRoutes.js";

import { requestId } from "./middleware/requestId.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";


const app = express();


// ==========================================
// Global Middleware
// ==========================================

app.use(express.json());

app.use(requestId);


// ==========================================
// Health Check
// ==========================================

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message:
            "Status Code API is running"
    });
});


// ==========================================
// Job Routes
// ==========================================

app.use(
    "/api/v1/jobs",
    jobRoutes
);


// ==========================================
// 404
// ==========================================

app.use(notFound);


// ==========================================
// Centralized Error Handler
// ==========================================

app.use(errorHandler);


export default app;