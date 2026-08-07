const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    // Person attending the event
    attendee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Event the ticket belongs to
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    // Booking that generated this ticket
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },

    // Unique ticket number
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
    },

    // Ticket status
    status: {
      type: String,
      enum: ["valid", "used", "cancelled"],
      default: "valid",
    },

    // Check-in status
    checkedIn: {
      type: Boolean,
      default: false,
    },

    // Time attendee entered the venue
    checkedInAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Ticket", ticketSchema);
