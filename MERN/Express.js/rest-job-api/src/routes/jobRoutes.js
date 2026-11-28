import express from "express";

import {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob
} from "../controllers/jobController.js";


const router = express.Router();


// ==========================================
// Collection Routes
// ==========================================

// GET /api/v1/jobs
router.get("/", getJobs);


// POST /api/v1/jobs
router.post("/", createJob);


// ==========================================
// Individual Resource Routes
// ==========================================

// GET /api/v1/jobs/:id
router.get("/:id", getJobById);


// PATCH /api/v1/jobs/:id
router.patch("/:id", updateJob);


// DELETE /api/v1/jobs/:id
router.delete("/:id", deleteJob);


export default router;