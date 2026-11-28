import { Router } from "express";
import {
  submitFeedback,
  getFeedback
} from "../controllers/feedbackController.js";

const router = Router();

// Save a new feedback entry.
router.post("/", submitFeedback);

// Retrieve the most recent feedback entries.
router.get("/", getFeedback);

export default router;