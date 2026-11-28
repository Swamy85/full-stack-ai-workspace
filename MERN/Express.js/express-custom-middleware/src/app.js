import express from "express";

import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import {
    requestLogger
} from "./middleware/requestLogger.js";

import {
    requestId
} from "./middleware/requestId.js";


const app = express();


// ----------------------------------
// Global Middleware
// ----------------------------------

// Parse JSON
app.use(express.json());


// Request logger
app.use(requestLogger);


// Request ID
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
// Job Routes
// ----------------------------------

app.use(
    "/jobs",
    jobRoutes
);


// ----------------------------------
// User Routes
// ----------------------------------

app.use(
    "/users",
    userRoutes
);


// ----------------------------------
// 404
// ----------------------------------

app.use((req, res) => {

    return res.status(404).json({

        success: false,

        message:
            "Route not found",

        requestId:
            req.requestId
    });
});


export default app;