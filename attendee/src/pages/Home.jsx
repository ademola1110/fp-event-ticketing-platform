import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaMosque } from "react-icons/fa";

import {
  Music4,
  MicVocal,
  BookOpen,
  Trophy,
  Wrench,
  Ticket,
  CreditCard,
  QrCode,
  CalendarDays,
  Users,
  ShieldCheck,
} from "lucide-react";

import api from "../services/api";
import EventCard from "../components/EventCard";
import Loader from "../components/Loader";

const categories = [
  {
    name: "Concerts",
    icon: Music4,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Conferences",
    icon: MicVocal,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Seminars",
    icon: BookOpen,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Sports",
    icon: Trophy,
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Religious",
    icon: FaMosque,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Workshops",
    icon: Wrench,
    color: "bg-yellow-100 text-yellow-700",
  },
];

const features = [
  {
    icon: Ticket,
    title: "Easy Ticket Booking",
    description: "Book event tickets in just a few clicks without any hassle.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Fast and secure online payments powered by Paystack.",
  },
  {
    icon: QrCode,
    title: "QR Code Tickets",
    description:
      "Every ticket comes with a unique QR Code for quick verification.",
  },
  {
    icon: CalendarDays,
    title: "Event Management",
    description:
      "Organizers can create, edit, publish, and manage events easily.",
  },
  {
    icon: Users,
    title: "Organizer Dashboard",
    description: "Track bookings, monitor ticket sales, and manage attendees.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description:
      "JWT authentication protects user accounts and ensures secure access.",
  },
];

const steps = [
  {
    number: "1",
    title: "Browse Events",
    description: "Discover events that match your interests.",
  },
  {
    number: "2",
    title: "Book Tickets",
    description: "Select your tickets and complete secure checkout.",
  },
  {
    number: "3",
    title: "Get Verified",
    description: "Receive your QR code ticket and enjoy the event.",
  },
];

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch events from backend
  const getEvents = async () => {
    try {
      setLoading(true);

      const response = await api.get("/events");

      // Your backend returns the events inside response.data.events
      setEvents(response.data.events || []);
    } catch (error) {
      console.error("Error fetching events:", error);

      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getEvents();
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="relative min-h-[90vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative max-w-7xl mx-auto px-6 w-full z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Discover Amazing Events Around You
            </h1>

            <p className="mt-6 text-lg text-gray-200">
              Book tickets for concerts, conferences, seminars, workshops, sports,
              religious gatherings and much more - all in one place.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <Link
                to="/events"
                className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
              >
                Browse Events
              </Link>

              <Link
                to="/register"
                className="border border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-700 transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800">
            How It Works
          </h2>

          <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
            Getting your tickets is simple and fast. Follow these three steps to
            start enjoying events.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {steps.map((step) => (
              <div
                key={step.number}
                className="text-center bg-gray-50 rounded-xl shadow-md p-8"
              >
                <div className="w-16 h-16 bg-blue-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold mt-6 text-gray-800">
                  {step.title}
                </h3>

                <p className="text-gray-600 mt-3">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800">
            Events Categories
          </h2>

          <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
            Find events across a wide range of categories and interests.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-14">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.name}
                  className={`${category.color} rounded-xl p-6 text-center hover:shadow-lg transition duration-300 cursor-pointer`}
                >
                  <Icon size={48} strokeWidth={2} className="mx-auto" />

                  <h3 className="text-lg font-bold mt-4">{category.name}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-800">
              Upcoming Events
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Discover upcoming events and book your tickets today.
            </p>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex justify-center mt-12">
              <Loader />
            </div>
          ) : events.length === 0 ? (
            /* No Events */
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-700">
                No events available.
              </h3>

              <p className="text-gray-500 mt-2">Please check back later.</p>
            </div>
          ) : (
            /* Events */
            <>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-14">
                {events.slice(0, 3).map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>

              {/* View All Events */}
              {events.length > 3 && (
                <div className="text-center mt-10">
                  <Link
                    to="/events"
                    className="inline-block bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                  >
                    View All Events
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800">
            Why Choose TicketNG?
          </h2>

          <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
            Our platform provides everything you need for a seamless event
            experience.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition duration-300"
                >
                  <Icon size={48} strokeWidth={2} className="text-blue-700" />

                  <h3 className="text-xl font-bold mt-4 text-gray-800">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 mt-3 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">
            Ready to Attend Your Next Event?
          </h2>

          <p className="mt-6 text-lg text-gray-200">
            Discover amazing events, book your tickets instantly, and enjoy a
            seamless event experience with TicketNG.
          </p>

          <div className="mt-10 flex gap-4 justify-center flex-wrap">
            <Link
              to="/events"
              className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition"
            >
              Browse Events
            </Link>

            <Link
              to="/register"
              className="border border-white font-semibold px-8 py-4 rounded-lg hover:bg-white hover:text-blue-700 transition"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
