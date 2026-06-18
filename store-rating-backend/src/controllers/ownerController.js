const ownerService = require(
"../services/ownerService"
);

const getDashboard = async (
req,
res
) => {
try {
const dashboard =
await ownerService.getOwnerDashboard(
req.user.id
);


res.status(200).json({
  success: true,
  data: dashboard,
});


} catch (error) {
res.status(400).json({
success: false,
message: error.message,
});
}
};

module.exports = {
getDashboard,
};
