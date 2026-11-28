import express from "express";

import {
    getJobs,
    getJobById,
    createJob,
    testError
} from "../controllers/jobController.js";

const router = express.Router();


// GET /jobs
router.get("/", getJobs);


// GET /jobs/error
// Put this before /:id so "error" isn't treated as an ID.
router.get("/error", testError);


// GET /jobs/:id
router.get("/:id", getJobById);


// POST /jobs
router.post("/", createJob);

export default router;