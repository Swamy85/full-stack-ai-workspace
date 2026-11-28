
import { getChromaCollection } from "./src/services/chroma.service.js";

const collection = await getChromaCollection();

// Get total document count
const count = await collection.count();

// Retrieve stored documents
const records = await collection.get({
  limit: 20,
  include: ["documents", "metadatas"],
});

console.log("\n========== CHROMADB DATABASE ==========");
console.log("Collection:", collection.name);
console.log("Total documents:", count);

console.log("\n========== STORED RECORDS ==========");

records.ids.forEach((id, index) => {
  console.log("\nID:", id);
  console.log("Document:", records.documents[index]);
  console.log("Metadata:", records.metadatas[index]);
});

process.exit(0);
