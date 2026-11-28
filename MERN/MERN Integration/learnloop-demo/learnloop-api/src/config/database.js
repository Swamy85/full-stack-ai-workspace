
import mongoose from "mongoose";

// Connect to the database before the API begins listening.
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing from .env.");
  }

  await mongoose.connect(uri);

  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
}
