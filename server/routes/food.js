const router = require("express").Router();
const {
  getAllFood,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  getCategories,
} = require("../controllers/foodController");
const { protect, authorize } = require("../middleware/auth");

// Public routes
router.get("/", getAllFood);
router.get("/categories", getCategories);
router.get("/:id", getFoodById);

// Admin-only routes
router.post("/", protect, authorize("admin"), createFood);
router.put("/:id", protect, authorize("admin"), updateFood);
router.delete("/:id", protect, authorize("admin"), deleteFood);

module.exports = router;
