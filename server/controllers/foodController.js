const Food = require("../models/Food");

// @desc    Get all food items (with optional category filter)
// @route   GET /api/food
exports.getAllFood = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = { available: true };

    if (category && category !== "All") {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    let sortOption = {};
    if (sort === "price_asc") sortOption.price = 1;
    else if (sort === "price_desc") sortOption.price = -1;
    else if (sort === "rating") sortOption.rating = -1;
    else sortOption.createdAt = -1;

    const foods = await Food.find(query).sort(sortOption);
    res.json({ success: true, count: foods.length, data: foods });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single food item
// @route   GET /api/food/:id
exports.getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.json({ success: true, data: food });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create food item (Admin)
// @route   POST /api/food
exports.createFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({ success: true, data: food });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update food item (Admin)
// @route   PUT /api/food/:id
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

// @desc    Delete food item (Admin)
// @route   DELETE /api/food/:id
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

// @desc    Get all categories
// @route   GET /api/food/categories
exports.getCategories = async (_req, res) => {
  try {
    const categories = await Food.distinct("category");
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
