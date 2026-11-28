import express from "express";

import {
    getJobs,
    createJob
} from "../controllers/jobController.js";


const router = express.Router();


// Router-level middleware
router.use((req, res, next) => {

    console.log(
        "Job router middleware executed"
    );

    next();
});


// GET /jobs
router.get("/", getJobs);


// POST /jobs
router.post("/", createJob);


export default router;