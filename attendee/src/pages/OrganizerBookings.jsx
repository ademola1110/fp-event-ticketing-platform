import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const OrganizerBookings = () => {
  const { showNotification } = useNotification();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBookings, setTotalBookings] = useState(0);

  const limit = 10;

  const getBookings = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get("/bookings/organizer-bookings", {
        params: {
          page: currentPage,
          limit,
          search,
        },
      });

      setBookings(response.data.bookings);
      setTotalPages(response.data.totalPages);
      setTotalBookings(response.data.totalBookings);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to fetch bookings.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [currentPage, search, showNotification]);

  useEffect(() => {
    getBookings();
  }, [getBookings]);

  // Debounce search - wait 500ms before updating the actual search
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

  if (loading && bookings.length === 0) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Event Bookings</h1>

          <p className="text-gray-500 mt-1">Total Bookings: {totalBookings}</p>
        </div>

        
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search attendee, event, ticket..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full md:w-96 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
            />
          </form>
        
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-2xl font-semibold">No bookings available.</h2>

          <p className="text-gray-500 mt-3">
            Attendee bookings will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-4 text-left">Attendee</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Phone</th>
                  <th className="p-4 text-left">Event</th>
                  <th className="p-4 text-left">Ticket</th>
                  <th className="p-4 text-left">Qty</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Booked On</th>
                  <th className="p-4 text-left">Payment</th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      {booking.attendee?.firstName} {booking.attendee?.lastName}
                    </td>

                    <td className="p-4">{booking.attendee?.email}</td>

                    <td className="p-4">{booking.attendee?.phone}</td>

                    <td className="p-4">{booking.event?.title}</td>

                    <td className="p-4">{booking.ticketTier}</td>

                    <td className="p-4">{booking.quantity}</td>

                    <td className="p-4 font-semibold">
                      ₦{booking.totalAmount.toLocaleString()}
                    </td>

                    <td className="p-4">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm text-white ${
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
                      <Link
                        to={`/organizer-bookings/${booking._id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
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
    </div>
  );
};

export default OrganizerBookings;