
import Course from "../models/Course.js";

// GET /api/courses
// Retrieve every course, newest first.
export async function getCourses(req, res, next) {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/courses
// Validate and save a new course.
export async function createCourse(req, res, next) {
  try {
    // Read the course fields sent by the React frontend.
    const { title, instructor, category, durationHours, level } = req.body;

    // Convert the duration to a number and reject invalid values.
    const duration = Number(durationHours);

    if (
      durationHours === undefined ||
      durationHours === null ||
      String(durationHours).trim() === "" ||
      !Number.isFinite(duration) ||
      duration < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Duration must be a valid number of at least 1 hour."
      });
    }

    // Mongoose applies the remaining schema validation when saving.
    const course = await Course.create({
      title,
      instructor,
      category,
      durationHours: duration,
      level
    });

    return res.status(201).json({
      success: true,
      message: "Course created successfully.",
      data: course
    });
  } catch (error) {
    next(error);
  }
}
