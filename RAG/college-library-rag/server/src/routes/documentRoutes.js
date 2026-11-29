
import express from "express";

const router = express.Router();

import upload from "../middleware/upload.js";

import {
  uploadDocument
} from "../controllers/documentController.js";

router.post(
  "/upload",
  upload.single("document"),
  uploadDocument
);

export default router;
