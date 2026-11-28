
import { euclideanDistance } from "../services/euclidean-distance.service.js";

const A = [2, 3];
const B = [5, 7];

const distance = euclideanDistance(A, B);

console.log("Vector A:", A);
console.log("Vector B:", B);
console.log("Euclidean Distance:", distance);
