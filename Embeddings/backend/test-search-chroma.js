import { searchChromaDocuments } from "./src/services/chroma.service.js";

const results = await searchChromaDocuments(
  "What financial support do farmers receive from the government?",
  5
);

console.log(JSON.stringify(results, null, 2));

process.exit(0);