import express from "express";
import {
  createUser,
  createJob,
  createApplication,
  getApplications
} from "../controllers/applicationController.js";

const router = express.Router();

router.post("/users", createUser);
router.post("/jobs", createJob);
router.post("/applications", createApplication);
router.get("/applications", getApplications);

export default router;