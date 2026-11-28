
export const euclideanDistance = (vectorA, vectorB) => {
  if (
    !Array.isArray(vectorA) ||
    !Array.isArray(vectorB) ||
    vectorA.length === 0 ||
    vectorA.length !== vectorB.length
  ) {
    throw new Error(
      "Vectors must have equal, non-zero dimensions."
    );
  }

  let sum = 0;

  for (let i = 0; i < vectorA.length; i++) {
    const difference = vectorA[i] - vectorB[i];

    sum += difference ** 2;
  }

  return Math.sqrt(sum);
};
