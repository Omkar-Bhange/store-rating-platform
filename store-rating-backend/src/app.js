const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const storeRoutes = require("./routes/storeRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const ratingRoutes =
require("./routes/ratingRoutes");     
const ownerRoutes = require("./routes/ownerRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/owner", ownerRoutes);
// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Store Rating Platform API Running",
  });
});

module.exports = app;