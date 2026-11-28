
import Resource from "../models/Resource.js";

// Retrieve all resources, newest first.
export async function listResources() {
  return Resource.find().sort({ createdAt: -1 });
}

// Create a resource after cleaning its input.
export async function addResource(input) {
  const { title, category, resourceType, url } = input;

  // Reject missing or non-string text fields.
  if (
    typeof title !== "string" ||
    typeof category !== "string" ||
    typeof resourceType !== "string" ||
    typeof url !== "string"
  ) {
    const error = new Error("All resource fields must be provided as text.");
    error.statusCode = 400;
    throw error;
  }

  // Trim user input before passing it to Mongoose.
  const cleanTitle = title.trim();
  const cleanCategory = category.trim();
  const cleanType = resourceType.trim();
  const cleanUrl = url.trim();

  if (cleanTitle.length < 3) {
    const error = new Error("Title must contain at least 3 characters.");
    error.statusCode = 400;
    throw error;
  }

  if (!cleanCategory) {
    const error = new Error("Category cannot be empty.");
    error.statusCode = 400;
    throw error;
  }

  // Mongoose also checks the enum and URL schema validation.
  return Resource.create({
    title: cleanTitle,
    category: cleanCategory,
    resourceType: cleanType,
    url: cleanUrl
  });
}
