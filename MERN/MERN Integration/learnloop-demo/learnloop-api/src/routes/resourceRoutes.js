
import express from "express";
import {
  getResources,
  createResource
} from "../controllers/resourceController.js";

const router = express.Router();

// GET /api/resources — list all resources.
router.get("/", getResources);

// POST /api/resources — create a resource.
router.post("/", createResource);

export default router;
