
import mongoose from "mongoose";

// Describe the structure of a learning resource.
const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Resource title is required."],
      trim: true,
      minlength: [3, "Title must contain at least 3 characters."],
      maxlength: [100, "Title cannot exceed 100 characters."]
    },

    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true
    },

    resourceType: {
      type: String,
      required: [true, "Resource type is required."],
      enum: {
        values: ["Course", "Article", "Video", "Documentation"],
        message: "Choose a valid resource type."
      }
    },

    url: {
      type: String,
      required: [true, "Resource URL is required."],
      trim: true,
      validate: {
        validator: (value) => {
          try {
            const parsed = new URL(value);
            return ["http:", "https:"].includes(parsed.protocol);
          } catch {
            return false;
          }
        },
        message: "Enter a valid HTTP or HTTPS URL."
      }
    }
  },
  {
    timestamps: true
  }
);

// Mongoose uses the "resources" collection by default.
const Resource = mongoose.model("Resource", resourceSchema);

export default Resource;
