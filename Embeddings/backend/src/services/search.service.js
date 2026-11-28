
import { getCollection } from "../config/database.js";
import { generateEmbedding } from "./embedding.service.js";

export const searchDocuments = async (
  query,
  limit = 5,
  numCandidates = 100
) => {
  if (!query || typeof query !== "string") {
    throw new Error("Search query is required.");
  }

  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Limit must be a positive integer.");
  }

  if (
    !Number.isInteger(numCandidates) ||
    numCandidates < limit
  ) {
    throw new Error(
      "numCandidates must be an integer greater than or equal to limit."
    );
  }

  const queryVector = await generateEmbedding(query, "query");

  const collection = getCollection(
    process.env.COLLECTION_NAME
  );

  const results = await collection.aggregate([
    {
      $vectorSearch: {
        index: process.env.VECTOR_INDEX_NAME,
        path: "embedding",
        queryVector,
        numCandidates,
        limit
      }
    },
    {
      $project: {
        title: 1,
        content: 1,
        category: 1,
        score: {
          $meta: "vectorSearchScore"
        }
      }
    }
  ]).toArray();

  return results;
};
