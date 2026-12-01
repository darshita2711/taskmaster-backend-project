// Import Express
import express from "express";

// Import User model
import User from "../../models/User.js";

// Import bcrypt to compare passwords
import bcrypt from "bcrypt";

// Import jsonwebtoken to generate JWT
import jwt from "jsonwebtoken";

// Create router
const router = express.Router();

// ==========================================
// REGISTER USER
// POST /api/users/register
// ==========================================

router.post("/register", async (req, res) => {
  try {
    // Get user details from request body
    const { username, email, password } = req.body;

    // Check required fields
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Please provide username, email, and password.",
      });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered.",
      });
    }

    // Create new user
    // The User model pre-save hook automatically hashes password
    const newUser = new User({
      username,
      email,
      password,
    });

    // Save user in MongoDB
    await newUser.save();

    // Send success response without password
    res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });

  } catch (error) {
    // Handle duplicate email errors
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered.",
      });
    }

    res.status(500).json({
      message: "Registration failed.",
      error: error.message,
    });
  }
});

// ==========================================
// LOGIN USER
// POST /api/users/login
// ==========================================

router.post("/login", async (req, res) => {
  try {
    // Get email and password from request body
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password.",
      });
    }

    // Find user by email
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    // Check whether user exists
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // Compare entered password with stored password hash
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    // Check password
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    // Send token and user information
    res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed.",
      error: error.message,
    });
  }
});

// Export router
export default router;