
const sentences = [
  "I love learning Java programming.",
  "I enjoy writing software code.",
  "The weather is cold today."
];

async function generateEmbedding(text) {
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
  return data.embeddings[0];
}

for (const sentence of sentences) {
  const vector = await generateEmbedding(sentence);

  console.log("\nSentence:", sentence);
  console.log("Dimensions:", vector.length);
  console.log("First 5 values:", vector.slice(0, 5));
}
