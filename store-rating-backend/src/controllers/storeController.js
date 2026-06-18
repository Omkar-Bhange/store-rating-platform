const storeService = require("../services/storeService");

const createStore = async (req, res) => {
  try {
    const store = await storeService.createStore(req.body);


    res.status(201).json({
      success: true,
      message: "Store Created Successfully",
      data: store,
    });


  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllStores = async (req, res) => {
try {
const stores =
await storeService.getAllStores(
req.query
);


res.status(200).json({
  success: true,
  data: stores,
});


} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};


module.exports = {
  createStore,
  getAllStores,
};
