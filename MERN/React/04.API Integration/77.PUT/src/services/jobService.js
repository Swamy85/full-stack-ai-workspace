const API_URL =
  "https://jsonplaceholder.typicode.com/posts";

// Update complete job
export async function updateJob(
  jobId,
  jobData
) {

  const response = await fetch(
    `${API_URL}/${jobId}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(jobData)
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to update job"
    );
  }

  return await response.json();
}


// Partially update job
export async function updateJobSalary(
  jobId,
  salary
) {

  const response = await fetch(
    `${API_URL}/${jobId}`,
    {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        salary
      })
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to update salary"
    );
  }

  return await response.json();
}