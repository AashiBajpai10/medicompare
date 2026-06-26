const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    console.log("Server will still run without database...");
  }
};

module.exports = connectDB;