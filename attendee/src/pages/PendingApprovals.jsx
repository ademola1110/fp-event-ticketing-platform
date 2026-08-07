import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Loader from "../components/Loader";
import api from "../services/api";
import { useNotification } from "../context/NotificationContext";

const PendingApprovals = () => {
  const { showNotification } = useNotification();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPendingEvents = async () => {
    try {
      const response = await api.get("/events/admin/pending");

      setEvents(response.data.events);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to fetch pending events.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPendingEvents();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Pending Event Approvals</h1>
        
      </div>

      {events.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-2xl font-bold text-gray-700">
            No Pending Events
          </h2>

          <p className="text-gray-500 mt-3">
            Every submitted event has already been reviewed.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="w-full">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="p-4 text-left">Cover</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Organizer</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {events.map((event) => (
                <tr key={event._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <img
                      src={event.coverImage}
                      alt={event.title}
                      className="w-20 h-16 object-cover rounded"
                    />
                  </td>

                  <td className="p-4">{event.title}</td>

                  <td className="p-4">
                    {event.organizer.firstName} {event.organizer.lastName}
                  </td>

                  <td className="p-4">{event.category}</td>

                  <td className="p-4">
                    {new Date(event.eventDate).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    <span className="text-yellow-600 font-semibold">
                      Pending
                    </span>
                  </td>

                  <td className="p-4">
                    <Link
                      to={`/admin/events/${event._id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PendingApprovals;
