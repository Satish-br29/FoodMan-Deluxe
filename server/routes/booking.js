const router = require("express").Router();
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBooking,
  cancelBooking,
} = require("../controllers/bookingController");
const { protect, authorize } = require("../middleware/auth");

// Customer routes
router.post("/", protect, createBooking);
router.get("/my", protect, getMyBookings);
router.delete("/:id", protect, cancelBooking);

// Admin routes
router.get("/", protect, authorize("admin"), getAllBookings);
router.put("/:id", protect, authorize("admin"), updateBooking);

module.exports = router;
