// server/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const pool = require("../config/db"); // Import the database pool

// Middleware to protect routes (ensure user is logged in)
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token (excluding password)
      const [rows] = await pool.execute(
        "SELECT id, username, email, role FROM users WHERE id = ?",
        [decoded.id]
      );

      if (rows.length === 0) {
        return res
          .status(401)
          .json({ message: "Not authorized, user not found" });
      }

      req.user = rows[0]; // Attach user to the request object
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

// Middleware to authorize specific roles
const authorize = (roles = []) => {
  if (typeof roles === "string") {
    roles = [roles]; // Ensure roles is an array
  }

  return (req, res, next) => {
    if (!req.user || (roles.length > 0 && !roles.includes(req.user.role))) {
      return res
        .status(403)
        .json({ message: "Not authorized to access this route" });
    }
    next();
  };
};

module.exports = { protect, authorize };
