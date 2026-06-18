const ratingService = require(
  "../services/ratingService"
);

const submitRating = async (req, res) => {
  try {
    const rating =
      await ratingService.submitRating(
        req.user.id,
        req.body
      );


    res.status(201).json({
      success: true,
      message: "Rating Submitted Successfully",
      data: rating,
    });


  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateRating = async (req, res) => {
  try {
    const rating =
      await ratingService.updateRating(
        req.params.id,
        req.user.id,
        req.body
      );


    res.status(200).json({
      success: true,
      message: "Rating Updated Successfully",
      data: rating,
    });


  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  submitRating,
  updateRating,
};

