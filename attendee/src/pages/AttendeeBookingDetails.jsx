import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

const AttendeeBookingDetails = () => {
  const { id } = useParams();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBooking = async () => {
      try {
        const response = await api.get(`/bookings/${id}`);
        setBooking(response.data.booking);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getBooking();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!booking) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center">
        <h1 className="text-3xl font-bold">Booking Not Found</h1>

        <p className="text-gray-500 mt-4">
          The booking you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-700">Booking Details</h1>

          <p className="text-gray-500 mt-2">
            View complete information about your booking.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Booking Summary */}

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-blue-700 mb-5">
              Booking Summary
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-gray-500 text-sm">Booking ID</p>
                <p className="font-semibold">{booking._id}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Booking Date</p>
                <p className="font-semibold">
                  {new Date(booking.createdAt).toDateString()}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Status</p>
                <p className="font-semibold capitalize">{booking.status}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Payment Status</p>
                <p className="font-semibold capitalize">
                  {booking.paymentStatus}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Quantity</p>
                <p className="font-semibold">{booking.quantity}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Total Amount</p>
                <p className="font-semibold">
                  ₦{booking.totalAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Event Information */}

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-blue-700 mb-5">
              Event Information
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-gray-500 text-sm">Title</p>
                <p className="font-semibold">{booking.event?.title}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Category</p>
                <p className="font-semibold">{booking.event?.category}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Venue</p>
                <p className="font-semibold">{booking.event?.venue}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Location</p>
                <p className="font-semibold">{booking.event?.location}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Date</p>
                <p className="font-semibold">
                  {new Date(booking.event?.eventDate).toDateString()}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Time</p>
                <p className="font-semibold">{booking.event?.eventTime}</p>
              </div>
            </div>
          </div>

          {/* Ticket Information */}

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-blue-700 mb-5">
              Ticket Information
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-gray-500 text-sm">Ticket Type</p>
                <p className="font-semibold">{booking.ticketTier}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Ticket Status</p>
                <p className="font-semibold capitalize">
                  {booking.ticketStatus || "Active"}
                </p>
              </div>
            </div>
          </div>

          {/* Attendee Information */}

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-blue-700 mb-5">
              Attendee Information
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-gray-500 text-sm">First Name</p>
                <p className="font-semibold">{booking.attendee?.firstName}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Last Name</p>
                <p className="font-semibold">{booking.attendee?.lastName}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Email</p>
                <p className="font-semibold">{booking.attendee?.email}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Phone</p>
                <p className="font-semibold">
                  {booking.attendee?.phone || "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Information */}

          <div className="bg-white rounded-xl shadow-md p-6 md:col-span-2">
            <h2 className="text-xl font-bold text-blue-700 mb-5">
              Payment Information
            </h2>

            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Payment Method</p>
                <p className="font-semibold">
                  {booking.paymentMethod || "Paystack"}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Payment Status</p>
                <p className="font-semibold capitalize">
                  {booking.paymentStatus}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Amount Paid</p>
                <p className="font-semibold">
                  ₦{booking.totalAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendeeBookingDetails;
