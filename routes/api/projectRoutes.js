
import express from "express";
import mongoose from "mongoose";
import Project from "../../models/Project.js";
import authMiddleware from "../../utils/authMiddleware.js";

const router = express.Router();

// Protect every project route with JWT authentication
router.use(authMiddleware);

// CREATE a new project
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Project name is required.",
      });
    }

    // Connect this project to the logged-in user
    const newProject = new Project({
      name,
      description,
      user: req.user.userId,
    });

    await newProject.save();

    res.status(201).json({
      message: "Project created successfully!",
      project: newProject,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create project.",
      error: error.message,
    });
  }
});

// GET all projects belonging to the logged-in user
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find({
      user: req.user.userId,
    });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch projects.",
      error: error.message,
    });
  }
});

// GET one project by ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    // Check whether this project belongs to the logged-in user
    if (project.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You are not authorized to access this project.",
      });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch project.",
      error: error.message,
    });
  }
});

// UPDATE a project
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    // Only the project owner can update it
    if (project.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You are not authorized to update this project.",
      });
    }

    // Update only the allowed fields
    if (req.body.name !== undefined) {
      project.name = req.body.name;
    }

    if (req.body.description !== undefined) {
      project.description = req.body.description;
    }

    await project.save();

    res.status(200).json({
      message: "Project updated successfully!",
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update project.",
      error: error.message,
    });
  }
});

// DELETE a project
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    // Only the project owner can delete it
    if (project.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You are not authorized to delete this project.",
      });
    }

    await Project.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Project deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete project.",
      error: error.message,
    });
  }
});

export default router;
