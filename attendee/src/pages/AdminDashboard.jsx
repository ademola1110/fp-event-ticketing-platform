import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  UserCheck,
  ShieldCheck,
  User,
  CalendarDays,
  CheckCircle,
  Clock3,
  FileText,
  ClipboardList,
  Ticket,
  DollarSign,
} from "lucide-react";

import api from "../services/api";
import Loader from "../components/Loader";
import AdminDashboardCard from "../components/AdminDashboardCard";
import { useNotification } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";


const AdminDashboard = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);

  const getDashboard = async () => {
    try {
      const response = await api.get("/dashboard/admin");

      setStatistics(response.data.dashboard);
    } catch (error) {
      console.error("Error loading admin dashboard:", error);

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

  if (loading || !statistics) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      {/* Heading */}

      {/* Welcome Message */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome, {user?.firstName || user?.username || "Admin"}
        </h1>
        <p className="text-gray-500 mt-2">
          Monitor users, events, bookings and platform revenue.
        </p>
      </div>

      {/* Users */}

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Users</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AdminDashboardCard
            title="Total Users"
            value={statistics.totalUsers}
            icon={Users}
            color="bg-blue-600"
          />

          <AdminDashboardCard
            title="Organizers"
            value={statistics.totalOrganizers}
            icon={UserCheck}
            color="bg-green-600"
          />

          <AdminDashboardCard
            title="Attendees"
            value={statistics.totalAttendees}
            icon={User}
            color="bg-purple-600"
          />

          <AdminDashboardCard
            title="Admins"
            value={statistics.totalAdmins}
            icon={ShieldCheck}
            color="bg-red-600"
          />
        </div>
      </div>

      {/* Events */}

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Events</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AdminDashboardCard
            title="Total Events"
            value={statistics.totalEvents}
            icon={CalendarDays}
            color="bg-blue-600"
          />

          <AdminDashboardCard
            title="Approved"
            value={statistics.approvedEvents}
            icon={CheckCircle}
            color="bg-green-600"
          />

          <AdminDashboardCard
            title="Pending"
            value={statistics.pendingApprovals}
            icon={Clock3}
            color="bg-yellow-500"
          />

          <AdminDashboardCard
            title="Published"
            value={statistics.publishedEvents}
            icon={CalendarDays}
            color="bg-indigo-600"
          />

          <AdminDashboardCard
            title="Draft"
            value={statistics.draftEvents}
            icon={FileText}
            color="bg-gray-600"
          />

          <AdminDashboardCard
            title="Cancelled"
            value={statistics.cancelledEvents}
            icon={Clock3}
            color="bg-red-600"
          />

          <AdminDashboardCard
            title="Rejected"
            value={statistics.rejectedEvents}
            icon={FileText}
            color="bg-rose-700"
          />
        </div>
      </div>

      {/* Bookings */}

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Bookings</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AdminDashboardCard
            title="Total Bookings"
            value={statistics.totalBookings}
            icon={ClipboardList}
            color="bg-blue-600"
          />

          <AdminDashboardCard
            title="Active Bookings"
            value={statistics.activeBookings}
            icon={CheckCircle}
            color="bg-green-600"
          />

          <AdminDashboardCard
            title="Cancelled"
            value={statistics.cancelledBookings}
            icon={Clock3}
            color="bg-red-600"
          />
        </div>
      </div>

      {/* Revenue */}

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Revenue</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <AdminDashboardCard
            title="Tickets Sold"
            value={statistics.ticketsSold}
            icon={Ticket}
            color="bg-orange-600"
          />

          <AdminDashboardCard
            title="Revenue Generated"
            value={`₦${(statistics.totalRevenue || 0).toLocaleString()}`}
            icon={DollarSign}
            color="bg-green-700"
          />
        </div>
      </div>

      {/* Quick Actions */}

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Quick Actions</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/admin/events"
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
          >
            <CalendarDays className="text-blue-600" size={40} />

            <h3 className="text-xl font-bold mt-4">Manage Events</h3>

            <p className="text-gray-500 mt-2">View and manage all events.</p>
          </Link>

          <Link
            to="/admin/events/pending"
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
          >
            <Clock3 className="text-yellow-500" size={40} />

            <h3 className="text-xl font-bold mt-4">Pending Approvals</h3>

            <p className="text-gray-500 mt-2">Review submitted events.</p>
          </Link>

          <Link
            to="/admin/bookings"
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
          >
            <ClipboardList className="text-green-600" size={40} />

            <h3 className="text-xl font-bold mt-4">Bookings</h3>

            <p className="text-gray-500 mt-2">View all bookings.</p>
          </Link>

          <Link
            to="/profile"
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
          >
            <User className="text-purple-600" size={40} />

            <h3 className="text-xl font-bold mt-4">Profile</h3>

            <p className="text-gray-500 mt-2">Manage your account.</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
