
import express from "express";
import {
  getEvents,
  postEvent
} from "../controllers/eventController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

// Retrieve all events.
router.get("/", asyncHandler(getEvents));

// Create an event.
router.post("/", asyncHandler(postEvent));

export default router;
