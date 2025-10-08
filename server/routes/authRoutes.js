// server/routes/authRoutes.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

// Register a new user
router.post("/register", authController.register);

// Login
router.post("/login", authController.login);

// Get current user (protected)
router.get("/me", protect, authController.getMe);

module.exports = router;
