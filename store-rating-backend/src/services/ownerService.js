const storeRepository = require(
"../repositories/storeRepository"
);

const ratingRepository = require(
"../repositories/ratingRepository"
);

const getOwnerDashboard = async (
ownerId
) => {
const store =
await storeRepository.getStoreByOwnerId(
ownerId
);

if (!store) {
throw new Error("Store not found");
}

const ratings =
await ratingRepository.getRatingsByStoreId(
store.id
);

const averageRating =
ratings.length === 0
? 0
: ratings.reduce(
(sum, r) => sum + r.rating,
0
) / ratings.length;

return {
storeId: store.id,
storeName: store.name,
averageRating,
totalRatings: ratings.length,
ratings,
};
};

module.exports = {
getOwnerDashboard,
};
