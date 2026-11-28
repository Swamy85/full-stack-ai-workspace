import express from "express";

import config from "./config/config.js";

import jobRoutes from "./routes/jobRoutes.js";

// Create Express application
const app = express();

// --------------------------------
// Built-in middleware
// --------------------------------

// Parse JSON request bodies
app.use(
    express.json()
);

// --------------------------------
// Basic routes
// --------------------------------

app.get(
    "/",
    (req, res) => {

        res.json({
            message:
                "Job Portal API is running",
            environment:
                config.environment
        });

    }
);

app.get(
    "/health",
    (req, res) => {

        res.status(200).json({
            status: "OK"
        });

    }
);

// --------------------------------
// Job routes
// --------------------------------

app.use(
    "/jobs",
    jobRoutes
);

// --------------------------------
// Start server
// --------------------------------

app.listen(
    config.port,
    () => {

        console.log(
            `Job Portal API running at http://localhost:${config.port}`
        );

        console.log(
            `Environment: ${config.environment}`
        );

    }
);