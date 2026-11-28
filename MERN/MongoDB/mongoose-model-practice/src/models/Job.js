import mongoose from "mongoose";

// Job schema defines the structure of a job document
const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      minlength: [3, "Job title must be at least 3 characters"],
      maxlength: [100, "Job title cannot exceed 100 characters"]
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true
    },

    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [0, "Salary cannot be negative"]
    },

    workMode: {
      type: String,
      required: true,
      enum: ["Remote", "Hybrid", "On-site"]
    },

    skills: {
      type: [String],
      required: true
    },

    experience: {
      type: Number,
      required: true,
      min: 0
    }
  },

  {
    timestamps: true
  }
);

// Create Mongoose model
const Job = mongoose.model("Job", jobSchema);

export default Job;