const API_URL = "http://localhost:5000/api";

export const uploadDocument = async (file) => {
  const formData = new FormData();

  formData.append("document", file);

  const response = await fetch(
    `${API_URL}/documents/upload`,
    {
      method: "POST",
      body: formData
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;
};