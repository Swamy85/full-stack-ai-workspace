import express from "express";
import jobRoutes from "./routes/jobRoutes.js";

const app = express();

// Parse JSON request bodies.
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Mongoose Job API is running"
    });
});

// Job routes
app.use("/api/jobs", jobRoutes);

export default app;