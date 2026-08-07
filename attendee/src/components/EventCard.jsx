import { Link } from "react-router-dom";
import { MapPin, CalendarDays } from "lucide-react";

const EventCard = ({ event }) => {
  // Get the lowest ticket price
  const lowestPrice =
    event.ticketTiers && event.ticketTiers.length > 0
      ? Math.min(...event.ticketTiers.map((tier) => tier.price))
      : 0;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Event Image */}
      {event.coverImage ? (
        <img
          src={event.coverImage}
          alt={event.title}
          className="w-full h-56 object-cover"
        />
      ) : (
        <img
          src="https://placehold.co/600x400?text=No+Image"
          alt="No Image Available"
          className="w-full h-56 object-cover"
        />
      )}

      <div className="p-5">
        {/* Category */}
        <span className="inline-block bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full">
          {event.category}
        </span>

        {/* Event Title */}
        <h2 className="text-xl font-bold mt-4">{event.title}</h2>

        {/* Venue */}
        <div className="flex items-center gap-2 mt-2 text-gray-600">
          <MapPin size={18} className="text-blue-700" />
          <span>{event.venue}</span>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 mt-2 text-gray-600">
          <CalendarDays size={18} className="text-blue-700" />
          <span>{new Date(event.eventDate).toDateString()}</span>
        </div>

        {/* Starting Price */}
        <h3 className="text-2xl font-bold text-blue-700 mt-4">
          From ₦{lowestPrice.toLocaleString()}
        </h3>

        {/* View Details */}
        <Link
          to={`/events/${event._id}`}
          className="block mt-5 text-center bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
