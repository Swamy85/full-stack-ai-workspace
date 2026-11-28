
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Shared HTTP helper for requests to the EventDesk API.
async function sendRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  // Read the response body as JSON.
  const result = await response.json();

  // fetch() resolves even when the server returns a 400 or 500 status.
  if (!response.ok) {
    throw new Error(result.message || `HTTP error: ${response.status}`);
  }

  return result;
}

// Fetch all events.
export async function getEvents() {
  const result = await sendRequest("/events");
  return result.data;
}

// Create a new event.
export async function createEvent(eventData) {
  const result = await sendRequest("/events", {
    method: "POST",
    body: JSON.stringify(eventData)
  });

  return result.data;
}
