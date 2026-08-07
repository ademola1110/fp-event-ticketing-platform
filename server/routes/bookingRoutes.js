const express = require("express");
const router = express.Router();

const {
  bookTicket,
  getMyBookings,
  getSingleBooking,
  cancelBooking,
  getOrganizerBookings,
  getOrganizerBookingDetails,
  getAllBookings,
} = require("../controllers/bookingController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Book ticket
router.post("/book", protect, authorize("attendee"), bookTicket);

// Attendee bookings
router.get("/my-bookings", protect, authorize("attendee"), getMyBookings);

// Cancel booking
router.put(
  "/cancel/:id",
  protect,
  authorize("attendee", "admin"),
  cancelBooking,
);

// Organizer bookings
router.get(
  "/organizer-bookings",
  protect,
  authorize("organizer"),
  getOrganizerBookings,
);

// Organizer booking details
router.get(
  "/organizer/:id",
  protect,
  authorize("organizer"),
  getOrganizerBookingDetails,
);

// Admin - all bookings
router.get("/", protect, authorize("admin"), getAllBookings);

// Get single attendee booking
// IMPORTANT: Keep this LAST
router.get("/:id", protect, authorize("attendee"), getSingleBooking);

module.exports = router;
