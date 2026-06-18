const userService = require("../services/userService");

const getAllUsers = async (req, res) => {
try {
const users =
await userService.getAllUsers(
req.query
);


res.status(200).json({
  success: true,
  data: users,
});


} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

const getUserById = async (req, res) => {
try {
const user = await userService.getUserById(
req.params.id
);


res.status(200).json({
  success: true,
  data: user,
});


} catch (error) {
res.status(404).json({
success: false,
message: error.message,
});
}
};

const changePassword = async (
req,
res
) => {
try {
const result =
await userService.changePassword(
req.user.id,
req.body.oldPassword,
req.body.newPassword
);


res.status(200).json({
  success: true,
  data: result,
});


} catch (error) {
res.status(400).json({
success: false,
message: error.message,
});
}
};


module.exports = {
getAllUsers,
getUserById,
changePassword,
};


