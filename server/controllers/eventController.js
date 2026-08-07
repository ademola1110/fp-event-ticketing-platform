const Event = require("../models/Event");
const mongoose = require("mongoose");
const cloudinary = require("../config/cloudinary");
const fs = require("fs-extra");
const Booking = require("../models/Booking");


const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      venue,
      location,
      eventDate,
      eventTime,
      capacity,
      ticketTiers,
      galleryImages,
    } = req.body;

    // Validate required fields first
    if (
      !title ||
      !description ||
      !category ||
      !venue ||
      !location ||
      !eventDate ||
      !eventTime ||
      !capacity ||
      !ticketTiers
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided.",
      });
    }

    // Convert ticketTiers string to array
    let ticketTiersData;

    try {
      ticketTiersData = JSON.parse(ticketTiers);
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket tiers format.",
      });
    }

    // Check ticketTiers is an array
    if (!Array.isArray(ticketTiersData)) {
      return res.status(400).json({
        success: false,
        message: "Ticket tiers must be an array.",
      });
    }

    // Validate total ticket quantity
    const totalTickets = ticketTiersData.reduce(
      (total, tier) => total + Number(tier.quantity),
      0,
    );

    if (totalTickets > Number(capacity)) {
      return res.status(400).json({
        success: false,
        message: "Total ticket quantity cannot exceed event capacity.",
      });
    }

    // Upload cover image to Cloudinary
    let coverImage = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "TicketNG",
      });

      coverImage = result.secure_url;

      // Remove temporary file
      await fs.remove(req.file.path);
    }

    // Get logged-in organizer
    const organizer = req.user._id;

    // Create event
    const event = await Event.create({
      title,
      description,
      category,
      venue,
      location,
      eventDate,
      eventTime,
      organizer,
      capacity: Number(capacity),
      ticketTiers: ticketTiersData,
      coverImage,
      galleryImages: galleryImages || [],
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully.",
      event,
    });
  } catch (error) {
    console.error("Create Event Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};


// Get all events
const getAllEvents = async (req, res) => {
  try {
    const {
      search,
      category,
      location,
      sort,
      month,
      page = 1,
      limit = 10,
    } = req.query;
    let sortOption = { createdAt: -1 };

    // This object will hold all our search conditions
    const query = {};

    // Attendees/public users only see published and approved events
    query.status = "published";
    query.isApproved = true;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);

    const skip = (currentPage - 1) * perPage;

    // Search by title
    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    // search by category
    if (category) {
      query.category = {
        $regex: `^${category}$`,
        $options: "i",
      };
    }

    // search by location
    if (location) {
      query.location = {
        $regex: location,
        $options: "i",
      };
    }

    // search by sort
    if (sort === "newest") {
      sortOption = { createdAt: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "upcoming") {
      sortOption = { eventDate: 1 };
    } else if (sort === "latest") {
      sortOption = { eventDate: -1 };
    } else if (sort === "highest-price") {
      sortOption = { "ticketTiers.price": -1 };
    } else if (sort === "lowest-price") {
      sortOption = { "ticketTiers.price": 1 };
    }

    // search by month in words (e.g. January, February, etc.)
    if (month) {
      const months = {
        january: 0,
        february: 1,
        march: 2,
        april: 3,
        may: 4,
        june: 5,
        july: 6,
        august: 7,
        september: 8,
        october: 9,
        november: 10,
        december: 11,
      };

      const monthIndex = months[month.toLowerCase()];

      if (monthIndex !== undefined) {
        const year = new Date().getFullYear();

        const startOfMonth = new Date(year, monthIndex, 1);

        const endOfMonth = new Date(year, monthIndex + 1, 0, 23, 59, 59, 999);

        query.eventDate = {
          $gte: startOfMonth,
          $lte: endOfMonth,
        };
      }
    }

    const totalEvents = await Event.countDocuments(query);

    const events = await Event.find(query)
      .populate("organizer", "firstName lastName email")
      .sort(sortOption)
      .skip(skip)
      .limit(perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages: Math.ceil(totalEvents / perPage),
      totalEvents,
      count: events.length,
      events,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get a single event by ID
const getSingleEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate the event ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
    }

    // Find event by ID
    const event = await Event.findById(id).populate(
      "organizer",
      "firstName lastName email",
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    // Public users can only see published and approved events
    if (event.status !== "published" || !event.isApproved) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    return res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get events created by the logged-in organizer
const getMyEvents = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);
    const skip = (currentPage - 1) * perPage;

    // Query object
    const query = {
      organizer: req.user._id,
    };

    // Search by title
    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Total events
    const totalEvents = await Event.countDocuments(query);

    // Get paginated events
    const events = await Event.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages: Math.ceil(totalEvents / perPage),
      totalEvents,
      count: events.length,
      events,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

  // Get a single event created by the logged-in organizer
const getMySingleEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate Event ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
    }

    // Find the event belonging to the logged-in organizer
    const event = await Event.findOne({
      _id: id,
      organizer: req.user._id,
    }).populate("organizer", "firstName lastName email");

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    return res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

  // Get all events for admin with filtering, sorting, and pagination
const getAdminEvents = async (req, res) => {
  try {
    const {
      search,
      category,
      location,
      status,
      approved,
      sort,
      month,
      page = 1,
      limit = 10,
    } = req.query;

    let sortOption = { createdAt: -1 };

    const query = {};

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);
    const skip = (currentPage - 1) * perPage;

    // Search by title
    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Category
    if (category) {
      query.category = {
        $regex: `^${category}$`,
        $options: "i",
      };
    }

    // Location
    if (location) {
      query.location = {
        $regex: location,
        $options: "i",
      };
    }

    // Status
    if (status) {
      query.status = {
        $regex: `^${status}$`,
        $options: "i",
      };
    }

    // Approval status
    if (approved === "true") {
      query.isApproved = true;
    }

    if (approved === "false") {
      query.isApproved = false;
    }

    // Sort
    if (sort === "newest") {
      sortOption = { createdAt: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "upcoming") {
      sortOption = { eventDate: 1 };
    } else if (sort === "latest") {
      sortOption = { eventDate: -1 };
    }

    // Month
    if (month) {
      const months = {
        january: 0,
        february: 1,
        march: 2,
        april: 3,
        may: 4,
        june: 5,
        july: 6,
        august: 7,
        september: 8,
        october: 9,
        november: 10,
        december: 11,
      };

      const monthIndex = months[month.toLowerCase()];

      if (monthIndex !== undefined) {
        const year = new Date().getFullYear();

        query.eventDate = {
          $gte: new Date(year, monthIndex, 1),
          $lte: new Date(year, monthIndex + 1, 0, 23, 59, 59, 999),
        };
      }
    }

    const totalEvents = await Event.countDocuments(query);

    const events = await Event.find(query)
      .populate("organizer", "firstName lastName email")
      .sort(sortOption)
      .skip(skip)
      .limit(perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages: Math.ceil(totalEvents / perPage),
      totalEvents,
      count: events.length,
      events,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// get Admin event details
// const getAdminEventDetails = async (req, res) => {
//   try {
//     const event = await Event.findById(req.params.id).populate(
//       "organizer",
//       "firstName lastName email phone",
//     );

//     if (!event) {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found.",
//       });
//     }

//     const bookings = await Booking.find({
//       event: event._id,
//       paymentStatus: "paid",
//     });

//     const ticketsSold = bookings.reduce(
//       (total, booking) => total + booking.quantity,
//       0,
//     );

//     const revenue = bookings.reduce(
//       (total, booking) => total + booking.totalAmount,
//       0,
//     );

//     const ticketsRemaining = event.capacity - ticketsSold;

//     res.status(200).json({
//       success: true,
//       event,
//       statistics: {
//         ticketsSold,
//         ticketsRemaining,
//         revenue,
//       },
//     });
//   } catch (error) {
//     console.error(error);

//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// };

// update event
const getAdminEventDetails = async (req, res) => {
  try {
    console.log("Event ID:", req.params.id);

    const event = await Event.findById(req.params.id).populate(
      "organizer",
      "firstName lastName email phone",
    );

    console.log("Event:", event);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    const bookings = await Booking.find({
      event: event._id,
      paymentStatus: "paid",
    });

    console.log("Bookings:", bookings.length);

    const ticketsSold = bookings.reduce(
      (total, booking) => total + booking.quantity,
      0,
    );

    const revenue = bookings.reduce(
      (total, booking) => total + (booking.totalAmount || 0),
      0,
    );

    const ticketsRemaining = (Number(event.capacity) || 0) - ticketsSold;

    return res.status(200).json({
      success: true,
      event,
      statistics: {
        ticketsSold,
        ticketsRemaining,
        revenue,
      },
    });
  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPendingEvents = async (req, res) => {
  try {
    const events = await Event.find({
      isApproved: false,
    }).populate("organizer", "firstName lastName");

    res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      category,
      venue,
      location,
      eventDate,
      eventTime,
      capacity,
      ticketTiers,
      galleryImages,
      status,
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this event.",
      });
    }

    if (title !== undefined) {
      event.title = title;
    }
    if (description !== undefined) {
      event.description = description;
    }
    if (category !== undefined) {
      event.category = category;
    }
    if (venue !== undefined) {
      event.venue = venue;
    }
    if (location !== undefined) {
      event.location = location;
    }
    if (eventDate !== undefined) {
      event.eventDate = eventDate;
    }
    if (eventTime !== undefined) {
      event.eventTime = eventTime;
    }
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "event-ticketing",
      });

      // Delete temporary file
      await fs.remove(req.file.path);

      // Save Cloudinary URL
      event.coverImage = result.secure_url;
    }
    if (status !== undefined) {
      event.status = status;
    }

    if (capacity !== undefined) {
      event.capacity = capacity;
    }

    if (ticketTiers !== undefined) {
      event.ticketTiers = JSON.parse(ticketTiers);
    }

    if (galleryImages !== undefined) {
      event.galleryImages = galleryImages;
    }

    const totalTickets = event.ticketTiers.reduce(
      (total, tier) => total + tier.quantity,
      0,
    );

    if (totalTickets > event.capacity) {
      return res.status(400).json({
        success: false,
        message: "Total ticket quantity cannot exceed event capacity.",
      });
    }

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      event,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const approveEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (event.isApproved) {
      return res.status(400).json({
        success: false,
        message: "Event has already been approved.",
      });
    }

    event.isApproved = true;

    // Ensure the event is published
    event.status = "published";

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Event approved successfully.",
      event,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const rejectEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    event.isApproved = false;

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Event rejected.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const cancelEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    event.status = "cancelled";

    await event.save();

    return res.status(200).json({
      success: true,
      message: "Event cancelled successfully.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (
      req.user.role !== "admin" &&
      event.organizer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this event.",
      });
    }

    await event.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  getMyEvents,
  getMySingleEvent,
  getAdminEvents,
  getAdminEventDetails,
  getPendingEvents,
  updateEvent,
  approveEvent,
  rejectEvent,
  cancelEvent,
  deleteEvent,
};
