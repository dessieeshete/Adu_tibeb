// server/app.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const app = express();

// Middleware
app.use(cors()); // Allows frontend to make requests
app.use(express.json()); // Parses JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded request bodies
app.use(morgan("dev")); // Logs HTTP requests to the console

// Serve static files from the 'uploads' directory
// This allows clients to access images uploaded to /server/uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes")); // For general admin dashboard routes

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    message: err.message || "Something went wrong!",
    // stack: process.env.NODE_ENV === 'development' ? err.stack : undefined, // Only show stack in dev
  });
});

module.exports = app;
