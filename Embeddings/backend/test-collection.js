import { getChromaCollection } from "./src/services/chroma.service.js";

const collection = await getChromaCollection();

console.log("Collection created successfully!");
console.log("Collection name:", collection.name);

process.exit(0);