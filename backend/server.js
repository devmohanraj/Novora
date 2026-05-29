const express = require("express");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// Load environment variables from .env file
dotenv.config();

// Establish connection to MongoDB database
connectDB();

const app = express();

// Standard Middlewares
app.use(cors()); // Allow queries from React client domain
app.use(express.json()); // Parse JSON payloads

// Static assets for uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Primary REST Routing Tables
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));
app.use("/api/uploads", require("./routes/uploadRoutes"));

// Service Health Greeting route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the Novora Blog Platform REST API service!",
    version: "1.0.0",
  });
});

// Centralized Error Catch-all Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(
    `Server is running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`,
  );
});

// Handle unhandled promise rejections safely
process.on("unhandledRejection", (err, promise) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
