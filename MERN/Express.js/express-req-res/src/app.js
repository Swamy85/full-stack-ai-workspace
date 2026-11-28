import express from "express";

import jobRoutes from "./routes/jobRoutes.js";


const app = express();


// ----------------------------------
// Middleware
// ----------------------------------

// Parse JSON request bodies
app.use(express.json());


// ----------------------------------
// Home Route
// ----------------------------------

app.get("/", (req, res) => {

    return res.status(200).json({

        message:
            "Job Portal API is running"
    });
});


// ----------------------------------
// Request Information Route
// ----------------------------------

app.get("/request-info", (req, res) => {

    return res.status(200).json({

        method: req.method,

        url: req.url,

        path: req.path,

        userAgent: req.headers["user-agent"],

        contentType:
            req.headers["content-type"] || null,

        ip: req.ip
    });
});


// ----------------------------------
// Job Routes
// ----------------------------------

app.use("/jobs", jobRoutes);


// ----------------------------------
// 404 Handler
// ----------------------------------

app.use((req, res) => {

    return res.status(404).json({

        success: false,

        message: "Route not found"
    });
});


export default app;