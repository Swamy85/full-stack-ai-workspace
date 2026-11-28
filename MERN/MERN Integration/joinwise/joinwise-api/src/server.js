import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDatabase();

    // Ensure the unique email index is ready before accepting requests.
    const User = (await import("./models/User.js")).default;
    await User.init();

    app.listen(PORT, () => {
      console.log(`JoinWise API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();