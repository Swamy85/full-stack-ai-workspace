import express from "express";

import {
    getJobs,
    getJobById,
    createJob
} from "../controllers/jobController.js";


const router = express.Router();


// GET /jobs
router.get("/", getJobs);


// GET /jobs/:id
router.get("/:id", getJobById);


// POST /jobs
router.post("/", createJob);


export default router;