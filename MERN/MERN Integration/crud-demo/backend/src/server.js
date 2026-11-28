
import "dotenv/config";

import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 5000;

// Connect to MongoDB before accepting requests.
async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`TaskForge API running at http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log(`Tasks: http://localhost:${PORT}/api/tasks`);
    });
  } catch (error) {
    console.error("Unable to start TaskForge API:", error.message);
    process.exit(1);
  }
}

startServer();
