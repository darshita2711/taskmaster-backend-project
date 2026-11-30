// Load environment variables
import "dotenv/config";

// Import Express
import express from "express";

// Import database connection
import connectDB from "./config/db.js";

// Create Express app
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Define port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

// Run server
startServer();