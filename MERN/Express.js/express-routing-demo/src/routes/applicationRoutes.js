import express from "express";

import {
    getApplications,
    createApplication
} from "../controllers/applicationController.js";


const router = express.Router();


// GET /applications
router.get("/", getApplications);


// POST /applications
router.post("/", createApplication);


export default router;