import Feedback from "../models/Feedback.js";

// Create one feedback document in MongoDB.
export async function createFeedback(input) {
  const fullName =
    typeof input.fullName === "string" ? input.fullName.trim() : "";

  const email =
    typeof input.email === "string" ? input.email.trim() : "";

  const topic = typeof input.topic === "string" ? input.topic : "";

  const message =
    typeof input.message === "string" ? input.message.trim() : "";

  // Convert the incoming rating into a number.
  const rating = Number(input.rating);

  // Reject missing or incorrectly typed values before saving.
  if (
    !fullName ||
    !email ||
    !topic ||
    !message ||
    input.rating === undefined ||
    input.rating === null ||
    input.rating === ""
  ) {
    const error = new Error("Please provide all required fields.");
    error.statusCode = 400;
    throw error;
  }

  // Mongoose performs the schema validation during save.
  const feedback = await Feedback.create({
    fullName,
    email,
    topic,
    rating,
    message
  });

  return feedback;
}

// Return recent feedback entries for the confirmation/history section.
export async function listFeedback() {
  return Feedback.find()
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();
}