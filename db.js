const mongoose = require("mongoose");
require("dotenv").config();

// Define the MongoDB connection URL
const mongoURL = process.env.MONGODB_URL; // Replace 'mydatabase' with your database name
// const mongoURL = process.env.MONGODB_URL;

// Set up MongoDB connection
mongoose.connect(mongoURL);

// Get the default connection
// Mongoose maintains a default connection object representing the MongoDB connection.
const db = mongoose.connection;

// Define event listeners for database connection

db.on("connected", async () => {
  console.log("Connected to MongoDB server");

  // ⚠️ THE FIX: Attempt to drop the zombie index
  try {
    // We access the native MongoDB collection directly
    // await db.collection("users").dropIndex("aadharnumber_1");
    // console.log(
    //   "✅ FIXED: 'aadharnumber_1' index dropped! You can now register users."
    // );
  } catch (err) {
    // If the index is already gone, it will error, which is fine.
    console.log("ℹ️ Index status: " + err.message);
  }
});

db.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

db.on("disconnected", () => {
  console.log("MongoDB disconnected");
});

// Export the database connection
module.exports = db;
