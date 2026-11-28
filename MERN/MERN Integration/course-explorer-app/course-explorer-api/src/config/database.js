
import mongoose from "mongoose";

// Establish the MongoDB connection before starting the API.
export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  // Fail early if the database connection string is missing.
  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing from the .env file.");
  }

  await mongoose.connect(mongoUri);

  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}
