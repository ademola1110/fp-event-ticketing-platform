const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
  getMyTickets,
  getSingleTicket,
  downloadTicket,
} = require("../controllers/ticketController");

// Get all tickets of logged-in attendee
router.get("/my-tickets", protect, authorize("attendee"), getMyTickets);

// Download ticket PDF
router.get("/download/:id", protect, authorize("attendee"), downloadTicket);

// Get a single ticket
router.get("/:id", protect, authorize("attendee"), getSingleTicket);

module.exports = router;
