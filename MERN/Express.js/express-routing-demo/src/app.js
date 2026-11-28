import express from "express";

import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";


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


// User routes
app.use("/users", userRoutes);


// Application routes
app.use("/applications", applicationRoutes);


export default app;