
import { getCollection } from "../config/database.js";
import { generateEmbedding } from "./embedding.service.js";

export const saveDocument = async ({
  title,
  content,
  category,
  state,
  launchYear,
  schemeType
}) => {
  if (!title || !content || !category) {
    throw new Error(
      "Title, content and category are required."
    );
  }

  const embedding = await generateEmbedding(content);

  validateEmbedding(embedding);

  const collection = getCollection(
    process.env.COLLECTION_NAME
  );

  const document = {
    title,
    content,
    category,

    state: state || "India",

    launchYear: launchYear ?? null,

    schemeType: schemeType || "General",

    embedding,

    embeddingModel: process.env.EMBEDDING_MODEL,

    dimensions: embedding.length,

    createdAt: new Date()
  };

  const result = await collection.insertOne(document);

  return {
    id: result.insertedId,
    title,
    category,
    state: document.state,
    dimensions: embedding.length
  };
};

const validateEmbedding = (embedding) => {
  if (!Array.isArray(embedding)) {
    throw new Error("Embedding must be an array.");
  }

  if (embedding.length !== 768) {
    throw new Error(
      `Expected 768 dimensions, received ${embedding.length}.`
    );
  }

  const hasInvalidValue = embedding.some(
    value => !Number.isFinite(value)
  );

  if (hasInvalidValue) {
    throw new Error(
      "Embedding contains invalid numerical values."
    );
  }

  return true;
};