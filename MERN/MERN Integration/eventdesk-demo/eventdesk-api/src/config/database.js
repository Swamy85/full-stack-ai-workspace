
import mongoose from "mongoose";

// Connect to the MongoDB database configured in the environment.
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing from the .env file.");
  }

  await mongoose.connect(uri);

  console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);
}
