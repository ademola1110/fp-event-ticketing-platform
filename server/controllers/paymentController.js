const Booking = require("../models/Booking");
const mongoose = require("mongoose");
const Event = require("../models/Event");
const {
  initializeTransaction,
  verifyTransaction,
} = require("../services/paystackService");
const Ticket = require("../models/Ticket");
const crypto = require("crypto");
const QRCode = require("qrcode");

const initializePayment = async (req, res) => {
  try {
    const { bookingId } = req.body;

    if (!bookingId) {
      return res.status(400).json({
        success: false,
        message: "Booking ID is required.",
      });
    }

    // validate ID
    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    // Find booking by ID
    const booking = await Booking.findById(bookingId)
      .populate("event")
      .populate("attendee", "firstName lastName email");

    // If booking exist
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // verify that the populated event still exists.
    if (!booking.event) {
      return res.status(404).json({
        success: false,
        message: "The event for this booking no longer exists.",
      });
    }

    // Booking belongs to the logged-in attendee.
    if (booking.attendee._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    // Booking has already been paid.
    if (booking.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "This booking has already been paid.",
      });
    }

    // If booking is in payment conflict
    if (booking.paymentStatus === "payment_conflict") {
      return res.status(400).json({
        success: false,
        message:
          "This payment has already been processed and is awaiting a refund.",
      });
    }

    // Find the ticket tier
    const selectedTier = booking.event.ticketTiers.find(
      (tier) => tier.name.toLowerCase() === booking.ticketTier.toLowerCase(),
    );

    if (!selectedTier) {
      return res.status(404).json({
        success: false,
        message: "Ticket tier not found.",
      });
    }

    // calculate available tickets
    const availableTickets = selectedTier.quantity - selectedTier.sold;

    // This prevents payment for cancelled bookings
    if (booking.bookingStatus !== "active") {
      return res.status(400).json({
        success: false,
        message: "This booking is no longer active.",
      });
    }

    // Check ticket availability
    if (booking.quantity > availableTickets) {
      return res.status(400).json({
        success: false,
        message: "Sorry, all tickets for this tier have been booked.",
      });
    }
    console.log(process.env.PAYSTACK_CALLBACK_URL);

    // Call Paystack
    const payment = await initializeTransaction({
      email: booking.attendee.email,
      amount: booking.totalAmount * 100,
      reference: booking.bookingReference,
      callback_url: process.env.PAYSTACK_CALLBACK_URL,
      metadata: {
        bookingId: booking._id,
        attendeeId: booking.attendee._id,
        eventId: booking.event._id,
      },
    });
    console.log(payment.data);

    return res.status(200).json({
      success: true,
      message: "Payment initialized successfully.",
      authorizationUrl: payment.data.authorization_url,
      accessCode: payment.data.access_code,
      reference: payment.data.reference,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      message:
        error.response?.data?.message || "Payment initialization failed.",
    });
  }
};

// verifyPayment
const verifyPayment = async (req, res) => {
  try {
    const { reference } = req.params;

    if (!reference) {
      return res.status(400).json({
        success: false,
        message: "Payment reference is required.",
      });
    }

    const booking = await Booking.findOne({
      bookingReference: reference,
    })
      .populate("event")
      .populate("attendee");

    // check if booking exist
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // check the logged-in attendee
    if (booking.attendee._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    // payment paid
    if (booking.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "Payment has already been verified.",
      });
    }

    // payment conflict
    if (booking.paymentStatus === "payment_conflict") {
      return res.status(400).json({
        success: false,
        message:
          "This payment has already been processed and is awaiting a refund.",
      });
    }

    // paystack verifies payment
    const payment = await verifyTransaction(reference);

    if (!payment.status) {
      return res.status(400).json({
        success: false,
        message: "Unable to verify payment.",
      });
    }

    // payment success
    if (payment.data.status !== "success") {
      return res.status(400).json({
        success: false,
        message: "Payment was not successful.",
      });
    }

    // If payment reference does not match booking reference
    if (payment.data.reference !== booking.bookingReference) {
      return res.status(400).json({
        success: false,
        message: "Payment reference does not match.",
      });
    }

    // If amount paid does not matches the booking amount
    if (payment.data.amount !== booking.totalAmount * 100) {
      return res.status(400).json({
        success: false,
        message: "Payment amount does not match the booking amount.",
      });
    }

    // find event by ID
    const event = await Event.findById(booking.event._id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event no longer exists.",
      });
    }

    // Find the latest ticket tier
    const tier = event.ticketTiers.find(
      (t) => t.name.toLowerCase() === booking.ticketTier.toLowerCase(),
    );

    if (!tier) {
      return res.status(404).json({
        success: false,
        message: "Ticket tier not found.",
      });
    }

    // Calculate the latest availability
    const availableTickets = tier.quantity - tier.sold;

    // Check availability again
    if (booking.quantity > availableTickets) {
      booking.paymentStatus = "payment_conflict";

      await booking.save();

      return res.status(409).json({
        success: false,
        message:
          "Payment was received, but the tickets sold out before your payment could be confirmed. Our team will process your refund.",
      });
    }

    tier.sold += booking.quantity;

    booking.paymentStatus = "paid";

    await event.save();
    await booking.save();

    // Array to hold all tickets
    const tickets = [];

    // Generate one ticket for each quantity purchased
    for (let i = 0; i < booking.quantity; i++) {
      // node package that generate random numbers
      const ticketNumber = `TKT-${crypto.randomUUID()}`;

      tickets.push({
        attendee: booking.attendee._id,
        event: event._id,
        booking: booking._id,
        ticketNumber,
        status: "valid",
      });
    }

    // Save all tickets at once
    await Ticket.insertMany(tickets);

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      booking,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      message: error.response?.data?.message || "Payment verification failed.",
    });
  }
};

module.exports = {
  initializePayment,
  verifyPayment,
};
