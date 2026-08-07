import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const BookingDetails = () => {
  const { id } = useParams();

  const { showNotification } = useNotification();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  const getBooking = async () => {
    try {
      const response = await api.get(`/bookings/organizer/${id}`);

      setBooking(response.data.booking);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to load booking.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBooking();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!booking) {
    return (
      <div className="max-w-6xl mx-auto py-10 px-6">
        <h2 className="text-2xl font-bold text-red-600">Booking not found.</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <Link to="/organizer-bookings" className="text-blue-700 hover:underline">
        ← Back to Bookings
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-8">Booking Details</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Attendee Information */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-5">Attendee Information</h2>

          <div className="space-y-3">
            <p>
              <strong>Name:</strong>{" "}
              {booking.attendee
                ? `${booking.attendee.firstName} ${booking.attendee.lastName}`
                : "Unknown"}
            </p>

            <p>
              <strong>Email:</strong> {booking.attendee?.email || "N/A"}
            </p>

            <p>
              <strong>Phone:</strong> {booking.attendee?.phone || "N/A"}
            </p>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-5">Payment Information</h2>

          <div className="space-y-3">
            <p>
              <strong>Status:</strong>{" "}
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
            </p>

            <p>
              <strong>Reference:</strong> {booking.bookingReference || "N/A"}
            </p>

            <p>
              <strong>Booking Date:</strong>{" "}
              {booking.createdAt
                ? new Date(booking.createdAt).toLocaleString()
                : "N/A"}
            </p>
          </div>
        </div>

        {/* Event Information */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-5">Event Information</h2>

          {booking.event ? (
            <>
              {booking.event.coverImage ? (
                <img
                  src={booking.event.coverImage}
                  alt={booking.event.title}
                  className="w-full h-60 object-cover rounded-lg mb-5"
                />
              ) : (
                <div className="w-full h-60 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 mb-5">
                  No Image Available
                </div>
              )}

              <div className="space-y-3">
                <p>
                  <strong>Title:</strong> {booking.event.title}
                </p>

                <p>
                  <strong>Venue:</strong> {booking.event.venue}
                </p>

                <p>
                  <strong>Location:</strong> {booking.event.location}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {booking.event.eventDate
                    ? new Date(booking.event.eventDate).toDateString()
                    : "N/A"}
                </p>

                <p>
                  <strong>Time:</strong> {booking.event.eventTime}
                </p>
              </div>
            </>
          ) : (
            <div className="text-red-600 font-semibold">
              This event has been deleted.
            </div>
          )}
        </div>

        {/* Ticket Information */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-5">Ticket Information</h2>

          <div className="space-y-3">
            <p>
              <strong>Ticket Type:</strong> {booking.ticketTier}
            </p>

            <p>
              <strong>Quantity:</strong> {booking.quantity}
            </p>

            <p>
              <strong>Total Paid:</strong> ₦
              {booking.totalAmount?.toLocaleString() || "0"}
            </p>
          </div>

          {booking.qrCode ? (
            <div className="mt-8">
              <h3 className="font-bold mb-3">Ticket QR Code</h3>

              <img src={booking.qrCode} alt="QR Code" className="w-52" />
            </div>
          ) : (
            <p className="mt-6 text-gray-500">QR code not available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
