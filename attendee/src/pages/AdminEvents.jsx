import { useEffect, useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";

import Loader from "../components/Loader";
import api from "../services/api";
import { useNotification } from "../context/NotificationContext";

const AdminEvents = () => {
  const { showNotification } = useNotification();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const [page, setPage] = useState(1);
  const limit = 10;

  const [totalPages, setTotalPages] = useState(1);
  const [totalEvents, setTotalEvents] = useState(0);

  const getEvents = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get("/events/admin/all", {
        params: {
          page,
          limit,
          search,
        },
      });

      setEvents(response.data.events);
      setTotalPages(response.data.totalPages);
      setTotalEvents(response.data.totalEvents);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to fetch events.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, showNotification]);

  useEffect(() => {
    getEvents();
  }, [getEvents]);

  // Debounce search - wait 500ms after user stops typing before updating search
  useEffect(() => {
    const timerId = setTimeout(() => {
      setSearch(searchInput);
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchInput]);

  // Reset to page 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  if (loading && events.length === 0) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Manage Events</h1>
          <p className="text-gray-500 mt-1">Total Events: {totalEvents}</p>
        </div>

            <form onSubmit={(e) => e.preventDefault()}>
              <input
                type="search"
                placeholder="Search events..."
                value={searchInput}
                onChange={handleSearchChange}
                className="w-full sm:w-96 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              />
            </form>
      </div>

      {/* Events Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-4 text-left">Cover Image</th>
              <th className="p-4 text-left">Title</th>
              <th className="p-4 text-left">Organizer</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Approval</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {events.length > 0 ? (
              events.map((event) => (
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

                  <td className="p-4 capitalize">{event.status}</td>

                  <td className="p-4">
                    {event.isApproved ? (
                      <span className="text-green-600 font-semibold">
                        Approved
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">
                        Pending
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <Link
                      to={`/admin/events/${event._id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-10 text-gray-500">
                  No events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
          className={`px-5 py-2 rounded-lg text-white ${
            page === 1
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Previous
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => setPage(index + 1)}
              className={`w-10 h-10 rounded-lg ${
                page === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page === totalPages}
          className={`px-5 py-2 rounded-lg text-white ${
            page === totalPages
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminEvents;
