const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export async function fetchUploads() {
  const response = await fetch(`${API_BASE_URL}/uploads`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to load uploads");
  }

  return result.data;
}

export async function uploadFile(title, file) {
  const formData = new FormData();

  formData.append("title", title);
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/uploads`, {
    method: "POST",
    body: formData
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Upload failed");
  }

  return result.data;
}

export function getDownloadUrl(id) {
  return `${API_BASE_URL}/uploads/${id}/download`;
}