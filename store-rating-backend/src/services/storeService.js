const storeRepository = require("../repositories/storeRepository");

const createStore = async (storeData) => {
return await storeRepository.createStore(storeData);
};

const getAllStores = async (filters) => {
return await storeRepository.getAllStores(
filters
);
};


module.exports = {
createStore,
getAllStores,
};
