// Import Mongoose
import mongoose from "mongoose";

// Define Project Schema
const projectSchema = new mongoose.Schema(
  {
    // Project name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Project description
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Reference to the user who owns this project
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    // Automatically create createdAt and updatedAt
    timestamps: true,
  }
);

// Create Project Model
const Project = mongoose.model("Project", projectSchema);

// Export Project Model
export default Project;