const userRepository = require("../repositories/userRepository");
const storeRepository = require("../repositories/storeRepository");
const ratingRepository = require("../repositories/ratingRepository");

const getDashboardStats = async () => {
const totalUsers = await userRepository.countUsers();
const totalStores = await storeRepository.countStores();
const totalRatings = await ratingRepository.countRatings();

return {
totalUsers,
totalStores,
totalRatings,
};
};

module.exports = {
getDashboardStats,
};
