
import { generateEmbedding } from "./embedding.service.js";
import { cosineSimilarity } from "./similarity.service.js";

export const compareTexts = async (textA, textB) => {
  const [vectorA, vectorB] = await Promise.all([
    generateEmbedding(textA, "document"),
    generateEmbedding(textB, "document")
  ]);

  const score = cosineSimilarity(vectorA, vectorB);

  return {
    textA,
    textB,
    dimensions: vectorA.length,
    similarityScore: Number(score.toFixed(4))
  };
};
