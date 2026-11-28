
const text = "Machine Learning helps computers learn from data.";

const response = await fetch(
  "http://localhost:11434/api/embed",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "nomic-embed-text:v1.5",
      input: `search_document: ${text}`
    })
  }
);

if (!response.ok) {
  throw new Error(`Ollama error: ${response.status}`);
}

const data = await response.json();

const vector = data.embeddings[0];

console.log("Embedding:", vector);
console.log("Dimensions:", vector.length);
console.log("Storage (float32):", vector.length * 4, "bytes");
console.log("First 10 values:", vector.slice(0, 10));
console.log("Last 5 values:", vector.slice(-5));
