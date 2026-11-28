
import mongoose from "mongoose";

// Define the fields and validation rules for a task.
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required."],
      trim: true,
      minlength: [3, "Title must contain at least 3 characters."],
      maxlength: [100, "Title cannot exceed 100 characters."]
    },

    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters."],
      default: ""
    },

    priority: {
      type: String,
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Priority must be Low, Medium, or High."
      },
      default: "Medium"
    },

    status: {
      type: String,
      enum: {
        values: ["Pending", "In Progress", "Completed"],
        message: "Choose a valid task status."
      },
      default: "Pending"
    }
  },
  {
    // Mongoose maintains createdAt and updatedAt automatically.
    timestamps: true
  }
);

// Mongoose maps the model to the "tasks" collection.
const Task = mongoose.model("Task", taskSchema);

export default Task;
