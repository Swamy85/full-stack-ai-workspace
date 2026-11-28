import express from "express";

import {
    getJobs
} from "../controllers/jobController.js";


const router = express.Router();


// GET /jobs
// GET /jobs?location=Hyderabad
// GET /jobs?search=developer
// GET /jobs?role=Java
// GET /jobs?category=Frontend
// GET /jobs?sort=salary
router.get("/", getJobs);


export default router;