import express from "express";

import {
  createJob,
  getJobs,
  updateJob,
  deleteJob
} from "../controllers/jobController.js";

const router = express.Router();


// CREATE
router.post("/", createJob);


// GET ALL
router.get("/", getJobs);


// UPDATE
router.patch("/:id", updateJob);


// DELETE
router.delete("/:id", deleteJob);


export default router;