// Import jsonwebtoken
import jwt from "jsonwebtoken";

// Authentication middleware
const authMiddleware = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    // Check whether token exists and uses Bearer format
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
      });
    }

    // Extract token (remove Bearer prefix)
    const token = authHeader.split(" ")[1];

    // Verify token using our JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach logged-in user's information to request
    req.user = decoded;

    // Continue to the next middleware or route
    next();

  } catch (error) {
    // Handle invalid or expired tokens
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
};

// Export middleware
export default authMiddleware;