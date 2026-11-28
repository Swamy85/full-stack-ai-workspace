
import dotenv from "dotenv";

dotenv.config();

const OLLAMA_URL =
  process.env.OLLAMA_URL || "http://localhost:11434";

const EMBEDDING_MODEL =
  process.env.EMBEDDING_MODEL || "nomic-embed-text:v1.5";

export const generateEmbedding = async (
  text,
  type = "document"
) => {
  if (!text || typeof text !== "string") {
    throw new Error("Input text must be a non-empty string.");
  }

  const prefix =
    type === "query"
      ? "search_query: "
      : "search_document: ";

  const response = await fetch(`${OLLAMA_URL}/api/embed`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: `${prefix}${text}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.status}`);
  }

  const data = await response.json();
  const embedding = data.embeddings?.[0];

  if (!embedding || embedding.length !== 768) {
    throw new Error("Invalid embedding returned by Ollama.");
  }

  return embedding;
};
