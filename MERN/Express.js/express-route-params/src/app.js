import express from "express";

import jobRoutes from "./routes/jobRoutes.js";


const app = express();


// Parse JSON request bodies
app.use(express.json());


// Home route
app.get("/", (req, res) => {

    res.json({
        message: "Job Portal API is running"
    });
});


// Health route
app.get("/health", (req, res) => {

    res.status(200).json({
        status: "OK"
    });
});


// Job routes
app.use("/jobs", jobRoutes);


export default app;