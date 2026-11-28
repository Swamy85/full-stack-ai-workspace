const API_URL =
  "https://jsonplaceholder.typicode.com/users";

export async function getJobs() {

  const response = await fetch(API_URL);

  // Check whether HTTP request succeeded
  if (!response.ok) {
    throw new Error(
      "Failed to fetch jobs"
    );
  }

  const data = await response.json();

  // Convert API users into job-like data
  return data.map((user) => ({
    id: user.id,

    title:
      user.id % 2 === 0
        ? "Backend Developer"
        : "Frontend Developer",

    company: user.company.name,

    location: user.address.city,

    email: user.email
  }));
}