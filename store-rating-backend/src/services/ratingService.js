const ratingRepository = require(
    "../repositories/ratingRepository"
);

const submitRating = async (
    userId,
    ratingData
) => {
    const existingRating =
        await ratingRepository.findUserRatingForStore(
            userId,
            ratingData.storeId
        );

    if (existingRating) {
        throw new Error(
            "You have already rated this store"
        );
    }

    return await ratingRepository.createRating({
        ...ratingData,
        userId,
    });
};

const updateRating = async (
    ratingId,
    userId,
    ratingData
) => {
    const rating =
        await ratingRepository.findRatingById(
            ratingId
        );

    if (!rating) {
        throw new Error("Rating not found");
    }

    if (rating.userId !== userId) {
        throw new Error(
            "You can only update your own rating"
        );
    }

    await rating.update({
        rating: ratingData.rating,
        review: ratingData.review,
    });

    return rating;
};


module.exports = {
    submitRating,
    updateRating,
};

