const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const authenticate =
require("../middleware/authMiddleware");

const authorize =
require("../middleware/roleMiddleware");

router.post("/register", authController.register);

router.post("/login", authController.login);

router.post(
"/create-user",
authenticate,
authorize("ADMIN"),
authController.createUserByAdmin
);


module.exports = router;
