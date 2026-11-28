import { createPineconeIndex } from "./src/services/pinecone-index.service.js";

const index = await createPineconeIndex();

console.log("\n========== PINECONE INDEX ==========");
console.log("Name:", index.name);
console.log("Host:", index.host);
console.log("Ready:", index.status?.ready);

process.exit(0);