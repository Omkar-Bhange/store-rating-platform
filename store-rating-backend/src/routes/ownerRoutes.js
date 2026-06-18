const express = require("express");

const router = express.Router();

const authenticate = require(
"../middleware/authMiddleware"
);

const authorize = require(
"../middleware/roleMiddleware"
);

const ownerController = require(
"../controllers/ownerController"
);

router.get(
"/dashboard",
authenticate,
authorize("OWNER"),
ownerController.getDashboard
);

module.exports = router;
