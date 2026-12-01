
import express from "express";
import mongoose from "mongoose";
import Task from "../../models/Task.js";
import Project from "../../models/Project.js";
import authMiddleware from "../../utils/authMiddleware.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

// Helper function to check project ownership
const checkProjectOwnership = async (projectId, userId) => {
  if (!mongoose.isValidObjectId(projectId)) {
    return { error: "Invalid project ID.", status: 400 };
  }

  const project = await Project.findById(projectId);

  if (!project) {
    return { error: "Project not found.", status: 404 };
  }

  if (project.user.toString() !== userId) {
    return {
      error: "You are not authorized to access this project.",
      status: 403,
    };
  }

  return { project };
};

// CREATE a task inside a project
router.post("/project/:projectId", async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Task title is required.",
      });
    }

    // Confirm that the logged-in user owns the project
    const ownership = await checkProjectOwnership(
      projectId,
      req.user.userId
    );

    if (ownership.error) {
      return res.status(ownership.status).json({
        message: ownership.error,
      });
    }

    const newTask = new Task({
      title,
      description,
      status,
      project: projectId,
    });

    await newTask.save();

    res.status(201).json({
      message: "Task created successfully!",
      task: newTask,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create task.",
      error: error.message,
    });
  }
});

// GET all tasks belonging to a project
router.get("/project/:projectId", async (req, res) => {
  try {
    const ownership = await checkProjectOwnership(
      req.params.projectId,
      req.user.userId
    );

    if (ownership.error) {
      return res.status(ownership.status).json({
        message: ownership.error,
      });
    }

    const tasks = await Task.find({
      project: req.params.projectId,
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch tasks.",
      error: error.message,
    });
  }
});

// GET one task by ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // Check ownership through the task's parent project
    const ownership = await checkProjectOwnership(
      task.project,
      req.user.userId
    );

    if (ownership.error) {
      return res.status(ownership.status).json({
        message: ownership.error,
      });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch task.",
      error: error.message,
    });
  }
});

// UPDATE a task
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // Only the owner of the parent project can update this task
    const ownership = await checkProjectOwnership(
      task.project,
      req.user.userId
    );

    if (ownership.error) {
      return res.status(ownership.status).json({
        message: ownership.error,
      });
    }

    // Update only the permitted fields
    if (req.body.title !== undefined) {
      task.title = req.body.title;
    }

    if (req.body.description !== undefined) {
      task.description = req.body.description;
    }

    if (req.body.status !== undefined) {
      task.status = req.body.status;
    }

    await task.save();

    res.status(200).json({
      message: "Task updated successfully!",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update task.",
      error: error.message,
    });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // Only the owner of the parent project can delete this task
    const ownership = await checkProjectOwnership(
      task.project,
      req.user.userId
    );

    if (ownership.error) {
      return res.status(ownership.status).json({
        message: ownership.error,
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Task deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete task.",
      error: error.message,
    });
  }
});

export default router;
