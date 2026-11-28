import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Atlas Connected");
    console.log("🌐 Host:", conn.connection.host);
    console.log("🗄️ Database:", conn.connection.name);
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};