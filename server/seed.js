const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");
const Food = require("./models/Food");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB for seeding");

    // Clear existing data
    await User.deleteMany({});
    await Food.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // ── Create Admin User ──────────────────────────────────
    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      password: "admin123",
      role: "admin",
      phone: "+91 9876543210",
    });

    // ── Create Demo Customer ───────────────────────────────
    await User.create({
      name: "John Doe",
      email: "john@gmail.com",
      password: "customer123",
      role: "customer",
      phone: "+91 9876543211",
      address: {
        street: "42 MG Road",
        city: "Bangalore",
        state: "Karnataka",
        zipCode: "560001",
      },
    });

    // ── Create Delivery Partner ────────────────────────────
    await User.create({
      name: "Delivery Partner",
      email: "delivery@gmail.com",
      password: "delivery123",
      role: "delivery",
      phone: "+91 9876543212",
    });

    console.log("👤 Users seeded");

    // ── Seed Food Items ────────────────────────────────────
    const foods = [
      // Biryani
      {
        name: "Hyderabadi Chicken Biryani",
        description: "Aromatic basmati rice layered with tender chicken, saffron, and secret spices.",
        price: 299,
        category: "Biryani",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400&q=80",
        rating: 4.5,
        restaurant: "Paradise Biryani",
        isVeg: false,
        isBestseller: true,
        offer: "20% OFF",
        deliveryTime: "30-35 min",
      },
      {
        name: "Paneer Biryani",
        description: "Fragrant basmati rice with marinated paneer cubes, caramelized onions, and aromatic spices.",
        price: 249,
        category: "Biryani",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80",
        rating: 4.2,
        restaurant: "Biryani House",
        isVeg: true,
        isBestseller: false,
        offer: "",
        deliveryTime: "25-35 min",
      },
      {
        name: "Mutton Biryani",
        description: "Premium goat meat slow-cooked with aged basmati rice, whole spices, and fried onions.",
        price: 399,
        category: "Biryani",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
        rating: 4.7,
        restaurant: "Royal Kitchen",
        isVeg: false,
        isBestseller: true,
        offer: "Free Delivery",
        deliveryTime: "35-45 min",
      },
      // Pizza
      {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and fragrant basil.",
        price: 199,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
        rating: 4.3,
        restaurant: "Pizza Hub",
        isVeg: true,
        isBestseller: true,
        offer: "Buy 1 Get 1",
        deliveryTime: "20-30 min",
      },
      {
        name: "BBQ Chicken Pizza",
        description: "Smoky BBQ sauce base topped with grilled chicken, red onions, and melted cheese.",
        price: 349,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
        rating: 4.4,
        restaurant: "Pizza Hub",
        isVeg: false,
        isBestseller: false,
        offer: "15% OFF",
        deliveryTime: "25-35 min",
      },
      {
        name: "Farmhouse Pizza",
        description: "Loaded with fresh capsicum, onion, tomato, mushroom, and sweet corn.",
        price: 279,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
        rating: 4.1,
        restaurant: "Domino's",
        isVeg: true,
        isBestseller: false,
        offer: "",
        deliveryTime: "20-30 min",
      },
      // Burger
      {
        name: "Classic Smash Burger",
        description: "Double-smashed beef patties with cheese, caramelized onions, and special sauce.",
        price: 179,
        category: "Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
        rating: 4.6,
        restaurant: "Burger King",
        isVeg: false,
        isBestseller: true,
        offer: "Free Fries",
        deliveryTime: "15-25 min",
      },
      {
        name: "Crispy Veg Burger",
        description: "Crispy vegetable patty with fresh lettuce and mayo in a toasted bun.",
        price: 149,
        category: "Burger",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80",
        rating: 4.0,
        restaurant: "McFoodMan",
        isVeg: true,
        isBestseller: false,
        offer: "",
        deliveryTime: "15-20 min",
      },
      // Chinese
      {
        name: "Chicken Manchurian",
        description: "Crispy chicken pieces tossed in a spicy, tangy Indo-Chinese sauce.",
        price: 219,
        category: "Chinese",
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80",
        rating: 4.3,
        restaurant: "Wok Express",
        isVeg: false,
        isBestseller: true,
        offer: "10% OFF",
        deliveryTime: "20-30 min",
      },
      {
        name: "Veg Hakka Noodles",
        description: "Stir-fried noodles with crunchy vegetables and soy sauce.",
        price: 159,
        category: "Chinese",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80",
        rating: 4.1,
        restaurant: "Wok Express",
        isVeg: true,
        isBestseller: false,
        offer: "",
        deliveryTime: "15-25 min",
      },
      {
        name: "Dragon Chicken",
        description: "Spicy crispy chicken with fiery dragon sauce and scallions.",
        price: 259,
        category: "Chinese",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80",
        rating: 4.5,
        restaurant: "Dragon Wok",
        isVeg: false,
        isBestseller: false,
        offer: "Free Delivery",
        deliveryTime: "25-35 min",
      },
      // North Indian
      {
        name: "Butter Chicken",
        description: "Tender chicken in a rich, creamy tomato-based gravy.",
        price: 289,
        category: "North Indian",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",
        rating: 4.8,
        restaurant: "Punjab Grill",
        isVeg: false,
        isBestseller: true,
        offer: "25% OFF",
        deliveryTime: "30-40 min",
      },
      {
        name: "Dal Makhani",
        description: "Black lentils slow-cooked overnight with butter and cream.",
        price: 199,
        category: "North Indian",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80",
        rating: 4.4,
        restaurant: "Punjab Grill",
        isVeg: true,
        isBestseller: true,
        offer: "",
        deliveryTime: "25-35 min",
      },
      {
        name: "Chole Bhature",
        description: "Spicy chickpea curry served with fluffy deep-fried bread.",
        price: 149,
        category: "North Indian",
        image: "/images/chole_bhature.png",
        rating: 4.3,
        restaurant: "Dilli Darbar",
        isVeg: true,
        isBestseller: false,
        offer: "Free Lassi",
        deliveryTime: "20-30 min",
      },
      {
        name: "Palak Paneer",
        description: "Fresh spinach puree slow-cooked with paneer cubes and mild Indian spices.",
        price: 219,
        category: "North Indian",
        image: "/images/palak_paneer.png",
        rating: 4.5,
        restaurant: "Punjab Grill",
        isVeg: true,
        isBestseller: true,
        offer: "",
        deliveryTime: "25-35 min",
      },
      {
        name: "Tandoori Chicken",
        description: "Whole chicken marinated in yogurt and spices, roasted in a traditional clay oven.",
        price: 349,
        category: "North Indian",
        image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400&q=80",
        rating: 4.8,
        restaurant: "Dilli Darbar",
        isVeg: false,
        isBestseller: true,
        offer: "10% OFF",
        deliveryTime: "30-40 min",
      },
      {
        name: "Garlic Naan",
        description: "Soft and fluffy Indian flatbread baked in a tandoor, topped with minced garlic and butter.",
        price: 59,
        category: "North Indian",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80",
        rating: 4.6,
        restaurant: "Punjab Grill",
        isVeg: true,
        isBestseller: false,
        offer: "",
        deliveryTime: "15-20 min",
      },
      {
        name: "Kadai Paneer",
        description: "Paneer and bell peppers cooked in a spicy tomato gravy with freshly ground kadai masala.",
        price: 239,
        category: "North Indian",
        image: "/images/kadai_paneer.png",
        rating: 4.4,
        restaurant: "Dilli Darbar",
        isVeg: true,
        isBestseller: false,
        offer: "Free Delivery",
        deliveryTime: "25-35 min",
      },
      // South Indian
      {
        name: "Masala Dosa",
        description: "Crispy golden crepe filled with spiced potato masala.",
        price: 129,
        category: "South Indian",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
        rating: 4.5,
        restaurant: "Sagar Ratna",
        isVeg: true,
        isBestseller: true,
        offer: "",
        deliveryTime: "15-20 min",
      },
      {
        name: "Idli Sambar",
        description: "Soft steamed rice cakes served with tangy lentil sambar.",
        price: 99,
        category: "South Indian",
        image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&q=80",
        rating: 4.2,
        restaurant: "Sagar Ratna",
        isVeg: true,
        isBestseller: false,
        offer: "Free Delivery",
        deliveryTime: "10-15 min",
      },
      // Street Food
      {
        name: "Pani Puri",
        description: "Crispy hollow puris filled with spicy mint water.",
        price: 79,
        category: "Street Food",
        image: "/images/panipuri.png",
        rating: 4.6,
        restaurant: "Chaat Corner",
        isVeg: true,
        isBestseller: true,
        offer: "",
        deliveryTime: "10-15 min",
      },
      {
        name: "Samosa Chaat",
        description: "Crushed samosas topped with yogurt, chutneys, and spices.",
        price: 49,
        category: "Street Food",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80",
        rating: 4.4,
        restaurant: "Mumbai Express",
        isVeg: true,
        isBestseller: true,
        offer: "₹10 OFF",
        deliveryTime: "10-15 min",
      },
      // Desserts
      {
        name: "Gulab Jamun",
        description: "Soft milk dumplings soaked in rose-flavored sugar syrup.",
        price: 99,
        category: "Desserts",
        image: "/images/gulab_jamun.png",
        rating: 4.5,
        restaurant: "Sweet Palace",
        isVeg: true,
        isBestseller: true,
        offer: "",
        deliveryTime: "15-20 min",
      },
      {
        name: "Chocolate Cake",
        description: "Warm, gooey chocolate cake with a molten center.",
        price: 199,
        category: "Desserts",
        image: "/images/chocolate_cake.png",
        rating: 4.7,
        restaurant: "Cafe Mocha",
        isVeg: true,
        isBestseller: true,
        offer: "15% OFF",
        deliveryTime: "20-25 min",
      },
      // Beverages
      {
        name: "Mango Smoothie",
        description: "Thick, creamy yogurt drink blended with fresh mango.",
        price: 89,
        category: "Beverages",
        image: "/images/mango_smoothie.png",
        rating: 4.4,
        restaurant: "Lassi Shop",
        isVeg: true,
        isBestseller: true,
        offer: "",
        deliveryTime: "5-10 min",
      },
      {
        name: "Cold Coffee",
        description: "Rich cold coffee blended with premium espresso.",
        price: 129,
        category: "Beverages",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
        rating: 4.3,
        restaurant: "Cafe Mocha",
        isVeg: true,
        isBestseller: false,
        offer: "",
        deliveryTime: "5-10 min",
      },
      // Healthy
      {
        name: "Quinoa Bowl",
        description: "Nutrient-packed bowl with quinoa, chickpeas, and tomatoes.",
        price: 329,
        category: "Healthy",
        image: "/images/quinoa_bowl_cooked.png",
        rating: 4.6,
        restaurant: "Green Bowl",
        isVeg: true,
        isBestseller: false,
        offer: "Free Delivery",
        deliveryTime: "20-30 min",
      },
      {
        name: "Chicken Salad",
        description: "Fresh mixed greens with grilled chicken breast.",
        price: 279,
        category: "Healthy",
        image: "/images/chicken_salad_cooked.png",
        rating: 4.3,
        restaurant: "Green Bowl",
        isVeg: false,
        isBestseller: false,
        offer: "",
        deliveryTime: "15-25 min",
      },
    ];

    await Food.insertMany(foods);
    console.log(`🍔 ${foods.length} food items seeded`);

    console.log("\n──────────────────────────────────────────");
    console.log("✅ Seeding complete!");
    console.log("──────────────────────────────────────────");
    console.log("📧 Admin:    admin@gmail.com / admin123");
    console.log("📧 Customer: john@gmail.com / customer123");
    console.log("📧 Delivery: delivery@gmail.com / delivery123");
    console.log("──────────────────────────────────────────\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

seedData();
