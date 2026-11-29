
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const uploadDir = path.join(
  __dirname,
  "../../uploads"
);

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname)
      .toLowerCase();

    const safeName = `${Date.now()}-${crypto.randomUUID()}${extension}`;

    cb(null, safeName);
  }
});

const allowedTypes = {
  ".pdf": "application/pdf",
  ".txt": "text/plain",
  ".docx":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
};

const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname)
    .toLowerCase();

  const expectedMime = allowedTypes[extension];

  if (!expectedMime || file.mimetype !== expectedMime) {
    return cb(new Error("Unsupported file type"));
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1
  }
});

export default upload;
