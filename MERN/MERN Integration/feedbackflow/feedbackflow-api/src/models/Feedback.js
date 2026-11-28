import mongoose from "mongoose";

// Define the structure and validation rules for feedback documents.
const feedbackSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      minlength: [2, "Name must contain at least 2 characters."],
      maxlength: [80, "Name cannot exceed 80 characters."]
    },

    email: {
      type: String,
      required: [true, "Email is required."],
      trim: true,
      lowercase: true,
      maxlength: [254, "Email is too long."],
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Enter a valid email address."
      ]
    },

    topic: {
      type: String,
      required: [true, "Please select a topic."],
      enum: {
        values: ["Website", "Course", "Support", "Other"],
        message: "Select a valid feedback topic."
      }
    },

    rating: {
      type: Number,
      required: [true, "Please provide a rating."],
      min: [1, "Rating must be at least 1."],
      max: [5, "Rating cannot exceed 5."],
      validate: {
        validator: Number.isInteger,
        message: "Rating must be a whole number."
      }
    },

    message: {
      type: String,
      required: [true, "Feedback message is required."],
      trim: true,
      minlength: [10, "Message must contain at least 10 characters."],
      maxlength: [1000, "Message cannot exceed 1000 characters."]
    }
  },
  {
    // Automatically add createdAt and updatedAt fields.
    timestamps: true
  }
);

// Create the Mongoose model used to read and save feedback.
const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;