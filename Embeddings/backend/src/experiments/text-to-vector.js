
const text = "I love learning Artificial Intelligence.";

console.log("STEP 1: Original Text");
console.log(text);

console.log("\nSTEP 2: Sending text to embedding model");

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

console.log("\nSTEP 3: Generated Embedding");
console.log("Vector:", vector);

console.log("\nSTEP 4: Vector Information");
console.log("Dimensions:", vector.length);
console.log("First 5 values:", vector.slice(0, 5));
