
import "dotenv/config";

import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 5000;

// Start Express only after the database connection succeeds.
async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`LearnLoop API: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log(`Resources: http://localhost:${PORT}/api/resources`);
    });
  } catch (error) {
    console.error("Unable to start API:", error.message);
    process.exit(1);
  }
}

startServer();
