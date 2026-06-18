const Store = require("../models/Store");
const { Op } = require("sequelize");

const createStore = async (storeData) => {
  return await Store.create(storeData);
};

const getAllStores = async (filters) => {
const where = {};

if (filters.name) {
where.name = {
[Op.like]: `%${filters.name}%`,
};
}

if (filters.email) {
where.email = {
[Op.like]: `%${filters.email}%`,
};
}

if (filters.address) {
where.address = {
[Op.like]: `%${filters.address}%`,
};
}

return await Store.findAll({
where,
order: [
[
filters.sortBy || "id",
filters.order || "ASC",
],
],
});
};


const findStoreById = async (id) => {
  return await Store.findByPk(id);
};

const countStores = async () => {
return await Store.count();
};

const getStoreByOwnerId = async (ownerId) => {
return await Store.findOne({
where: { ownerId },
});
};


module.exports = {
createStore,
getAllStores,
findStoreById,
countStores,
getStoreByOwnerId,
};

