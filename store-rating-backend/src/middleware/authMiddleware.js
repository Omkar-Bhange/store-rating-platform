const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
try {
    console.log(req.headers.authorization);
const authHeader = req.headers.authorization;

if (!authHeader || !authHeader.startsWith("Bearer ")) {
  return res.status(401).json({
    success: false,
    message: "Access token missing",
  });
}

const token = authHeader.split(" ")[1];

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);

req.user = decoded;

next();

} catch (error) {
return res.status(401).json({
success: false,
message: "Invalid or Expired Token",
});
}
};

module.exports = authenticate;
