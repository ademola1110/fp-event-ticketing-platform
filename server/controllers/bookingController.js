const Booking = require("../models/Booking");
const Event = require("../models/Event");
const mongoose = require("mongoose");

const bookTicket = async (req, res) => {
  try {
    const { eventId, ticketTier, quantity } = req.body;

    if (!eventId || !ticketTier || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided.",
      });
    }

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (!event.isApproved) {
      return res.status(400).json({
        success: false,
        message: "This event has not been approved yet.",
      });
    }

    if (event.status !== "published") {
      return res.status(400).json({
        success: false,
        message: "This event is not available for booking.",
      });
    }

    const selectedTier = event.ticketTiers.find(
      (tier) => tier.name.toLowerCase() === ticketTier.toLowerCase(),
    );

    if (!selectedTier) {
      return res.status(404).json({
        success: false,
        message: "Ticket tier not found.",
      });
    }

    const totalAmount = selectedTier.price * quantity;

    const bookingReference = "BOOK-" + Date.now();

    const booking = await Booking.create({
      attendee: req.user._id,
      event: event._id,
      ticketTier,
      quantity,
      totalAmount,
      bookingReference,
      paymentStatus: "pending",
      bookingStatus: "active",
    });

    return res.status(201).json({
      success: true,
      message: "Booking created. Proceed to payment.",
      booking,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);
    const skip = (currentPage - 1) * perPage;

    const bookings = await Booking.find({
      attendee: req.user._id,
    })
      .populate(
        "event",
        "title venue location eventDate eventTime coverImage status",
      )
      .sort({ createdAt: -1 });

    const totalBookings = bookings.length;
    const totalPages = Math.ceil(totalBookings / perPage);

    const paginatedBookings = bookings.slice(skip, skip + perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages,
      totalBookings,
      count: paginatedBookings.length,
      bookings: paginatedBookings,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getSingleBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await Booking.findById(id)
      .populate(
        "event",
        "title venue location eventDate eventTime coverImage status",
      )
      .populate("attendee", "firstName lastName email phone");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (
      req.user.role !== "admin" &&
      booking.attendee._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (
      req.user.role !== "admin" &&
      booking.attendee.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this booking.",
      });
    }

    if (booking.bookingStatus === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking has already been cancelled.",
      });
    }

    const event = await Event.findById(booking.event);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    const selectedTier = event.ticketTiers.find(
      (tier) => tier.name.toLowerCase() === booking.ticketTier.toLowerCase(),
    );

    if (!selectedTier) {
      return res.status(404).json({
        success: false,
        message: "Ticket tier not found.",
      });
    }

    selectedTier.sold -= booking.quantity;

    if (selectedTier.sold < 0) {
      selectedTier.sold = 0;
    }

    booking.bookingStatus = "cancelled";
    booking.cancelledAt = new Date();

    await event.save();
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully.",
      booking,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getOrganizerBookings = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);
    const skip = (currentPage - 1) * perPage;

    // Find all events created by the organizer
    const organizerEvents = await Event.find({
      organizer: req.user._id,
    }).select("_id");

    const eventIds = organizerEvents.map((event) => event._id);

    // Query
    const query = {
      event: { $in: eventIds },
    };

    // Search by booking reference or ticket tier
    if (search) {
      query.$or = [
        {
          bookingReference: {
            $regex: search,
            $options: "i",
          },
        },
        {
          ticketTier: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Total bookings
    const totalBookings = await Booking.countDocuments(query);

    // Get paginated bookings
    const bookings = await Booking.find(query)
      .populate("attendee", "firstName lastName email phone")
      .populate("event", "title venue location eventDate eventTime")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages: Math.ceil(totalBookings / perPage),
      totalBookings,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getOrganizerBookingDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await Booking.findById(id)
      .populate("attendee", "firstName lastName email phone")
      .populate(
        "event",
        "title venue location eventDate eventTime coverImage organizer",
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (
      !booking.event ||
      booking.event.organizer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);
    const skip = (currentPage - 1) * perPage;

    // Fetch all bookings with attendee and event
    let bookings = await Booking.find()
      .populate("attendee", "firstName lastName email phone")
      .populate("event", "title venue location eventDate eventTime coverImage")
      .sort({ createdAt: -1 });

    // Server-side search
    if (search.trim()) {
      const keyword = search.toLowerCase();

      bookings = bookings.filter((booking) => {
        const attendeeName =
          `${booking.attendee?.firstName || ""} ${booking.attendee?.lastName || ""}`.toLowerCase();

        const attendeeEmail = (booking.attendee?.email || "").toLowerCase();

        const eventTitle = (booking.event?.title || "").toLowerCase();

        const reference = (booking.bookingReference || "").toLowerCase();

        const ticketTier = (booking.ticketTier || "").toLowerCase();

        const paymentStatus = (booking.paymentStatus || "").toLowerCase();

        const bookingStatus = (booking.bookingStatus || "").toLowerCase();

        return (
          attendeeName.includes(keyword) ||
          attendeeEmail.includes(keyword) ||
          eventTitle.includes(keyword) ||
          reference.includes(keyword) ||
          ticketTier.includes(keyword) ||
          paymentStatus.includes(keyword) ||
          bookingStatus.includes(keyword)
        );
      });
    }

    const totalBookings = bookings.length;
    const totalPages = Math.ceil(totalBookings / perPage);

    const paginatedBookings = bookings.slice(skip, skip + perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages,
      totalBookings,
      count: paginatedBookings.length,
      bookings: paginatedBookings,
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
  bookTicket,
  getMyBookings,
  getSingleBooking,
  cancelBooking,
  getOrganizerBookings,
  getOrganizerBookingDetails,
  getAllBookings,
};
