import express from "express";

import {
    getJobs,
    getJobById
} from "../controller/jobController.js";


const router = express.Router();


// GET /jobs
router.get("/", getJobs);


// GET /jobs/:id
router.get("/:id", getJobById);


export default router;