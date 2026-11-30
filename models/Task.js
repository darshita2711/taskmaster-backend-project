// Import Mongoose
import mongoose from "mongoose";

// Define Task Schema
const taskSchema = new mongoose.Schema(
  {
    // Task title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Task description
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Task status
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },

    // Reference to the project this task belongs to
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
  },
  {
    // Automatically add createdAt and updatedAt
    timestamps: true,
  }
);

// Create Task Model
const Task = mongoose.model("Task", taskSchema);

// Export Task Model
export default Task;