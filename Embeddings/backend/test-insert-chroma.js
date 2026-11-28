import { addChromaDocument } from "./src/services/chroma.service.js";

const result = await addChromaDocument({
  id: "scheme-001",
  title: "PM Kisan Samman Nidhi",
  content:
    "PM Kisan Samman Nidhi is a central government scheme that provides eligible farmer families with financial assistance of 6000 rupees per year in three equal installments.",
  category: "Agriculture",
});

console.log(result);

process.exit(0);