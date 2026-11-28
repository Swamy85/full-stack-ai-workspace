import express from "express";
import Job from "../models/Job.js";

const router = express.Router();

// CREATE JOB
router.post("/", async (req, res) => {
    try {
        const job = await Job.create(req.body);

        res.status(201).json({
            success: true,
            message: "Job created successfully",
            data: job
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// GET ALL JOBS
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find();

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;