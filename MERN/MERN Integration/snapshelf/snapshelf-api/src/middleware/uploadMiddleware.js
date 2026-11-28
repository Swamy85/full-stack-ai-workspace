import multer from "multer";
import path from "node:path";
import { randomUUID } from "node:crypto";

const uploadDirectory = path.resolve("uploads");

const allowedTypes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png"
]);

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (req, file, callback) => {
    // Generate our own filename instead of trusting the user's filename.
    const extension = {
      "application/pdf": ".pdf",
      "image/jpeg": ".jpg",
      "image/png": ".png"
    }[file.mimetype];

    callback(null, `${randomUUID()}${extension}`);
  }
});

const fileFilter = (req, file, callback) => {
  if (!allowedTypes.has(file.mimetype)) {
    const error = new Error(
      "Only PDF, JPG, and PNG files are allowed"
    );

    error.statusCode = 400;
    return callback(error);
  }

  callback(null, true);
};

export const uploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
    fields: 2,
    fieldSize: 1024 * 10 // 10 KB per text field
  }
});