import app from "./app.js";
import { connectDB } from "./config/database.js";

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first.
const startServer = async () => {
    await connectDB();

    // Start Express after database connection succeeds.
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
};

startServer();