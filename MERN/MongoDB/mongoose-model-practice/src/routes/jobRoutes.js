import express from "express";

import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob
} from "../controllers/jobController.js";

const router = express.Router();


// CREATE
router.post("/", createJob);


// SEARCH / FILTER / PAGINATION
// Keep this BEFORE /:id
router.get("/search/jobs", getJobs);


// GET ALL
router.get("/", getJobs);


// GET ONE
router.get("/:id", getJobById);


// UPDATE
router.patch("/:id", updateJob);


// DELETE
router.delete("/:id", deleteJob);


export default router;