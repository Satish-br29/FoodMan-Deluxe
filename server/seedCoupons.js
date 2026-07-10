const mongoose = require("mongoose");
require("dotenv").config();
const Coupon = require("./models/Coupon");

const coupons = [
  {
    code: "DELUXE60",
    discountType: "PERCENTAGE",
    discountValue: 60,
    maxDiscount: 120,
    minOrderAmount: 399,
    description: "Get 60% off up to ₹120. Valid on orders above ₹399",
  },
  {
    code: "FEASTNOW",
    discountType: "FIXED",
    discountValue: 150,
    maxDiscount: null,
    minOrderAmount: 899,
    description: "Flat ₹150 discount on family meals. Orders above ₹899",
  },
  {
    code: "WEEKEND",
    discountType: "FIXED",
    discountValue: 200,
    maxDiscount: null,
    minOrderAmount: 499,
    description: "Weekend special: Flat ₹200 off on orders above ₹499",
  },
  {
    code: "DELUXENEW",
    discountType: "PERCENTAGE",
    discountValue: 66,
    maxDiscount: 126,
    minOrderAmount: 150,
    description: "66% OFF UPTO ₹126 on your first order",
  },
  {
    code: "FREEDEL",
    discountType: "FREE_DELIVERY",
    discountValue: 0,
    maxDiscount: null,
    minOrderAmount: 499,
    description: "FREE DELIVERY on orders above ₹499",
  },
  {
    code: "PARTY50",
    discountType: "FIXED",
    discountValue: 150,
    maxDiscount: null,
    minOrderAmount: 999,
    description: "₹150 OFF on orders above ₹999",
  }
];

const seedCoupons = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Coupon.deleteMany(); // Clear existing
    console.log("Cleared existing coupons");

    await Coupon.insertMany(coupons);
    console.log("Successfully seeded coupons!");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding coupons:", error);
    process.exit(1);
  }
};

seedCoupons();
