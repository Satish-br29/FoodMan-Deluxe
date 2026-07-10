const router = require("express").Router();
const {
  checkoutOrder,
  verifyPayment,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/auth");

// Customer routes
router.post("/checkout", protect, checkoutOrder);
router.patch("/verify-payment", protect, verifyPayment);
router.get("/my", protect, getMyOrders);
router.get("/:id", protect, getOrderById);

// Admin / Delivery routes
router.get("/", protect, authorize("admin", "delivery"), getAllOrders);
router.put("/:id/status", protect, authorize("admin", "delivery"), updateOrderStatus);

module.exports = router;
