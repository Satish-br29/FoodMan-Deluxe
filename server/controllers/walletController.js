const User = require("../models/User");

// Exchange rate: 10 coins = ₹1
const COINS_PER_RUPEE = 10;
// Coins earned per ₹100 of order value
const COINS_PER_100_SPENT = 5;
// Minimum coins to convert
const MIN_COINS_TO_CONVERT = 200;

// @desc    Get wallet balance and coins for logged-in user
// @route   GET /api/wallet
// @access  Private
exports.getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("walletBalance foodmanCoins name");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({
      success: true,
      data: {
        walletBalance: user.walletBalance,
        foodmanCoins: user.foodmanCoins,
        exchangeRate: COINS_PER_RUPEE,
        minCoinsToConvert: MIN_COINS_TO_CONVERT,
        coinsValue: parseFloat((user.foodmanCoins / COINS_PER_RUPEE).toFixed(2)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add money to wallet
// @route   POST /api/wallet/add
// @access  Private
exports.addMoneyToWallet = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount < 10) {
      return res.status(400).json({ message: "Minimum top-up amount is ₹10" });
    }
    if (amount > 50000) {
      return res.status(400).json({ message: "Maximum top-up amount is ₹50,000" });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { walletBalance: Number(amount) } },
      { new: true }
    ).select("walletBalance foodmanCoins");

    res.json({
      success: true,
      message: `₹${amount} added to your wallet!`,
      data: { walletBalance: user.walletBalance },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Convert FoodMan Coins to wallet balance
// @route   POST /api/wallet/convert-coins
// @access  Private
exports.convertCoins = async (req, res) => {
  try {
    const { coins } = req.body;
    const user = await User.findById(req.user._id).select("walletBalance foodmanCoins");

    if (!user) return res.status(404).json({ message: "User not found" });
    if (!coins || coins < MIN_COINS_TO_CONVERT) {
      return res.status(400).json({ message: `Minimum ${MIN_COINS_TO_CONVERT} coins required to convert` });
    }
    if (coins > user.foodmanCoins) {
      return res.status(400).json({ message: "You do not have enough coins" });
    }
    // Only allow converting multiples of 10
    const validCoins = Math.floor(coins / 10) * 10;
    const rupees = validCoins / COINS_PER_RUPEE;

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { foodmanCoins: -validCoins, walletBalance: rupees } },
      { new: true }
    ).select("walletBalance foodmanCoins");

    res.json({
      success: true,
      message: `${validCoins} coins converted to ₹${rupees}!`,
      data: { walletBalance: updated.walletBalance, foodmanCoins: updated.foodmanCoins },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Internal helper — called by order controller when order is Delivered
// Awards 5 coins per ₹100 spent
exports.awardCoinsForDelivery = async (userId, grandTotal) => {
  try {
    const coinsEarned = Math.floor((grandTotal / 100) * COINS_PER_100_SPENT);
    if (coinsEarned > 0) {
      await User.findByIdAndUpdate(userId, { $inc: { foodmanCoins: coinsEarned } });
    }
    return coinsEarned;
  } catch (err) {
    console.error("Failed to award coins:", err.message);
    return 0;
  }
};

module.exports.COINS_PER_RUPEE = COINS_PER_RUPEE;
module.exports.MIN_COINS_TO_CONVERT = MIN_COINS_TO_CONVERT;
