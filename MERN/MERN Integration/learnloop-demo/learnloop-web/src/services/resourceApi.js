
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Make an HTTP request and return the parsed JSON response.
async function request(endpoint, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        // Tell Express that the request body contains JSON.
        "Content-Type": "application/json",
        ...options.headers
      }
    });
  } catch {
    // A network failure may mean that the backend is unreachable.
    throw new Error(
      "Cannot reach the API. Check whether the backend is running."
    );
  }

  let result;

  try {
    // Parse the JSON response returned by Express.
    result = await response.json();
  } catch {
    // The server might return an empty or non-JSON response.
    throw new Error("The API returned an invalid JSON response.");
  }

  // fetch() does not reject just because the HTTP status is 400 or 500.
  if (!response.ok) {
    throw new Error(
      result.message || `API request failed with status ${response.status}.`
    );
  }

  return result;
}

// Retrieve all learning resources.
export async function getResources() {
  const result = await request("/resources");

  // Return the resource array instead of the whole API envelope.
  return result.data;
}

// Create a learning resource.
export async function createResource(resourceData) {
  const result = await request("/resources", {
    method: "POST",
    body: JSON.stringify(resourceData)
  });

  return result.data;
}
