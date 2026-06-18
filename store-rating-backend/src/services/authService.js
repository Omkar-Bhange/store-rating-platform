const bcrypt = require("bcryptjs");

const userRepository = require("../repositories/userRepository");
const { generateToken } = require("../utils/jwtUtil");

const register = async (userData) => {
const existingUser = await userRepository.findUserByEmail(
userData.email
);

if (existingUser) {
throw new Error("Email already exists");
}

const hashedPassword = await bcrypt.hash(
userData.password,
10
);

const user = await userRepository.createUser({
...userData,
password: hashedPassword,
});

return user;
};

const login = async (email, password) => {
const user = await userRepository.findUserByEmail(email);

if (!user) {
throw new Error("Invalid email or password");
}

const isMatch = await bcrypt.compare(
password,
user.password
);

if (!isMatch) {
throw new Error("Invalid email or password");
}

const token = generateToken(user);

return {
token,
user,
};
};

const createUserByAdmin = async (
userData
) => {
const existingUser =
await userRepository.findUserByEmail(
userData.email
);

if (existingUser) {
throw new Error(
"Email already exists"
);
}

const hashedPassword =
await bcrypt.hash(
userData.password,
10
);

return await userRepository.createUser({
...userData,
password: hashedPassword,
});
};


module.exports = {
register,
login,
createUserByAdmin,
};
