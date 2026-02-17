const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/authMiddleware");
const analyzeRoutes = require("./routes/analyze");
const reportRoutes = require("./routes/reports");


const app = express();

//Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/analyze", analyzeRoutes);
app.use("/api/reports", reportRoutes);

// Routes
app.get("/", (req, res) => {
    res.status(200).json({
        Message: "Backend Running Successfully"
    });
});

//Protected Route
app.get("/api/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to protected dashboard",
    userId: req.user.id,
  });
});

// Database + Server Start
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });

  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

startServer();
