const userRepository = require("../repositories/userRepository");

const bcrypt = require("bcryptjs");
const getAllUsers = async (filters) => {
return await userRepository.getAllUsers(
filters
);
};




const getUserById = async (id) => {
const user = await userRepository.findUserById(id);

if (!user) {
throw new Error("User not found");
}

return user;
};

const changePassword = async (
userId,
oldPassword,
newPassword
) => {
const user =
await userRepository.findUserById(
userId
);

if (!user) {
throw new Error("User not found");
}

const isMatch =
await bcrypt.compare(
oldPassword,
user.password
);

if (!isMatch) {
throw new Error(
"Old password is incorrect"
);
}

const hashedPassword =
await bcrypt.hash(
newPassword,
10
);

await userRepository.updatePassword(
userId,
hashedPassword
);

return {
message:
"Password changed successfully",
};
};




module.exports = {
getAllUsers,
getUserById,
changePassword,
};


