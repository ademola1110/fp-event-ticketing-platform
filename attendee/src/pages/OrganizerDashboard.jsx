import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, PlusCircle, ClipboardList, User } from "lucide-react";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const OrganizerDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const getDashboard = async () => {
    try {
      const response = await api.get("/dashboard/organizer");

      setDashboard(response.data.dashboard);
    } catch (error) {
      console.error("Error loading organizer dashboard:", error);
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

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Page Title */}

      {/* Welcome Message */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome, {user?.firstName || user?.username || "Organizer"}
        </h1>

        <p className="text-gray-500 mt-2">Manage your events and bookings.</p>
      </div>

      {/* Statistics */}
      {/* Events Details */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Total Events</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.totalEvents ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Draft</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.draftEvents ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Published</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.publishedEvents ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Pending Approval</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.pendingApproval ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Approved</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.approvedEvents ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Cancelled Events</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.cancelledEvents ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Rejected Events</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.rejectedEvents ?? 0}
          </h2>
        </div>

        {/* Booking Details */}
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Total Bookings</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.totalBookings ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Active Bookings</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.activeBookings ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Cancelled Bookings</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.cancelledBookings ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Tickets Sold</p>

          <h2 className="text-4xl font-bold mt-2">
            {dashboard.ticketsSold ?? 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Revenue Generated</p>

          <h2 className="text-4xl font-bold mt-2 text-green-600">
            ₦{(dashboard?.totalRevenue ?? 0).toLocaleString()}
          </h2>
        </div>
      </div>

      {/* Quick Actions */}

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/create-event"
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
          >
            <PlusCircle className="text-blue-700" size={40} />

            <h3 className="font-bold text-xl mt-4">Create Event</h3>

            <p className="text-gray-500 mt-2">Create a new event.</p>
          </Link>

          <Link
            to="/my-events"
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
          >
            <CalendarDays className="text-green-600" size={40} />

            <h3 className="font-bold text-xl mt-4">My Events</h3>

            <p className="text-gray-500 mt-2">Manage your events.</p>
          </Link>

          <Link
            to="/organizer-bookings"
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
          >
            <ClipboardList className="text-orange-500" size={40} />

            <h3 className="font-bold text-xl mt-4">Bookings</h3>

            <p className="text-gray-500 mt-2">View attendee bookings.</p>
          </Link>

          <Link
            to="/profile"
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
          >
            <User className="text-purple-600" size={40} />

            <h3 className="font-bold text-xl mt-4">Profile</h3>

            <p className="text-gray-500 mt-2">Manage your profile.</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
