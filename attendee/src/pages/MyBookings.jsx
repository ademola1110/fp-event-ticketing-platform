import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";
import CancelBookingModal from "../components/CancelBookingModal";

const MyBookings = () => {
  const { showNotification } = useNotification();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [processingId, setProcessingId] = useState(null);

  // Cancel Booking Modal
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  // Search
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBookings, setTotalBookings] = useState(0);

  const limit = 10;

  const getBookings = async () => {
    try {
      setLoading(true);

      const response = await api.get("/bookings/my-bookings", {
        params: {
          page: currentPage,
          limit,
        },
      });

      setBookings(response.data.bookings || []);
      setTotalPages(response.data.totalPages || 1);
      setTotalBookings(response.data.totalBookings || 0);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to fetch bookings.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  // Load bookings whenever page changes
  useEffect(() => {
    getBookings();
  }, [currentPage]);

  const cancelBooking = async () => {
    try {
      setProcessingId(selectedBookingId);

      const response = await api.put(`/bookings/cancel/${selectedBookingId}`);

      showNotification(response.data.message);

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking._id === selectedBookingId
            ? {
                ...booking,
                bookingStatus: "cancelled",
              }
            : booking,
        ),
      );

      setShowCancelModal(false);
      setSelectedBookingId(null);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to cancel booking.",
        "error",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const keyword = search.toLowerCase();

    return (
      booking.event?.title?.toLowerCase().includes(keyword) ||
      booking.ticketTier?.toLowerCase().includes(keyword) ||
      booking.paymentStatus?.toLowerCase().includes(keyword) ||
      booking.bookingStatus?.toLowerCase().includes(keyword) ||
      booking.bookingReference?.toLowerCase().includes(keyword)
    );
  });

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Bookings</h1>

          <p className="text-gray-500 mt-1">Total Bookings: {totalBookings}</p>
        </div>

        <input
          type="search"
          placeholder="Search bookings..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-96 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-2xl font-semibold">No Bookings Found</h2>

          <p className="text-gray-500 mt-3">
            You haven't booked any events yet.
          </p>

          <Link
            to="/events"
            className="inline-block mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
          >
            Browse Events
          </Link>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-4 text-left">Event</th>
                  <th className="p-4 text-left">Ticket</th>
                  <th className="p-4 text-left">Quantity</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Payment</th>
                  <th className="p-4 text-left">Booking</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking._id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      {booking.event?.title || "Event Deleted"}
                    </td>

                    <td className="p-4">{booking.ticketTier}</td>

                    <td className="p-4">{booking.quantity}</td>

                    <td className="p-4">
                      ₦{booking.totalAmount.toLocaleString()}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          booking.paymentStatus === "paid"
                            ? "bg-green-600"
                            : booking.paymentStatus === "pending"
                              ? "bg-yellow-500"
                              : "bg-red-600"
                        }`}
                      >
                        {booking.paymentStatus}
                      </span>
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          booking.bookingStatus === "active"
                            ? "bg-blue-600"
                            : "bg-red-600"
                        }`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>

                    <td className="p-4">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <Link
                          to={`/my-bookings/${booking._id}`}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                        >
                          View
                        </Link>

                        {booking.bookingStatus === "active" && (
                          <button
                            onClick={() => {
                              setSelectedBookingId(booking._id);
                              setShowCancelModal(true);
                            }}
                            disabled={processingId === booking._id}
                            className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg"
                          >
                            {processingId === booking._id
                              ? "Cancelling..."
                              : "Cancel"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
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

            <div className="flex flex-wrap justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-10 h-10 rounded-lg font-medium ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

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

      {/* Cancel Booking Modal */}
      <CancelBookingModal
        isOpen={showCancelModal}
        loading={processingId !== null}
        onClose={() => {
          setShowCancelModal(false);
          setSelectedBookingId(null);
        }}
        onConfirm={cancelBooking}
      />
    </div>
  );
};

export default MyBookings;
