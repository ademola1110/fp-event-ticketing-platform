const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
  initializePayment,
  verifyPayment,
} = require("../controllers/paymentController");

router.post("/initialize", protect, authorize("attendee"), initializePayment);
router.get("/verify/:reference", protect, authorize("attendee"), verifyPayment);

module.exports = router;
