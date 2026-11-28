import express from "express";

import {
    getJobs,
    createJob,
    getJobById,
    deleteJob,
    protectedRoute,
    employerOnly,
    rateLimitDemo,
    serverError
} from "../controllers/jobController.js";


const router = express.Router();


// ==========================================
// Jobs
// ==========================================

router.get("/", getJobs);

router.post("/", createJob);

router.get("/:id", getJobById);

router.delete("/:id", deleteJob);


// ==========================================
// Status Code Demonstrations
// ==========================================

router.get(
    "/demo/auth",
    protectedRoute
);

router.get(
    "/demo/employer",
    employerOnly
);

router.get(
    "/demo/rate-limit",
    rateLimitDemo
);

router.get(
    "/demo/server-error",
    serverError
);


export default router;