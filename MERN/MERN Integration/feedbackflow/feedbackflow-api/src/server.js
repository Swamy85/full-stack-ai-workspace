import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 5000;

// Connect to MongoDB before accepting requests.
try {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`FeedbackFlow API running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Server startup failed:", error.message);
  process.exit(1);
}