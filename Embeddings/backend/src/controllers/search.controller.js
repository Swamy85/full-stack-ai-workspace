import { searchDocuments } from "../services/search.service.js";

export const searchController = async (req, res) => {
  try {
    const { query, limit = 5, numCandidates = 100 } = req.body;

    if (!query || typeof query !== "string") {
      return res.status(400).json({
        success: false,
        error: "Search query is required.",
      });
    }

    const results = await searchDocuments(query, limit, numCandidates);

    res.json({
      success: true,
      data: results,
      count: results.length,
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Internal server error",
    });
  }
};