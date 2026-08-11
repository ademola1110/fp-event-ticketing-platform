const Event = require("../models/Event");
const Booking = require("../models/Booking");
const User = require("../models/User");

// ORGANIZER DASHBOARD
const organizerDashboard = async (req, res) => {
  try {
    // Organizer events
    const events = await Event.find({
      organizer: req.user._id,
    });

    const eventIds = events.map((event) => event._id);

    // Organizer bookings
    const bookings = await Booking.find({
      event: { $in: eventIds },
    });

    // EVENT STATISTICS
    const totalEvents = events.length;

    const publishedEvents = events.filter(
      (event) => event.status === "published",
    ).length;

    const draftEvents = events.filter(
      (event) => event.status === "draft",
    ).length;

    const cancelledEvents = events.filter(
      (event) => event.status === "cancelled",
    ).length;

    const approvedEvents = events.filter(
      (event) => event.isApproved === true,
    ).length;

    const pendingApproval = events.filter(
      (event) => event.status === "pending",
    ).length;

    const rejectedEvents = events.filter(
      (event) => event.status === "rejected",
    ).length;

    // BOOKING STATISTICS
    const totalBookings = bookings.length;

    const activeBookings = bookings.filter(
      (booking) => booking.bookingStatus === "active",
    ).length;

    const cancelledBookings = bookings.filter(
      (booking) => booking.bookingStatus === "cancelled",
    ).length;

    // TICKETS
    const ticketsSold = bookings.reduce(
      (total, booking) => total + booking.quantity,
      0,
    );

    const totalCapacity = events.reduce(
      (total, event) => total + Number(event.capacity),
      0,
    );

    const ticketsRemaining = totalCapacity - ticketsSold;

    // REVENUE
    const totalRevenue = bookings
      .filter((booking) => booking.paymentStatus === "paid")
      .reduce((total, booking) => total + booking.totalAmount, 0);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalEvents,
        publishedEvents,
        draftEvents,
        cancelledEvents,
        rejectedEvents,
        approvedEvents,
        pendingApproval,

        totalBookings,
        activeBookings,
        cancelledBookings,

        ticketsSold,
        ticketsRemaining,

        totalRevenue,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ADMIN DASHBOARD
const adminDashboard = async (req, res) => {
  try {
    const users = await User.find();

    const events = await Event.find();

    const bookings = await Booking.find();

    // USER STATISTICS
    const totalUsers = users.length;

    const totalAdmins = users.filter((user) => user.role === "admin").length;

    const totalOrganizers = users.filter(
      (user) => user.role === "organizer",
    ).length;

    const totalAttendees = users.filter(
      (user) => user.role === "attendee",
    ).length;

    // EVENT STATISTICS
    const totalEvents = events.length;

    const publishedEvents = events.filter(
      (event) => event.status === "published",
    ).length;

    const draftEvents = events.filter(
      (event) => event.status === "draft",
    ).length;

const rejectedEvents = events.filter((event) => event.status === "rejected").length;

    const cancelledEvents = events.filter(
      (event) => event.status === "cancelled",
    ).length;

    const approvedEvents = events.filter((event) => event.isApproved).length;

    const pendingApprovals = events.filter((event) => !event.isApproved).length;

    // BOOKINGS
    const totalBookings = bookings.length;

    const activeBookings = bookings.filter(
      (booking) => booking.bookingStatus === "active",
    ).length;

    const cancelledBookings = bookings.filter(
      (booking) => booking.bookingStatus === "cancelled",
    ).length;

    // TICKETS
    const ticketsSold = bookings.reduce(
      (total, booking) => total + booking.quantity,
      0,
    );

    const totalCapacity = events.reduce(
      (total, event) => total + Number(event.capacity),
      0,
    );

    const ticketsRemaining = totalCapacity - ticketsSold;

    // REVENUE
    const totalRevenue = bookings
      .filter((booking) => booking.paymentStatus === "paid")
      .reduce((total, booking) => total + booking.totalAmount, 0);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalAdmins,
        totalOrganizers,
        totalAttendees,

        totalEvents,
        publishedEvents,
        draftEvents,
        cancelledEvents,
        approvedEvents,
        pendingApprovals,

        totalBookings,
        activeBookings,
        cancelledBookings,

        ticketsSold,
        ticketsRemaining,

        totalRevenue,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ATTENDEE DASHBOARD
const attendeeDashboard = async (req, res) => {
  try {
    const bookings = await Booking.find({
      attendee: req.user._id,
    }).populate("event", "eventDate");

    const totalBookings = bookings.length;

    const activeBookings = bookings.filter(
      (booking) => booking.bookingStatus === "active",
    ).length;

    const cancelledBookings = bookings.filter(
      (booking) => booking.bookingStatus === "cancelled",
    ).length;

    const totalSpent = bookings
      .filter((booking) => booking.paymentStatus === "paid")
      .reduce((total, booking) => total + booking.totalAmount, 0);

    const today = new Date();

    const upcomingEvents = bookings.filter(
      (booking) =>
        booking.event &&
        new Date(booking.event.eventDate) > today &&
        booking.bookingStatus === "active",
    ).length;

    const pastEvents = bookings.filter(
      (booking) => booking.event && new Date(booking.event.eventDate) < today,
    ).length;

    return res.status(200).json({
      success: true,
      dashboard: {
        totalBookings,
        activeBookings,
        cancelledBookings,
        totalSpent,
        upcomingEvents,
        pastEvents,
      },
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
  organizerDashboard,
  adminDashboard,
  attendeeDashboard,
};
