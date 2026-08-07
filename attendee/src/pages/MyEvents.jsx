import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

import Loader from "../components/Loader";
import api from "../services/api";
import { useNotification } from "../context/NotificationContext";
import PublishConfirmModal from "../components/PublishConfirmModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

const MyEvents = () => {
  const { showNotification } = useNotification();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalEvents, setTotalEvents] = useState(0);

  const limit = 10;

  const [deletingId, setDeletingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [showPublishModal, setShowPublishModal] = useState(false);

  const getMyEvents = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get("/events/my-events", {
        params: {
          page: currentPage,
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
        error.response?.data?.message || "Failed to fetch events.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [currentPage, search, showNotification]);

  useEffect(() => {
    getMyEvents();
  }, [getMyEvents]);

  // Debounce search
  useEffect(() => {
    const timerId = setTimeout(() => {
      setSearch(searchInput);
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchInput]);

  // Go back to page 1 whenever searching
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handlePublish = async () => {
    try {
      const response = await api.put(`/events/${selectedEventId}`, {
        status: "published",
      });

      showNotification(
        response.data.message || "Event published successfully.",
      );

      setEvents((prev) =>
        prev.map((event) =>
          event._id === selectedEventId
            ? { ...event, status: "published" }
            : event,
        ),
      );

      setShowPublishModal(false);
      setSelectedEventId(null);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Failed to publish event.",
        "error",
      );
    }
  };

  const handleDelete = async () => {
    try {
      setDeletingId(selectedEventId);

      const response = await api.delete(`/events/${selectedEventId}`);

      showNotification(response.data.message);

      setEvents((prev) =>
        prev.filter((event) => event._id !== selectedEventId),
      );

      setTotalEvents((prev) => prev - 1);

      setShowDeleteModal(false);
      setSelectedEventId(null);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Failed to delete event.",
        "error",
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading && events.length === 0) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Events</h1>

          <p className="text-gray-500 mt-1">Total Events: {totalEvents}</p>
        </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search events..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full lg:w-96 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </form>

        
          <Link
            to="/create-event"
            className="bg-blue-700 hover:bg-blue-800 text-white py-3 px-5 rounded-lg"
          >
            + Create Event
          </Link>
        
      </div>

      {events.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-2xl font-semibold">No events found.</h2>

          <p className="text-gray-500 mt-3">
            Create your first event to get started.
          </p>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-xl shadow overflow-hidden"
              >
                <Link to={`/my-events/${event._id}`}>
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-56 object-cover"
                  />
                </Link>

                <div className="p-5">
                  <h2 className="text-xl font-bold">{event.title}</h2>

                  <p className="text-gray-500 mt-2">
                    {new Date(event.eventDate).toDateString()}
                  </p>

                  <p className="text-gray-500">{event.location}</p>

                  <div className="mt-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm text-white ${
                        event.status === "published"
                          ? "bg-green-600"
                          : "bg-yellow-500"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <div className="flex gap-3 mt-6">
                    {event.status === "draft" ? (
                      <button
                        onClick={() => {
                          setSelectedEventId(event._id);
                          setShowPublishModal(true);
                        }}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
                      >
                        Publish
                      </button>
                    ) : (
                      <button
                        disabled
                        className="flex-1 bg-gray-400 text-white py-2 rounded-lg cursor-not-allowed"
                      >
                        Published
                      </button>
                    )}

                    <Link
                      to={`/edit-event/${event._id}`}
                      className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg text-center"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => {
                        setSelectedEventId(event._id);
                        setShowDeleteModal(true);
                      }}
                      disabled={deletingId === event._id}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg disabled:bg-gray-400"
                    >
                      {deletingId === event._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-4">
            {/* Previous */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-5 py-2 rounded-lg text-white ${
                currentPage === 1
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex flex-wrap justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-10 h-10 rounded-lg font-medium transition ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {/* Next */}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages || totalPages === 0}
              className={`px-5 py-2 rounded-lg text-white ${
                currentPage === totalPages || totalPages === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Publish Modal */}
      <PublishConfirmModal
        isOpen={showPublishModal}
        loading={false}
        onClose={() => {
          setShowPublishModal(false);
          setSelectedEventId(null);
        }}
        onConfirm={handlePublish}
      />

      {/* Delete Modal */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        loading={deletingId !== null}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedEventId(null);
        }}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default MyEvents;