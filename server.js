const express = require("express");
const { type } = require("os");
const fs = require("fs").promises;
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const schoolRoutes = require("./routes/schoolRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const userRoutes = require("./routes/userRoutes");
const instructorRoutes = require("./routes/instructorRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const authRoutes = require("./routes/authRoutes");
const registerRoutes = require("./routes/registerRoutes");

require("dotenv").config();

// Create an Express application
const app = express();

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
const uri = process.env.MONGODB_URI; // Store in environment variables

mongoose
  .connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(" Connected to MongoDB: schoolSystem"))
  .catch((err) => console.error(" MongoDB connection error:", err));

// Middleware to ensure cross-origin resources sharing
app.use(cors());
// Middleware to parse JSON bodies in requests
app.use(express.json());

// API Routes
app.use("/api/login", authRoutes);
app.use("/api/register", registerRoutes);
app.use("/api/schools", schoolRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/instructors", instructorRoutes);
app.use("/api/assessments", assessmentRoutes);

// Serve static homepage
app.use(express.static(path.join(__dirname, "public")));

// Fallback for root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start the Express server and listen on PORT
// Define the port number to run the server on
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`School API running on port:${PORT}`);
});
