const router = require("express").Router();
const { register, login, getMe, updateProfile, logout, deleteAccount } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);
router.post("/logout", logout);
router.delete("/delete", protect, deleteAccount);


module.exports = router;
