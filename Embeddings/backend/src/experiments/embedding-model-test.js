
const models = [
  "nomic-embed-text:v1.5"
];

const text = "Artificial Intelligence helps machines understand information.";

for (const model of models) {
  console.log(`\nTesting model: ${model}`);

  const response = await fetch(
    "http://localhost:11434/api/embed",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        input: `search_document: ${text}`
      })
    }
  );

  if (!response.ok) {
    throw new Error(`Failed: ${response.status}`);
  }

  const result = await response.json();
  const vector = result.embeddings[0];

  console.log("Model:", model);
  console.log("Dimensions:", vector.length);
  console.log("First 5 values:", vector.slice(0, 5));
}
