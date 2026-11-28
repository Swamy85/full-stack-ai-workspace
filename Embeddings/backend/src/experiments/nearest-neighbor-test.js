
import { findNearestNeighbors } from "../services/nearest-neighbor.service.js";

const queryVector = [2, 3];

const documents = [
  {
    title: "Document A",
    embedding: [3, 4]
  },
  {
    title: "Document B",
    embedding: [5, 7]
  },
  {
    title: "Document C",
    embedding: [2, 4]
  },
  {
    title: "Document D",
    embedding: [8, 9]
  }
];

const results = findNearestNeighbors(
  queryVector,
  documents,
  3
);

console.log("Nearest Neighbors:");

results.forEach((document, index) => {
  console.log({
    rank: index + 1,
    title: document.title,
    distance: document.distance.toFixed(4)
  });
});
