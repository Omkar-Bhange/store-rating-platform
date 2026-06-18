const express = require("express");

const router = express.Router();

const dashboardController = require("../controllers/dashboardController");
const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.get(
"/",
authenticate,
authorize("ADMIN"),
dashboardController.getDashboard
);

module.exports = router;
