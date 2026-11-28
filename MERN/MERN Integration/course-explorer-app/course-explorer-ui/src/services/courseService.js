
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Send an HTTP request and convert the JSON response into an object.
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  // Read the server's JSON response.
  const result = await response.json();

  // fetch() does not automatically reject HTTP errors such as 400 or 500.
  if (!response.ok) {
    throw new Error(result.message || `Request failed: ${response.status}`);
  }

  return result;
}

// Retrieve all courses from Express.
export async function fetchCourses() {
  const result = await request("/courses");
  return result.data;
}

// Send a new course to Express.
export async function addCourse(courseData) {
  const result = await request("/courses", {
    method: "POST",
    body: JSON.stringify(courseData)
  });

  return result.data;
}
