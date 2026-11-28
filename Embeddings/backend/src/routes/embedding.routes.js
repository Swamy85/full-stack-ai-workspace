import express from "express";
import { generateEmbeddingController } from "../controllers/embedding.controller.js";

const router = express.Router();

router.post("/generate", generateEmbeddingController);

export default router;