import express from "express";

import {
  createUser,
  createJob,
  createApplication,
  getApplications,
  getApplicationById
} from "../controllers/applicationController.js";

const router = express.Router();

router.post("/users", createUser);
router.post("/jobs", createJob);

router.post("/applications", createApplication);
router.get("/applications", getApplications);
router.get("/applications/:id", getApplicationById);

export default router;