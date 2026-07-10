const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Food name is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Biryani",
        "Pizza",
        "Burger",
        "Chinese",
        "Desserts",
        "Beverages",
        "North Indian",
        "South Indian",
        "Street Food",
        "Healthy",
      ],
    },
    image: {
      type: String,
      default: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    },
    rating: {
      type: Number,
      default: 4.0,
      min: 0,
      max: 5,
    },
    restaurant: {
      type: String,
      default: "FoodMan Kitchen",
    },
    isVeg: {
      type: Boolean,
      default: false,
    },
    isBestseller: {
      type: Boolean,
      default: false,
    },
    offer: {
      type: String,
      default: "",
    },
    deliveryTime: {
      type: String,
      default: "30-40 min",
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
