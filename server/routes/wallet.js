const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { getWallet, addMoneyToWallet, convertCoins } = require("../controllers/walletController");

router.use(protect);

router.get("/", getWallet);
router.post("/add", addMoneyToWallet);
router.post("/convert-coins", convertCoins);

module.exports = router;
