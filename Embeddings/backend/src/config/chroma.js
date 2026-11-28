
import { ChromaClient } from "chromadb-client";
import dotenv from "dotenv";

dotenv.config();

export const chromaClient = new ChromaClient({
  path: process.env.CHROMA_URL || "http://localhost:8000",
});

export const connectChroma = async () => {
  try {
    const heartbeat = await chromaClient.heartbeat();

    console.log("ChromaDB connected successfully!");
    console.log("Heartbeat:", heartbeat);

    return heartbeat;
  } catch (error) {
    console.error("ChromaDB connection failed:", error.message);
    throw error;
  }
};
