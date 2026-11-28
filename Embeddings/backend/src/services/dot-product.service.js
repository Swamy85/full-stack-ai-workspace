
export const dotProduct = (vectorA, vectorB) => {
  if (
    !Array.isArray(vectorA) ||
    !Array.isArray(vectorB) ||
    vectorA.length === 0 ||
    vectorA.length !== vectorB.length
  ) {
    throw new Error("Vectors must have equal non-zero dimensions.");
  }

  let result = 0;

  for (let i = 0; i < vectorA.length; i++) {
    result += vectorA[i] * vectorB[i];
  }

  return result;
};
