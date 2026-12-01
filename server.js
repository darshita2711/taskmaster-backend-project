// Load environment variables
import "dotenv/config";

// Import Express
import express from "express";

// Import database connection
import connectDB from "./config/db.js";

// Import user routes
import userRoutes from "./routes/api/userRoutes.js";
// Import project routes
import projectRoutes from "./routes/api/projectRoutes.js";
// Import task routes
import taskRoutes from "./routes/api/taskRoutes.js";


// Create Express app
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Register user routes
app.use("/api/users", userRoutes);
// Register project routes
app.use("/api/projects", projectRoutes);
// Register task routes
app.use("/api/tasks", taskRoutes);

// Home route for testing
app.get("/", (req, res) => {
  res.send("TaskMaster API is running!");
});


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