
import { cosineSimilarity } from "../services/similarity.service.js";

const A = [1, 2, 3];
const B = [2, 3, 4];
const C = [2, 4, 6];
const D = [-1, -2, -3];

console.log("A and B:", cosineSimilarity(A, B));
console.log("A and C:", cosineSimilarity(A, C));
console.log("A and D:", cosineSimilarity(A, D));
console.log("B and C:", cosineSimilarity(B, C));
console.log("B and D:", cosineSimilarity(B, D));
console.log("C and D:", cosineSimilarity(C, D));