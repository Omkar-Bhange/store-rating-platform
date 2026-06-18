const Rating = require("../models/Rating");

const createRating = async (ratingData) => {
  return await Rating.create(ratingData);
};

const getRatingsByStore = async (storeId) => {
  return await Rating.findAll({
    where: { storeId },
  });
};

const findRatingById = async (id) => {
return await Rating.findByPk(id);
};


const countRatings = async () => {
return await Rating.count();
};

const findUserRatingForStore = async (
userId,
storeId
) => {
return await Rating.findOne({
where: {
userId,
storeId,
},
});
};


//const Rating = require("../models/Rating");
const User = require("../models/User");

const getRatingsByStoreId = async (storeId) => {
return await Rating.findAll({
where: { storeId },
include: [
{
model: User,
as: "user",
attributes: ["id", "name", "email"],
},
],
});
};

module.exports = {
createRating,
getRatingsByStore,
countRatings,
findUserRatingForStore,
findRatingById,
getRatingsByStoreId,
};


