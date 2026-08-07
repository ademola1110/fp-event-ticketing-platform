import { useEffect, useState, useCallback, useMemo } from "react";
import Loader from "../components/Loader";
import api from "../services/api";
import { useNotification } from "../context/NotificationContext";

const AdminBookings = () => {
  const { showNotification } = useNotification();

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);

  const limit = 10;

  const getBookings = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get("/bookings");

      setBookings(response.data.bookings);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to fetch bookings.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [showNotification]);

  useEffect(() => {
    getBookings();
  }, [getBookings]);

  // Filter bookings based on search keyword
  const filteredBookings = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) {
      return bookings;
    }

    return bookings.filter((booking) => {
      const attendee = `${booking.attendee?.firstName || ""} ${
        booking.attendee?.lastName || ""
      }`.toLowerCase();

      const email = booking.attendee?.email?.toLowerCase() || "";

      const event = booking.event?.title?.toLowerCase() || "";

      const reference = booking.bookingReference?.toLowerCase() || "";

      const ticket = booking.ticketTier?.toLowerCase() || "";

      const payment = booking.paymentStatus?.toLowerCase() || "";

      const status = booking.bookingStatus?.toLowerCase() || "";

      return (
        attendee.includes(keyword) ||
        email.includes(keyword) ||
        event.includes(keyword) ||
        reference.includes(keyword) ||
        ticket.includes(keyword) ||
        payment.includes(keyword) ||
        status.includes(keyword)
      );
    });
  }, [search, bookings]);

  // Debounce search input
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
    setCurrentPage(1);
  }, [search]);

  const totalPages = Math.ceil(filteredBookings.length / limit);

  const indexOfLastBooking = currentPage * limit;

  const indexOfFirstBooking = indexOfLastBooking - limit;

  const currentBookings = filteredBookings.slice(
    indexOfFirstBooking,
    indexOfLastBooking,
  );

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };
  if (loading && bookings.length === 0) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">All Bookings</h1>

          <p className="text-gray-500 mt-1">
            Total Bookings: {bookings.length}
          </p>
        </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search bookings..."
              value={searchInput}
              onChange={handleSearchChange}
              className="w-full sm:w-96 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
            />
          </form>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow text-center py-10 text-gray-500 text-lg">
          No bookings found.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-4 text-left">Reference</th>
                  <th className="p-4 text-left">Attendee</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Event</th>
                  <th className="p-4 text-left">Ticket</th>
                  <th className="p-4 text-left">Quantity</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Payment</th>
                  <th className="p-4 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {currentBookings.map((booking) => (
                  <tr key={booking._id} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">
                      {booking.bookingReference || "-"}
                    </td>

                    <td className="p-4">
                      {booking.attendee
                        ? `${booking.attendee.firstName} ${booking.attendee.lastName}`
                        : "User Deleted"}
                    </td>

                    <td className="p-4">{booking.attendee?.email || "-"}</td>

                    <td className="p-4">
                      {booking.event?.title || "Event Deleted"}
                    </td>

                    <td className="p-4">{booking.ticketTier}</td>

                    <td className="p-4">{booking.quantity}</td>

                    <td className="p-4 font-semibold">
                      ₦{(booking.totalAmount || 0).toLocaleString()}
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
                            ? "bg-green-600"
                            : booking.bookingStatus === "cancelled"
                              ? "bg-red-600"
                              : "bg-gray-600"
                        }`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
            {/* Previous Button */}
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

            {/* Next Button */}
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
    </div>
  );
};

export default AdminBookings;