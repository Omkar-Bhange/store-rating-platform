const User = require("../models/User");

const createUser = async (userData) => {
  return await User.create(userData);
};

const findUserByEmail = async (email) => {
  return await User.findOne({
    where: { email },
  });
};

const findUserById = async (id) => {
  return await User.findByPk(id);
};

const { Op } = require("sequelize");

const getAllUsers = async (filters) => {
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

if (filters.role) {
where.role = filters.role;
}

return await User.findAll({
where,
order: [
[
filters.sortBy || "id",
filters.order || "ASC",
],
],
});
};


const countUsers = async () => {
return await User.count();
};


const updatePassword = async (
userId,
hashedPassword
) => {
const user = await User.findByPk(userId);

if (!user) {
throw new Error("User not found");
}

user.password = hashedPassword;

await user.save();

return user;
};


module.exports = {
createUser,
findUserByEmail,
findUserById,
getAllUsers,
countUsers,
updatePassword,
};

