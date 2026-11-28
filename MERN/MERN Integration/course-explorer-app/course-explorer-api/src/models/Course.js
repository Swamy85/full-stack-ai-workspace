
import mongoose from "mongoose";

// Define the structure and validation rules for each course document.
const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course title is required."],
      trim: true,
      minlength: [3, "Title must contain at least 3 characters."],
      maxlength: [100, "Title cannot exceed 100 characters."]
    },

    instructor: {
      type: String,
      required: [true, "Instructor name is required."],
      trim: true,
      minlength: [2, "Instructor name must contain at least 2 characters."]
    },

    category: {
      type: String,
      required: [true, "Course category is required."],
      trim: true
    },

    durationHours: {
      type: Number,
      required: [true, "Course duration is required."],
      min: [1, "Duration must be at least 1 hour."]
    },

    level: {
      type: String,
      enum: {
        values: ["Beginner", "Intermediate", "Advanced"],
        message: "Level must be Beginner, Intermediate, or Advanced."
      },
      default: "Beginner"
    }
  },
  {
    // Mongoose automatically adds createdAt and updatedAt fields.
    timestamps: true
  }
);

// Export the model used by the controller.
const Course = mongoose.model("Course", courseSchema);

export default Course;
