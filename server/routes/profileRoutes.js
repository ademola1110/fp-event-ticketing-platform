const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/profileController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Get Profile
router.get(
  "/",
  protect,
  authorize("attendee", "organizer", "admin"),
  getProfile,
);

// Update Profile
router.put(
  "/",
  protect,
  authorize("attendee", "organizer", "admin"),
  (req, res, next) => {
    next();
  },
  updateProfile,
);

// Change Password
router.put(
  "/password",
  protect,
  authorize("attendee", "organizer", "admin"),
  changePassword,
);


module.exports = router;
