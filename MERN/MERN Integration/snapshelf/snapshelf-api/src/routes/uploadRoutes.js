import { Router } from "express";
import {
  createUpload,
  getUploads,
  downloadUpload
} from "../controllers/uploadController.js";
import { uploadMiddleware } from "../middleware/uploadMiddleware.js";

const router = Router();

router.get("/", getUploads);

router.post(
  "/",
  uploadMiddleware.single("file"),
  createUpload
);

router.get("/:id/download", downloadUpload);

export default router;