import dotenv from "dotenv";

import app from "./app.js";
import { connectDB } from "./config/database.js";


// Load environment variables
dotenv.config();


// Port
const PORT = process.env.PORT || 5000;


// Start server
const startServer = async () => {

  try {

    // Connect MongoDB
    await connectDB();

    // Start Express
    app.listen(PORT, () => {

      console.log(
        `🚀 Server running on http://localhost:${PORT}`
      );

    });

  } catch (error) {

    console.error(
      "❌ Server startup failed:",
      error.message
    );

  }

};


startServer();