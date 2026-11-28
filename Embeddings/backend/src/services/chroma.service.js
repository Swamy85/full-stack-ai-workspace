
import { chromaClient } from "../config/chroma.js";
import { generateEmbedding } from "./embedding.service.js";

export const getChromaCollection = async () => {
  return await chromaClient.getOrCreateCollection({
    name: process.env.CHROMA_COLLECTION_NAME || "vectorlab_documents",
    metadata: {
      "hnsw:space": "cosine",
    },
  });
};

export const addChromaDocument = async ({
  id,
  title,
  content,
  category,
}) => {
  if (!id || !title || !content || !category) {
    throw new Error("All document fields are required.");
  }

  const collection = await getChromaCollection();

  const embedding = await generateEmbedding(content, "document");

  await collection.upsert({
    ids: [String(id)],
    embeddings: [embedding],
    documents: [content],
    metadatas: [
      {
        title,
        category,
        embeddingModel: process.env.EMBEDDING_MODEL,
      },
    ],
  });

  return {
    id: String(id),
    title,
    category,
    dimensions: embedding.length,
    message: "Document inserted into ChromaDB successfully!",
  };
};



export const searchChromaDocuments = async (
  query,
  limit = 5,
  filter = {}
) => {
  if (!query || typeof query !== "string") {
    throw new Error("Search query is required.");
  }

  const collection = await getChromaCollection();

  // Generate query embedding
  const queryEmbedding = await generateEmbedding(query, "query");

  // Prepare search options
  const searchOptions = {
    queryEmbeddings: [queryEmbedding],
    nResults: limit,
    include: ["documents", "metadatas", "distances"],
  };

  // Apply metadata filtering if provided
  if (Object.keys(filter).length > 0) {
    searchOptions.where = filter;
  }

  const results = await collection.query(searchOptions);

  return results.ids[0].map((id, index) => ({
    id,
    content: results.documents[0][index],
    metadata: results.metadatas[0][index],
    distance: results.distances[0][index],
    similarity: 1 - results.distances[0][index],
  }));
};
