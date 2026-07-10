const Food = require("../models/Food");
const Order = require("../models/Order");
const Booking = require("../models/Booking");
const Coupon = require("../models/Coupon");

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
exports.getAdminStats = async (_req, res) => {
  try {
    // Total Revenue (only from delivered/paid orders)
    const orders = await Order.find({ status: "Delivered" });
    const totalRevenue = orders.reduce((acc, order) => acc + order.grandTotal, 0);

    // Active Orders (not delivered and not cancelled)
    const activeOrders = await Order.countDocuments({
      status: { $nin: ["Delivered", "Cancelled"] }
    });

    // New/Pending Bookings (removes from counter once confirmed)
    const activeBookings = await Booking.countDocuments({
      status: "Pending"
    });

    res.json({
      success: true,
      data: {
        totalRevenue,
        activeOrders,
        activeBookings
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- FOOD MANAGEMENT ---

exports.createFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({ success: true, data: food });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.json({ success: true, data: food });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.json({ success: true, message: "Food item deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- ORDER MANAGEMENT ---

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

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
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

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- BOOKING MANAGEMENT ---

exports.getAllBookings = async (_req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email phone")
      .sort({ date: -1 });
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- COUPON MANAGEMENT ---

exports.createCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({ success: true, data: coupon });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Coupon code already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};
