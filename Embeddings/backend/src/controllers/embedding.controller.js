import { generateEmbedding } from "../services/embedding.service.js";

export const generateEmbeddingController = async (req, res) => {
  try {
    const { text, type = "document" } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        success: false,
        error: "Input text must be a non-empty string.",
      });
    }

    if (!["document", "query"].includes(type)) {
      return res.status(400).json({
        success: false,
        error: 'Type must be either "document" or "query".',
      });
    }

    const embedding = await generateEmbedding(text, type);

    res.json({
      success: true,
      data: {
        embedding,
        dimensions: embedding.length,
        type,
      },
    });
  } catch (error) {
    console.error("Embedding generation error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Internal server error",
    });
  }
};