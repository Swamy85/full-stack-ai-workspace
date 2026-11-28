import mongoose from "mongoose";

// Connect the backend to MongoDB Atlas.
export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing from the .env file.");
  }

  await mongoose.connect(mongoUri);

  console.log("MongoDB connected successfully.");
}