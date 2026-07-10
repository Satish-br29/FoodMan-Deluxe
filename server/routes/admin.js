const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const {
  getAdminStats,
  createFood,
  updateFood,
  deleteFood,
  getAllOrders,
  updateOrderStatus,
  getAllBookings,
  updateBookingStatus,
  createCoupon,
} = require("../controllers/adminController");

// Apply middleware to all routes in this file
router.use(protect);
router.use(authorize("admin", "delivery"));

// Dashboard Stats
router.route("/stats").get(getAdminStats);

// Food Routes (Admin specific actions)
router.route("/food").post(createFood);
router.route("/food/:id").put(updateFood).delete(deleteFood);

// Order Routes
router.route("/orders").get(getAllOrders);
router.route("/orders/:id/status").patch(updateOrderStatus);

// Booking Routes
router.route("/bookings").get(getAllBookings);
router.route("/bookings/:id/status").patch(updateBookingStatus);

// Coupon Routes
router.route("/coupons").post(createCoupon);

module.exports = router;
