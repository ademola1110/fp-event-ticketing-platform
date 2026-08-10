import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Ticket,
  CalendarDays,
  ClipboardList,
  Wallet,
  User,
} from "lucide-react";

import api from "../services/api";
import Loader from "../components/Loader";
import AdminDashboardCard from "../components/AdminDashboardCard";
import { useNotification } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";

const AttendeeDashboard = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);

  const getDashboard = async () => {
    try {
      const response = await api.get("/bookings/my-bookings");

      setBookings(response.data.bookings || []);
    } catch (error) {
      console.error("Error loading attendee dashboard:", error);

      showNotification(
        error.response?.data?.message || "Unable to load dashboard.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboard();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const activeBookings = bookings.filter(
    (booking) => booking.bookingStatus === "active",
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.bookingStatus === "cancelled",
  ).length;

  const totalSpent = bookings
    .filter((booking) => booking.paymentStatus === "paid")
    .reduce((total, booking) => total + booking.totalAmount, 0);

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Heading */}

      {/* Welcome Message */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome, {user?.firstName || user?.username || "Attendee"}
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your bookings, tickets and profile.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <AdminDashboardCard
          title="My Bookings"
          value={bookings.length}
          icon={ClipboardList}
          color="bg-blue-600"
        />

        <AdminDashboardCard
          title="Active Tickets"
          value={activeBookings}
          icon={Ticket}
          color="bg-green-600"
        />

        <AdminDashboardCard
          title="Cancelled"
          value={cancelledBookings}
          icon={CalendarDays}
          color="bg-red-600"
        />

        <AdminDashboardCard
          title="Total Spent"
          value={`₦${totalSpent.toLocaleString()}`}
          icon={Wallet}
          color="bg-purple-600"
        />
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow p-6 mb-10">
        <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>

        {bookings.length === 0 ? (
          <p className="text-gray-500">You haven't booked any events yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-4 text-left">Event</th>
                  <th className="p-4 text-left">Ticket</th>
                  <th className="p-4 text-left">Quantity</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Payment</th>
                  <th className="p-4 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.slice(0, 5).map((booking) => (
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <h2 className="text-2xl font-bold mb-5">Quick Actions</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link
          to="/events"
          className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
        >
          <CalendarDays className="text-blue-600" size={40} />

          <h3 className="text-xl font-bold mt-4">Browse Events</h3>

          <p className="text-gray-500 mt-2">Explore available events.</p>
        </Link>

        <Link
          to="/my-bookings"
          className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
        >
          <ClipboardList className="text-green-600" size={40} />

          <h3 className="text-xl font-bold mt-4">My Bookings</h3>

          <p className="text-gray-500 mt-2">View all your bookings.</p>
        </Link>

        <Link
          to="/my-tickets"
          className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
        >
          <Ticket className="text-orange-600" size={40} />

          <h3 className="text-xl font-bold mt-4">My Tickets</h3>

          <p className="text-gray-500 mt-2">View your purchased tickets.</p>
        </Link>

        <Link
          to="/profile"
          className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
        >
          <User className="text-purple-600" size={40} />

          <h3 className="text-xl font-bold mt-4">Profile</h3>

          <p className="text-gray-500 mt-2">Update your account.</p>
        </Link>
      </div>
    </div>
  );
};

export default AttendeeDashboard;
