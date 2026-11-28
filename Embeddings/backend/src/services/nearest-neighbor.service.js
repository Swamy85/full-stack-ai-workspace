
import { euclideanDistance } from "./euclidean-distance.service.js";

export const findNearestNeighbors = (
  queryVector,
  documents,
  k = 3
) => {
  if (
    !Array.isArray(queryVector) ||
    queryVector.length === 0 ||
    !Array.isArray(documents)
  ) {
    throw new Error("Invalid query vector or documents.");
  }

  if (!Number.isInteger(k) || k < 1) {
    throw new Error("K must be a positive integer.");
  }

  // Calculate distance for each document
  const rankedDocuments = documents.map((document) => {
    if (
      !Array.isArray(document.embedding) ||
      document.embedding.length !== queryVector.length
    ) {
      throw new Error("Document vector dimensions must match.");
    }

    const distance = euclideanDistance(
      queryVector,
      document.embedding
    );

    return {
      ...document,
      distance
    };
  });

  // Sort by smallest distance
  rankedDocuments.sort(
    (a, b) => a.distance - b.distance
  );

  // Return the top K neighbors
  return rankedDocuments.slice(
    0,
    Math.min(k, rankedDocuments.length)
  );
};
