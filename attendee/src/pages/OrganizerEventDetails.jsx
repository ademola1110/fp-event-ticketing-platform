import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const OrganizerEventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const getEvent = async () => {
    try {
      const response = await api.get(`/events/my-events/${id}`);

      setEvent(response.data.event);
    } catch (error) {
      console.log(error);

      showNotification(
        error.response?.data?.message || "Failed to fetch event",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getEvent();
    }
  }, [id]);

  if (loading) return <Loader />;

  if (!event) {
    return <h1 className="text-center mt-20 text-xl">Event not found.</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Cover Image */}
        {event.coverImage && (
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-[400px] object-cover"
          />
        )}

        <div className="p-8">
          {/* Title */}
          <h1 className="text-4xl font-bold">{event.title}</h1>

          {/* Status */}
          <div className="mt-4">
            <span
              className={`px-4 py-2 rounded-full text-white ${
                event.status === "published"
                  ? "bg-green-600"
                  : event.status === "rejected"
                    ? "bg-red-600"
                    : "bg-yellow-600"
              }`}
            >
              {event.status}
            </span>
          </div>

          {/* Event Information */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div>
              <p>
                <strong>Category:</strong> {event.category}
              </p>

              <p className="mt-3">
                <strong>Date:</strong>{" "}
                {new Date(event.eventDate).toDateString()}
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

            <div>
              <p>
                <strong>Capacity:</strong> {event.capacity}
              </p>

              <p className="mt-3">
                <strong>Total Ticket Tiers:</strong>{" "}
                {event.ticketTiers?.length || 0}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">Description</h2>

            <p className="mt-4 text-gray-700 leading-8">{event.description}</p>
          </div>

          {/* Ticket Tiers */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">Ticket Tiers</h2>

            <div className="mt-5 space-y-4">
              {event.ticketTiers?.map((tier) => (
                <div
                  key={tier._id}
                  className="border rounded-lg p-5 flex justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{tier.name}</h3>

                    <p>Price: ₦{Number(tier.price).toLocaleString()}</p>

                    <p>Quantity: {tier.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-10">
            <button
              onClick={() => navigate(`/edit-event/${event._id}`)}
              className="bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Edit Event
            </button>

            <button
              onClick={() => navigate("/my-events")}
              className="bg-gray-500 text-white px-6 py-3 rounded-lg"
            >
              Back to My Events
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerEventDetails;
