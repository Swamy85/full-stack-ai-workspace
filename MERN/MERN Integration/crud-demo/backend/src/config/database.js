
import mongoose from "mongoose";

// Establish the MongoDB connection before starting Express.
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing from the .env file.");
  }

  await mongoose.connect(uri);

  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}
