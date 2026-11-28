import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("=================================");
    console.log("✅ MongoDB Atlas Connected");
    console.log("🌐 Host:", mongoose.connection.host);
    console.log("🗄️ Database:", mongoose.connection.name);
    console.log("=================================");

  } catch (error) {
    console.error("❌ MongoDB connection failed");
    console.error(error.message);

    process.exit(1);
  }
};