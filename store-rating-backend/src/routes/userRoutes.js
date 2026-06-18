const express = require("express");

const router = express.Router();
const userController = require("../controllers/userController");
const authorize = require("../middleware/roleMiddleware");

const authenticate = require("../middleware/authMiddleware");



router.get("/profile", authenticate, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Protected Route Accessed",
        user: req.user,
    });
});

router.get(
    "/",
    authenticate,
    authorize("ADMIN"),
    userController.getAllUsers
);


router.get(
"/:id",
authenticate,
authorize("ADMIN"),
userController.getUserById
);


router.put(
"/change-password",
authenticate,
userController.changePassword
);

module.exports = router;
