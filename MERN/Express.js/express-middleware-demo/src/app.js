import express from "express";

import jobRoutes from "./routes/jobRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import {
    requestLogger
} from "./middleware/requestLogger.js";

import {
    requestTimer
} from "./middleware/requestTimer.js";

import {
    requestId
} from "./middleware/requestId.js";


const app = express();


// ----------------------------------
// Global Middleware
// ----------------------------------

// Parse JSON
app.use(express.json());


// Log every request
app.use(requestLogger);


// Measure request duration
app.use(requestTimer);


// Generate request ID
app.use(requestId);


// ----------------------------------
// Home
// ----------------------------------

app.get("/", (req, res) => {

    return res.status(200).json({

        message:
            "Job Portal API is running",

        requestId:
            req.requestId
    });
});


// ----------------------------------
// Health
// ----------------------------------

app.get("/health", (req, res) => {

    return res.status(200).json({

        status: "OK",

        requestId:
            req.requestId
    });
});


// ----------------------------------
// Job Routes
// ----------------------------------

app.use(
    "/jobs",
    jobRoutes
);


// ----------------------------------
// Admin Routes
// ----------------------------------

app.use(
    "/admin",
    adminRoutes
);


// ----------------------------------
// 404 Handler
// ----------------------------------

app.use((req, res) => {

    return res.status(404).json({

        success: false,

        message: "Route not found",

        requestId:
            req.requestId
    });
});


export default app;