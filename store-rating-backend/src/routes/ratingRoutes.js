const express = require("express");

const router = express.Router();

const authenticate = require(
    "../middleware/authMiddleware"
);

const ratingController = require(
    "../controllers/ratingController"
);

router.post(
    "/",
    authenticate,
    ratingController.submitRating
);

router.put(
    "/:id",
    authenticate,
    ratingController.updateRating
);


module.exports = router;
