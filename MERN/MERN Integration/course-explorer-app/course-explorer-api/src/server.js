
import "dotenv/config";

import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect to MongoDB first.
    await connectDatabase();

    // Start Express only when the database is available.
    app.listen(PORT, () => {
      console.log(`Course Explorer API running at http://localhost:${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/api/health`);
      console.log(`Courses endpoint: http://localhost:${PORT}/api/courses`);
    });
  } catch (error) {
    console.error("Failed to start the API:", error.message);
    process.exit(1);
  }
}

startServer();
