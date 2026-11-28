import { pinecone } from "../config/pinecone.js";

export const createPineconeIndex = async () => {
  const indexName =
    process.env.PINECONE_INDEX_NAME || "vectorlab-schemes";

  try {
    // Check whether the index already exists
    const existingIndexes = await pinecone.listIndexes();

    const exists = existingIndexes.indexes?.some(
      (index) => index.name === indexName
    );

    if (exists) {
      console.log("Index already exists:", indexName);

      return await pinecone.describeIndex(indexName);
    }

    // Create a new serverless vector index
    const indexModel = await pinecone.indexes.create({
      name: indexName,

      schema: {
        fields: {
          _values: {
            type: "dense_vector",
            dimension: 768,
            metric: "cosine",
          },
        },
      },

      deployment: {
        deploymentType: "managed",
        cloud: process.env.PINECONE_CLOUD || "aws",
        region: process.env.PINECONE_REGION || "us-east-1",
      },

      waitUntilReady: true,
    });

    console.log("Pinecone index created successfully!");
    console.log("Index:", indexModel.name);
    console.log("Host:", indexModel.host);

    return indexModel;

  } catch (error) {
    console.error("Pinecone index error:", error.message);
    throw error;
  }
};