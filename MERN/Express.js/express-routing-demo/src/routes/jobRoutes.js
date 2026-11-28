import express from "express";

import {
    getJobs,
    createJob
} from "../controllers/jobController.js";


// Create router
const router = express.Router();


// GET /jobs
router.get("/", getJobs);


// POST /jobs
router.post("/", createJob);


// Export router
export default router;