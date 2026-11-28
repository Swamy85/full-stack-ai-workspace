export const vectorToSql = (vector) => {
  if (!Array.isArray(vector) || vector.length !== 768) {
    throw new Error("Embedding must contain 768 dimensions.");
  }

  if (!vector.every(Number.isFinite)) {
    throw new Error("Invalid embedding values.");
  }

  return `[${vector.join(",")}]`;
};