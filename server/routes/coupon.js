const express = require("express");
const router = express.Router();
const { getActiveCoupons, validateCoupon, getCouponsForCheckout } = require("../controllers/couponController");
const { protect } = require("../middleware/auth");

router.get("/", getActiveCoupons);
router.get("/checkout-list", protect, getCouponsForCheckout);
router.post("/validate", protect, validateCoupon);

module.exports = router;
