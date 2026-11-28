import dotenv from "dotenv";

import app from "./app.js";
import { connectDB } from "./config/database.js";


// Load environment variables
dotenv.config();


// Server port
const PORT = process.env.PORT || 5000;


// Start server
const startServer = async () => {
  try {

    // Connect to MongoDB Atlas first
    await connectDB();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Server startup failed");
    console.error(error.message);
  }
};


startServer();