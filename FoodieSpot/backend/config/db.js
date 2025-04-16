import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://rathimaanraja1:rathimaanraja1@cluster0.pg3r5vk.mongodb.net/yourDatabaseName?retryWrites=true&w=majority"
    );
    console.log("✅ Database Connected");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};
