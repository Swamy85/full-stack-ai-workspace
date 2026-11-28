const API_URL =
  "https://jsonplaceholder.typicode.com/posts";

export async function submitApplication(application) {

  const response = await fetch(API_URL, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    // Convert JavaScript object to JSON
    body: JSON.stringify(application)

  });

  // Check HTTP status
  if (!response.ok) {
    throw new Error(
      "Failed to submit application"
    );
  }

  // Convert response JSON to JavaScript
  const data = await response.json();

  return data;
}