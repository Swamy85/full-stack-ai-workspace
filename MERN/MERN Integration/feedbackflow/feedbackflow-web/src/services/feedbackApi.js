// Read the backend API base URL from the Vite environment.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Reusable helper for handling API requests and JSON responses.
async function apiRequest(endpoint, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      }
    });
  } catch {
    // fetch rejects when the server is unreachable or a network error occurs.
    throw new Error(
      "Cannot reach the server. Check that the backend is running on port 5000."
    );
  }

  // Safely parse the server's JSON response.
  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  // HTTP 400/500 responses do not automatically reject fetch().
  if (!response.ok || !result.success) {
    throw new Error(result.message || "The request failed.");
  }

  return result;
}

// Submit a new feedback entry.
export function submitFeedback(feedback) {
  return apiRequest("/feedback", {
    method: "POST",
    body: JSON.stringify(feedback)
  });
}

// Retrieve saved feedback entries.
export function fetchFeedback() {
  return apiRequest("/feedback", {
    method: "GET"
  });
}