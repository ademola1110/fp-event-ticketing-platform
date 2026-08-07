import { useEffect, useState } from "react";
import api from "../services/api";
import EventCard from "../components/EventCard";
import Loader from "../components/Loader";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const getEvents = async () => {
    try {
      setLoading(true);

      const response = await api.get("/events");

      console.log("API RESPONSE:", response.data);
      console.log("EVENTS:", response.data?.events);

      // Make sure events is always an array
      setEvents(response.data?.events || []);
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

  // Loading state
  if (loading) {
    return <Loader />;
  }

  // No events
  if (events.length === 0) {
    return (
      <div className="max-w-7xl mx-auto py-10 px-6">
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-gray-700">
            No events available.
          </h2>

          <p className="text-gray-500 mt-2">
            Please check back later.
          </p>
        </div>
      </div>
    );
  }

  // Events
  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Upcoming Events
        </h1>

        <p className="text-gray-500 mt-2">
          Discover amazing events and book your tickets today.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard
            key={event._id}
            event={event}
          />
        ))}
      </div>
    </div>
  );
};

export default Events;
