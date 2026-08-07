require("dotenv").config();
const mongoose = require("mongoose");
const Event = require("../models/Event");
const User = require("../models/User");

const sampleEvents = [
  {
    title: "Afrobeats Music Festival",
    description:
      "Join us for a weekend of incredible Afrobeats music featuring top artists from across Africa. Experience the rhythm, the energy, and the culture.",
    category: "Music",
    venue: "Eko Atlantic Convention Centre",
    location: "Lagos, Nigeria",
    eventDate: new Date("2025-08-15T00:00:00.000Z"),
    eventTime: "12:00",
    capacity: 5000,
    ticketTiers: [
      { name: "General Admission", price: 50000, quantity: 2000, sold: 0 },
      { name: "VIP", price: 150000, quantity: 500, sold: 0 },
      { name: "VVIP", price: 300000, quantity: 100, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Event Masters Ltd",
    status: "published",
    isApproved: true,
  },
  {
    title: "Tech Innovation Summit 2025",
    description:
      "The largest tech conference in West Africa, bringing together innovators, entrepreneurs, and tech leaders to discuss the future of technology.",
    category: "Technology",
    venue: "Landmark Centre",
    location: "Lagos, Nigeria",
    eventDate: new Date("2025-09-20T00:00:00.000Z"),
    eventTime: "09:00",
    capacity: 3000,
    ticketTiers: [
      { name: "Standard", price: 75000, quantity: 1500, sold: 0 },
      { name: "Premium", price: 150000, quantity: 800, sold: 0 },
      { name: "Student", price: 30000, quantity: 500, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "TechConnect Africa",
    status: "published",
    isApproved: true,
  },
  {
    title: "Business Leadership Conference",
    description:
      "A transformative conference for business leaders, entrepreneurs, and executives focused on strategic growth and innovation.",
    category: "Business",
    venue: "Eko Hotels & Suites",
    location: "Victoria Island, Lagos",
    eventDate: new Date("2025-10-10T00:00:00.000Z"),
    eventTime: "08:30",
    capacity: 1500,
    ticketTiers: [
      { name: "Early Bird", price: 40000, quantity: 500, sold: 0 },
      { name: "Regular", price: 80000, quantity: 800, sold: 0 },
      { name: "Executive", price: 200000, quantity: 200, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Leadership Institute",
    status: "published",
    isApproved: true,
  },
  {
    title: "Nigerian Music Awards",
    description:
      "Celebrating the best of Nigerian music with performances from top artists across all genres.",
    category: "Music",
    venue: "Teslim Balogun Stadium",
    location: "Lagos, Nigeria",
    eventDate: new Date("2025-11-05T00:00:00.000Z"),
    eventTime: "18:00",
    capacity: 10000,
    ticketTiers: [
      { name: "Regular", price: 30000, quantity: 5000, sold: 0 },
      { name: "Premium", price: 100000, quantity: 2000, sold: 0 },
      { name: "VIP", price: 250000, quantity: 500, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Music Awards Nigeria",
    status: "published",
    isApproved: true,
  },
  {
    title: "Startup Pitch Competition",
    description:
      "Watch promising startups pitch their ideas to a panel of investors and industry experts for a chance to win funding.",
    category: "Business",
    venue: "Co-Creation Hub",
    location: "Yaba, Lagos",
    eventDate: new Date("2025-09-05T00:00:00.000Z"),
    eventTime: "14:00",
    capacity: 500,
    ticketTiers: [
      { name: "Attendee", price: 20000, quantity: 300, sold: 0 },
      { name: "VIP", price: 50000, quantity: 100, sold: 0 },
      { name: "Investor", price: 0, quantity: 100, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Startup Lagos",
    status: "published",
    isApproved: true,
  },
  {
    title: "Comedy Night with Top Comedians",
    description:
      "An evening of laughter featuring Nigeria's top comedians and surprise guests.",
    category: "Comedy",
    venue: "Musical Society of the University of Lagos",
    location: "Akoka, Lagos",
    eventDate: new Date("2025-08-25T00:00:00.000Z"),
    eventTime: "19:00",
    capacity: 800,
    ticketTiers: [
      { name: "Regular", price: 15000, quantity: 400, sold: 0 },
      { name: "VIP", price: 50000, quantity: 200, sold: 0 },
      { name: "VVIP", price: 100000, quantity: 50, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Laugh Republic",
    status: "published",
    isApproved: true,
  },
  {
    title: "Charity Gala Night",
    description:
      "An elegant evening of dining and entertainment to raise funds for educational initiatives across Nigeria.",
    category: "Others",
    venue: "The Wheatbaker Hotel",
    location: "Ikoyi, Lagos",
    eventDate: new Date("2025-12-15T00:00:00.000Z"),
    eventTime: "18:00",
    capacity: 300,
    ticketTiers: [
      { name: "Standard", price: 100000, quantity: 200, sold: 0 },
      { name: "Premium", price: 250000, quantity: 100, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Hope Foundation",
    status: "published",
    isApproved: true,
  },
  {
    title: "Tech Workshop: React & Node.js",
    description:
      "A hands-on workshop covering modern web development with React and Node.js. Perfect for intermediate developers.",
    category: "Education",
    venue: "Andela Training Room",
    location: "Victoria Island, Lagos",
    eventDate: new Date("2025-09-12T00:00:00.000Z"),
    eventTime: "10:00",
    capacity: 100,
    ticketTiers: [
      { name: "Early Bird", price: 25000, quantity: 40, sold: 0 },
      { name: "Regular", price: 40000, quantity: 50, sold: 0 },
      { name: "Late Registration", price: 50000, quantity: 10, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "DevAcademy",
    status: "published",
    isApproved: true,
  },
  {
    title: "Lagos Marathon",
    description:
      "Join thousands of runners for the annual Lagos Marathon. Categories include 5K, 10K, half marathon, and full marathon.",
    category: "Sports",
    venue: "Lagos Island",
    location: "Lagos, Nigeria",
    eventDate: new Date("2025-11-20T00:00:00.000Z"),
    eventTime: "06:00",
    capacity: 15000,
    ticketTiers: [
      { name: "5K Run", price: 15000, quantity: 5000, sold: 0 },
      { name: "10K Run", price: 25000, quantity: 3000, sold: 0 },
      { name: "Half Marathon", price: 40000, quantity: 2000, sold: 0 },
      { name: "Full Marathon", price: 60000, quantity: 1000, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Lagos State Government",
    status: "published",
    isApproved: true,
  },
  {
    title: "Faith & Fellowship Conference",
    description:
      "A spiritual gathering for believers to worship, fellowship, and be inspired by dynamic speakers.",
    category: "Religious",
    venue: "Redemption Camp",
    location: "Ogun State, Nigeria",
    eventDate: new Date("2025-10-25T00:00:00.000Z"),
    eventTime: "17:00",
    capacity: 8000,
    ticketTiers: [
      { name: "General", price: 10000, quantity: 5000, sold: 0 },
      { name: "Reserved", price: 30000, quantity: 2000, sold: 0 },
      { name: "VIP", price: 100000, quantity: 500, sold: 0 },
    ],
    coverImage: "",
    galleryImages: [],
    organizerName: "Faith Ministries",
    status: "published",
    isApproved: true,
  },
];

async function seedEvents() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected");

    const organizer = await User.findOne({ role: "organizer" });

    const eventsToInsert = sampleEvents.map((event) => ({
      ...event,
      organizer: organizer ? organizer._id : new mongoose.Types.ObjectId(),
    }));

    const createdEvents = await Event.insertMany(eventsToInsert);

    console.log(`✅ Created ${createdEvents.length} sample events`);
    console.log("Events created:");
    createdEvents.forEach((event) => {
      console.log(`  - ${event.title} (${event.category})`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
}

seedEvents();