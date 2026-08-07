const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const {
  createEvent,
  getAllEvents,
  getMyEvents,
  getSingleEvent,
  getMySingleEvent,
  getAdminEvents,
  getAdminEventDetails,
  getPendingEvents,
  updateEvent,
  approveEvent,
  rejectEvent,
  cancelEvent,
  deleteEvent,
} = require("../controllers/eventController");

// Public Routes
// Get all published events
router.get("/", getAllEvents);

// Organizer Routes
// Create event
router.post(
  "/",
  protect,
  authorize("organizer"),
  upload.single("coverImage"),
  createEvent,
);

// Get organizer events (all events created by organizer)
router.get("/my-events", protect, authorize("organizer"), getMyEvents);

// Get single organizer event
router.get("/my-events/:id", protect, authorize("organizer"), getMySingleEvent);

// Update event
router.put(
  "/:id",
  protect,
  authorize("organizer"),
  upload.single("coverImage"),
  updateEvent,
);

// Delete event
router.delete("/:id", protect, authorize("organizer", "admin"), deleteEvent);

/// Admin Routes
// Get all events (Admin)
router.get("/admin/all", protect, authorize("admin"), getAdminEvents);

// Get pending events (Admin)
router.get("/admin/pending", protect, authorize("admin"), getPendingEvents);

// Get event details (Admin)
router.get("/admin/:id", protect, authorize("admin"), getAdminEventDetails);

// Approve event
router.patch("/admin/:id/approve", protect, authorize("admin"), approveEvent);

// Reject event
router.patch("/admin/:id/reject", protect, authorize("admin"), rejectEvent);

// Cancel event
router.patch("/admin/:id/cancel", protect, authorize("admin"), cancelEvent);

// Public Single Event
router.get("/:id", getSingleEvent);

module.exports = router;
