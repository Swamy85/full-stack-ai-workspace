
import express from "express";

import {
  createDocument,
  getDocumentById,
  getAllDocuments,
  updateDocument,
  deleteDocument,
} from "../services/pgvector-crud.service.js";

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const result = await createDocument(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    res.json(await getAllDocuments());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ ONE
router.get("/:id", async (req, res) => {
  try {
    const result = await getDocumentById(req.params.id);

    if (!result) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const result = await updateDocument(
      req.params.id,
      req.body
    );

    if (!result) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await deleteDocument(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
