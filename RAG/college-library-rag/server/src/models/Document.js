
import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true
    },

    storedName: {
      type: String,
      required: true
    },

    fileType: {
      type: String,
      enum: ["pdf", "txt", "docx"],
      required: true
    },

    mimeType: {
      type: String,
      required: true
    },

    storagePath: {
      type: String,
      required: true
    },

    size: {
      type: Number,
      required: true
    },

    checksum: {
      type: String,
      required: true,
      unique: true
    },

    status: {
      type: String,
      enum: [
        "uploaded",
        "extracting",
        "processed",
        "failed"
      ],
      default: "uploaded"
    },

    totalChunks: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Document",
  documentSchema
);
