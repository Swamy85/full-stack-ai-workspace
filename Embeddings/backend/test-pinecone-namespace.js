import { pinecone } from "./src/config/pinecone.js";

const indexName = process.env.PINECONE_INDEX_NAME;

const indexModel = await pinecone.describeIndex(indexName);

const index = pinecone.index({
  host: indexModel.host,
});

// Create namespace
await index.createNamespace({
  name: "agriculture",
});

// Create another namespace
await index.createNamespace({
  name: "education",
});

// List namespaces
const namespaces = await index.listNamespaces();

console.log("Available namespaces:");
console.log(namespaces);

process.exit(0);