
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGODB_URI);

let database;

export const connectDatabase = async () => {
  try {
    await client.connect();

    database = client.db(process.env.DATABASE_NAME);

    await database.command({ ping: 1 });

    console.log("MongoDB Atlas connected successfully!");
    console.log(`Database: ${process.env.DATABASE_NAME}`);

    return database;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export const getCollection = (collectionName) => {
  if (!database) {
    throw new Error("Database is not connected yet.");
  }

  return database.collection(collectionName);
};
