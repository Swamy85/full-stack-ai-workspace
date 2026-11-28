import express from "express";

import {
    getJobs,
    createJob,
    updateJob
} from "../controllers/jobController.js";

import {
    fakeAuth
} from "../middleware/fakeAuth.js";

import {
    requireRole
} from "../middleware/requireRole.js";

import {
    validateJob
} from "../middleware/validateJob.js";

import {
    requireJobOwner
} from "../middleware/requireJobOwner.js";


const router = express.Router();


// ----------------------------------
// Public route
// ----------------------------------

router.get(
    "/",
    getJobs
);


// ----------------------------------
// Create Job
// Authentication
// + Employer authorization
// + Validation
// ----------------------------------

router.post(
    "/",
    fakeAuth,
    requireRole("employer"),
    validateJob,
    createJob
);


// ----------------------------------
// Update Job
// Authentication
// + Employer authorization
// + Ownership
// ----------------------------------

router.patch(
    "/:id",
    fakeAuth,
    requireRole("employer"),
    requireJobOwner,
    validateJob,
    updateJob
);


export default router;