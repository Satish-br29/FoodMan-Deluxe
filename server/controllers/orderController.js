const Order = require("../models/Order");
const User = require("../models/User");
const { awardCoinsForDelivery } = require("./walletController");

// @desc    Initialize checkout order
// @route   POST /api/orders/checkout
exports.checkoutOrder = async (req, res) => {
  try {
    const { items, totalPrice, deliveryCharge, tax, grandTotal, paymentMethod, deliveryAddress, couponCode } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    let walletAmountUsed = 0;

    // --- Wallet Payment Logic ---
    if (paymentMethod === "Wallet") {
      const user = await User.findById(req.user._id).select("walletBalance");
      if (!user) return res.status(404).json({ message: "User not found" });
      if (user.walletBalance < grandTotal) {
        return res.status(400).json({ message: `Insufficient wallet balance. Available: ₹${user.walletBalance}` });
      }
      // Deduct wallet immediately
      await User.findByIdAndUpdate(req.user._id, { $inc: { walletBalance: -grandTotal } });
      walletAmountUsed = grandTotal;
    }

    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice,
      deliveryCharge: deliveryCharge || 0,
      tax: tax || 0,
      discount: req.body.discount || 0,
      couponCode: couponCode || null,
      grandTotal,
      paymentMethod: paymentMethod || "COD",
      walletAmountUsed,
      status: "Pending Payment",
      paymentStatus: paymentMethod === "Wallet" ? "Paid" : "Pending",
      deliveryAddress,
    });

    res.status(201).json({ success: true, orderId: order._id, data: order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify mock payment
// @route   PATCH /api/orders/verify-payment
exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentMethod } = req.body;
    
    // In a real app, verify gateway signature here
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId, 
      { 
        status: "Placed", 
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === "COD" ? "Pending" : "Paid"
      },
      { new: true }
    );
    
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.status(200).json({ success: true, order: updatedOrder });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in user's orders
// @route   GET /api/orders/my
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email phone"
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Check ownership or admin role
    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin" &&
      req.user.role !== "delivery"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get ALL orders (Admin)
// @route   GET /api/orders
exports.getAllOrders = async (_req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (Admin / Delivery)
// @route   PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      "Pending Payment",
      "Placed",
      "Confirmed",
      "Preparing",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status,
        ...(status === "Delivered" ? { paymentStatus: "Paid" } : {}),
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Award FoodMan Coins on successful delivery
    if (status === "Delivered") {
      const coinsAwarded = await awardCoinsForDelivery(order.user, order.grandTotal);
      return res.json({ success: true, data: order, coinsAwarded });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
