import {
  searchChromaDocuments
} from "./src/services/chroma.service.js";

const results = await searchChromaDocuments(
  "What financial assistance is available for farmers?",
  5,
  {
    category: "Agriculture"
  }
);

console.log(JSON.stringify(results, null, 2));

process.exit(0);