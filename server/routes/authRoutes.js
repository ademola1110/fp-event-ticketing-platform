const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const { register, login } = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Current logged in user
router.get(
  "/profile",
  protect,
  authorize("attendee", "organizer", "admin"),
  (req, res) => {
    res.json({
      success: true,
      user: req.user,
    });
  },
);

// Admin route
router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin",
  });
});

module.exports = router;
