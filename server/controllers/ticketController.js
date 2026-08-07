const Ticket = require("../models/Ticket");
const mongoose = require("mongoose");
const QRCode = require("qrcode");
const PDFDocument = require("pdfkit");

// GET SINGLE TICKET
const getSingleTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID.",
      });
    }

    const ticket = await Ticket.findById(id)
      .populate("attendee", "firstName lastName email")
      .populate("event", "title venue location eventDate eventTime")
      .populate("booking", "ticketTier quantity totalAmount");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    // Ensure ticket belongs to logged-in attendee
    if (ticket.attendee._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    // Generate QR Code
    const qrData = JSON.stringify({
      ticketNumber: ticket.ticketNumber,
    });

    const qrCode = await QRCode.toDataURL(qrData);

    return res.status(200).json({
      success: true,
      ticket,
      qrCode,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// GET MY TICKETS
const getMyTickets = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Number(limit) || 10);
    const skip = (currentPage - 1) * perPage;

    // Base query
    const query = {
      attendee: req.user._id,
    };

    // Optional search by ticket reference
    if (search) {
      query.ticketReference = {
        $regex: search,
        $options: "i",
      };
    }

    // Total tickets
    const totalTickets = await Ticket.countDocuments(query);

    // Paginated tickets
    const tickets = await Ticket.find(query)
      .populate("event")
      .populate("booking")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(perPage);

    return res.status(200).json({
      success: true,
      currentPage,
      totalPages: Math.ceil(totalTickets / perPage),
      totalTickets,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// DOWNLOAD TICKET PDF
const downloadTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID.",
      });
    }

    const ticket = await Ticket.findById(id)
      .populate("attendee", "firstName lastName email")
      .populate("event", "title venue location eventDate eventTime")
      .populate("booking", "ticketTier quantity totalAmount");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    // Ensure the ticket belongs to the logged-in attendee
    if (ticket.attendee._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    // Generate QR Code
    const qrData = JSON.stringify({
      ticketId: ticket._id,
      ticketNumber: ticket.ticketNumber,
      bookingId: ticket.booking._id,
      attendeeId: ticket.attendee._id,
      eventId: ticket.event._id,
    });

    const qrCode = await QRCode.toDataURL(qrData);

    const qrImage = Buffer.from(
      qrCode.replace(/^data:image\/png;base64,/, ""),
      "base64",
    );

    // Create PDF
    const doc = new PDFDocument({
      margin: 50,
      size: "A4",
    });

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${ticket.ticketNumber}.pdf`,
    );

    doc.pipe(res);

    // Border
    doc.lineWidth(2);
    doc.roundedRect(30, 30, 540, 730, 10).stroke("#1E40AF");

    // Header
    doc.rect(30, 30, 540, 70).fill("#1E40AF");

    doc.fillColor("white").fontSize(24).text("TicketNG", 0, 50, {
      align: "center",
    });

    doc.fontSize(13).text("EVENT ADMISSION TICKET", {
      align: "center",
    });

    // Event title
    doc.fillColor("#1E40AF").fontSize(20).text(ticket.event.title, 0, 120, {
      align: "center",
    });

    doc.fillColor("black");

    // Divider
    doc.moveTo(50, 165).lineTo(550, 165).stroke("#D1D5DB");

    // Left
    doc.fontSize(13);

    doc.text(
      `Attendee\n${ticket.attendee.firstName} ${ticket.attendee.lastName}`,
      50,
      190,
    );

    doc.text(`Email\n${ticket.attendee.email}`, 50, 255);

    doc.text(`Ticket Number\n${ticket.ticketNumber}`, 50, 330);

    doc.text(`Ticket Type\n${ticket.booking.ticketTier}`, 50, 405);

    // Right
    doc.text(`Venue\n${ticket.event.venue}`, 320, 190);

    doc.text(`Location\n${ticket.event.location}`, 320, 255);

    doc.text(
      `Date\n${new Date(ticket.event.eventDate).toDateString()}`,
      320,
      330,
    );

    doc.text(`Time\n${ticket.event.eventTime}`, 320, 405);

    // QR Box
    doc.roundedRect(180, 490, 220, 220, 10).stroke("#1E40AF");

    doc.fontSize(14).fillColor("#1E40AF").text("ENTRY QR CODE", 0, 505, {
      align: "center",
    });

    doc.image(qrImage, 225, 535, {
      width: 130,
    });

    doc
      .fontSize(10)
      .fillColor("gray")
      .text("Present this QR Code at the event entrance.", 0, 675, {
        align: "center",
      });

    doc.moveTo(50, 725).lineTo(550, 725).stroke("#D1D5DB");

    doc
      .fontSize(9)
      .fillColor("gray")
      .text(
        "Powered by TicketNG | This ticket is valid for one attendee only.",
        0,
        740,
        {
          align: "center",
        },
      );

    doc.end();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getSingleTicket,
  getMyTickets,
  downloadTicket,
};
