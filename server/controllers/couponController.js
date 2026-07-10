const Coupon = require("../models/Coupon");
const Order = require("../models/Order");

// @desc    Get all active coupons
// @route   GET /api/coupons
// @access  Public
exports.getActiveCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find({ isActive: true }).select("-createdAt -updatedAt -__v");
    res.status(200).json({ success: true, count: coupons.length, data: coupons });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Validate a coupon code against subtotal
// @route   POST /api/coupons/validate
// @access  Public
exports.validateCoupon = async (req, res) => {
  try {
    const { code, subtotal } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: "Please provide a coupon code" });
    }

    if (subtotal === undefined || subtotal === null) {
      return res.status(400).json({ success: false, message: "Subtotal is required to validate coupon" });
    }

    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

    if (!coupon) {
      return res.status(404).json({ success: false, message: "Invalid or inactive coupon code" });
    }

    // Check if user has already used this coupon
    const pastOrder = await Order.findOne({
      user: req.user._id,
      couponCode: coupon.code,
      status: { $ne: "Cancelled" }
    });

    if (pastOrder) {
      return res.status(400).json({ success: false, message: "You have already used this coupon." });
    }

    if (subtotal < coupon.minOrderAmount) {
      return res.status(400).json({ 
        success: false, 
        message: `This coupon requires a minimum order of ₹${coupon.minOrderAmount}` 
      });
    }

    let discountAmount = 0;
    let isFreeDelivery = false;

    if (coupon.discountType === "PERCENTAGE") {
      discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
      if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
        discountAmount = coupon.maxDiscount;
      }
    } else if (coupon.discountType === "FIXED") {
      discountAmount = coupon.discountValue;
    } else if (coupon.discountType === "FREE_DELIVERY") {
      isFreeDelivery = true;
    }

    res.status(200).json({
      success: true,
      message: "Coupon applied successfully",
      data: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountAmount,
        isFreeDelivery,
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get active coupons and check if user has used them
// @route   GET /api/coupons/checkout-list
// @access  Private
exports.getCouponsForCheckout = async (req, res) => {
  try {
    const coupons = await Coupon.find({ isActive: true }).select("-createdAt -updatedAt -__v");
    
    // Find all past orders for this user to get used coupons
    const pastOrders = await Order.find({
      user: req.user._id,
      status: { $ne: "Cancelled" },
      couponCode: { $ne: null }
    }).select("couponCode");

    const usedCouponsSet = new Set(pastOrders.map(o => o.couponCode));

    const couponsWithUsage = coupons.map(coupon => ({
      ...coupon.toObject(),
      isUsed: usedCouponsSet.has(coupon.code)
    }));

    res.status(200).json({ success: true, data: couponsWithUsage });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
