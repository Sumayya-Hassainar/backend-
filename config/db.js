// config/db.js
const mongoose = require("mongoose");
require("dotenv").config();

const mongoURI = process.env.MONGO_URI;
console.log("🔍 MongoDB URI:", mongoURI);

const connectDb = async () => {
  try {
    const connect = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // Stop the server if DB fails
  }
};

module.exports = connectDb;
