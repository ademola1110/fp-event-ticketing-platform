import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            About TicketNG
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-3xl mx-auto">
            TicketNG is a modern event ticketing platform that helps organizers
            create and manage events while allowing attendees to discover, book,
            and securely purchase event tickets online.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=900"
              alt="Event"
              className="rounded-xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800">Who We Are</h2>

            <p className="mt-5 text-gray-600 leading-8">
              TicketNG was created to simplify event ticketing for everyone.
              Whether you're organizing a conference, concert, seminar,
              religious gathering, workshop, comedy show, or sports event,
              TicketNG provides a secure and reliable platform for managing
              registrations and ticket sales.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Our platform combines easy event management, secure online
              payments, automatic ticket generation, and QR Code verification
              into one seamless experience.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Why Choose TicketNG?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="text-5xl">🎫</div>

              <h3 className="text-xl font-bold mt-4">Easy Ticket Booking</h3>

              <p className="text-gray-600 mt-4">
                Book event tickets in just a few clicks without any hassle.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="text-5xl">💳</div>

              <h3 className="text-xl font-bold mt-4">Secure Payments</h3>

              <p className="text-gray-600 mt-4">
                Fast and secure online payments powered by Paystack.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="text-5xl">📱</div>

              <h3 className="text-xl font-bold mt-4">QR Code Tickets</h3>

              <p className="text-gray-600 mt-4">
                Every ticket comes with a unique QR Code for quick verification
                at the event entrance.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="text-5xl">📅</div>

              <h3 className="text-xl font-bold mt-4">Event Management</h3>

              <p className="text-gray-600 mt-4">
                Organizers can create, edit, publish, and manage multiple events
                from one dashboard.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="text-5xl">👥</div>

              <h3 className="text-xl font-bold mt-4">Organizer Dashboard</h3>

              <p className="text-gray-600 mt-4">
                Track bookings, monitor ticket sales, and manage attendees with
                ease.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="text-5xl">🛡️</div>

              <h3 className="text-xl font-bold mt-4">Secure Authentication</h3>

              <p className="text-gray-600 mt-4">
                JWT authentication protects user accounts and ensures secure
                access to the platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">Our Mission</h2>

          <p className="mt-6 text-gray-600 leading-8 text-lg">
            Our mission is to make event management simple, secure, and
            accessible by providing a reliable digital platform that connects
            organizers with attendees while delivering a smooth ticket booking
            experience.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">
            Ready to Attend Your Next Event?
          </h2>

          <p className="mt-6 text-lg">
            Discover amazing events, book your tickets instantly, and enjoy a
            seamless event experience with TicketNG.
          </p>

          <Link
            to="/events"
            className="inline-block mt-10 bg-white text-blue-700 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition"
          >
            Browse Events
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
