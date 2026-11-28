const API_URL =
  "https://jsonplaceholder.typicode.com/posts";


// Delete a job
export async function deleteJob(jobId) {

  const response = await fetch(
    `${API_URL}/${jobId}`,
    {
      method: "DELETE"
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to delete job"
    );
  }

  return true;
}