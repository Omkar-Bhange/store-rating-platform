const express = require("express");

const router = express.Router();

const storeController = require("../controllers/storeController");
const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.post(
"/",
authenticate,
authorize("ADMIN"),
storeController.createStore
);

router.get(
"/",
authenticate,
storeController.getAllStores
);

module.exports = router;
