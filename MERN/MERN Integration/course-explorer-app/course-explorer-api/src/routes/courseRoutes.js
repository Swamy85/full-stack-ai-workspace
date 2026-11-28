
import express from "express";
import {
  getCourses,
  createCourse
} from "../controllers/courseController.js";

const router = express.Router();

// GET /api/courses — list courses.
router.get("/", getCourses);

// POST /api/courses — add a course.
router.post("/", createCourse);

export default router;
