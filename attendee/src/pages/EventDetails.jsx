import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import BookingModal from "../components/BookingModal";

const EventDetails = () => {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);

  const getEvent = async () => {
    try {
      const response = await api.get(`/events/${id}`);

      setEvent(response.data.event);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    getEvent();
  }, [id]);

  if (loading) return <Loader />;

  if (!event) {
    return <h1 className="text-center mt-20">Event not found.</h1>;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Cover Image */}
      <img
        src={event.coverImage}
        alt={event.title}
        className="w-full h-[450px] object-cover rounded-xl"
      />

      {/* Title */}
      <h1 className="text-4xl font-bold mt-8">{event.title}</h1>

      {/* Category */}
      <span className="inline-block mt-4 bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
        {event.category}
      </span>

      {/* Event Details */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div>
          <p>
            <strong>Date:</strong> {new Date(event.eventDate).toDateString()}
          </p>

          <p className="mt-3">
            <strong>Time:</strong> {event.eventTime}
          </p>

          <p className="mt-3">
            <strong>Venue:</strong> {event.venue}
          </p>

          <p className="mt-3">
            <strong>Location:</strong> {event.location}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold">Description</h2>

        <p className="mt-4 leading-8 text-gray-700">{event.description}</p>
      </div>

      {/* Ticket Tiers */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold">Ticket Prices</h2>

        {event.ticketTiers.length === 0 ? (
          <p className="text-gray-500 mt-6">No ticket tiers available.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {event.ticketTiers.map((tier) => {
              const remainingTickets = tier.quantity - tier.sold;

              return (
                <div
                  key={tier._id}
                  className="flex justify-between items-center border rounded-lg p-5"
                >
                  <div>
                    <h3 className="font-semibold">{tier.name}</h3>

                    <p>₦{tier.price.toLocaleString()}</p>

                    <p className="text-sm text-gray-500">
                      Remaining: {remainingTickets}
                    </p>
                  </div>

                  <button
                    disabled={remainingTickets === 0}
                    onClick={() => {
                      setSelectedTier(tier);
                      setShowModal(true);
                    }}
                    className={`px-6 py-3 rounded-lg text-white ${
                      remainingTickets === 0
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-700 hover:bg-blue-800"
                    }`}
                  >
                    {remainingTickets === 0 ? "Sold Out" : "Book Ticket"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showModal && (
        <BookingModal
          event={event}
          selectedTier={selectedTier}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default EventDetails;
