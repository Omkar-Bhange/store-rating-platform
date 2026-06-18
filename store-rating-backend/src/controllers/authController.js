const authService = require("../services/authService");

const register = async (req, res) => {
  try {
    console.log(req.body);

    const user = await authService.register(req.body);

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
try {
const result = await authService.login(
req.body.email,
req.body.password
);

res.status(200).json({
  success: true,
  message: "Login Successful",
  data: result,
});


} catch (error) {
res.status(401).json({
success: false,
message: error.message,
});
}
};


const createUserByAdmin = async (
req,
res
) => {
try {
const user =
await authService.createUserByAdmin(
req.body
);


res.status(201).json({
  success: true,
  message:
    "User Created Successfully",
  data: user,
});


} catch (error) {
res.status(400).json({
success: false,
message: error.message,
});
}
};

module.exports = {
register,
login,
createUserByAdmin,
};

