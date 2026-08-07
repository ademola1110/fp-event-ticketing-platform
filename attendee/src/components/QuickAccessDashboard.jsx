import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Shield, Users, Calendar, Ticket, BarChart3, Settings, LogOut } from "lucide-react";

const QuickAccessDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const getDashboardLink = () => {
    switch (user?.role) {
      case "admin":
        return "/admin-dashboard";
      case "organizer":
        return "/organizer-dashboard";
      case "attendee":
        return "/attendee-dashboard";
      default:
        return "/";
    }
  };

  const getDashboardTitle = () => {
    switch (user?.role) {
      case "admin":
        return "Admin Dashboard";
      case "organizer":
        return "Organizer Dashboard";
      case "attendee":
        return "Attendee Dashboard";
      default:
        return "Dashboard";
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getUserRoleColor = () => {
    switch (user?.role) {
      case "admin":
        return "bg-red-100 text-red-700 border-red-300";
      case "organizer":
        return "bg-green-100 text-green-700 border-green-300";
      case "attendee":
        return "bg-blue-100 text-blue-700 border-blue-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getUserRoleIcon = () => {
    switch (user?.role) {
      case "admin":
        return Shield;
      case "organizer":
        return Users;
      case "attendee":
        return Ticket;
      default:
        return Shield;
    }
  };

  const Icon = getUserRoleIcon();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
            <Icon className="text-blue-600" size={28} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Welcome, {user ? `${user.firstName} ${user.lastName}` : "Guest"}!
            </h2>

            <p className="text-gray-500 mt-1">Here's your quick access dashboard</p>
          </div>
        </div>

        <div className="text-right">
          <div className={`inline-block px-4 py-2 rounded-full border-2 ${getUserRoleColor()} font-semibold mb-2`}>            {user?.role?.charAt(0)?.toUpperCase() + user?.role?.slice(1) || "Unknown"}
          </div>

          <p className="text-sm text-gray-400">User ID: {user?._id?.slice(-6) || "N/A"}</p>
        </div>
      </div>

      {/* Quick Access Buttons */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <button
          onClick={() => navigate(getDashboardLink())}
          className="flex flex-col items-center p-5 bg-blue-50 rounded-xl hover:bg-blue-100 transition duration-200 border border-blue-200"
        >
          <BarChart3 className="text-blue-600 mb-3" size={32} />

          <span className="font-semibold text-blue-800">My Dashboard</span>

          <span className="text-sm text-blue-600 mt-1">
            Access {getDashboardTitle()}
          </span>
        </button>

        <Link
          to="/events"
          className="flex flex-col items-center p-5 bg-green-50 rounded-xl hover:bg-green-100 transition duration-200 border border-green-200"
        >
          <Calendar className="text-green-600 mb-3" size={32} />

          <span className="font-semibold text-green-800">Browse Events</span>

          <span className="text-sm text-green-600 mt-1">
            Discover new events
          </span>
        </Link>

        <Link
          to="/profile"
          className="flex flex-col items-center p-5 bg-purple-50 rounded-xl hover:bg-purple-100 transition duration-200 border border-purple-200"
        >
          <Shield className="text-purple-600 mb-3" size={32} />

          <span className="font-semibold text-purple-800">Profile</span>

          <span className="text-sm text-purple-600 mt-1">
            Manage account details
          </span>
        </Link>

        <button
          onClick={handleLogout}
          className="flex flex-col items-center p-5 bg-red-50 rounded-xl hover:bg-red-100 transition duration-200 border border-red-200"
        >
          <LogOut className="text-red-600 mb-3" size={32} />

          <span className="font-semibold text-red-800">Logout</span>

          <span className="text-sm text-red-600 mt-1">
            Sign out securely
          </span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Statistics</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {user?.role === "admin" && (
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Shield className="text-red-600" size={20} />
              </div>

              <p className="text-2xl font-bold text-red-700">Admin</p>

              <p className="text-sm text-gray-500">Full Access</p>
            </div>
          )}

          {user?.role === "organizer" && (
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Users className="text-green-600" size={20} />
              </div>

              <p className="text-2xl font-bold text-green-700">Organizer</p>

              <p className="text-sm text-gray-500">Manage Events</p>
            </div>
          )}

          {user?.role === "attendee" && (
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Ticket className="text-blue-600" size={20} />
              </div>

              <p className="text-2xl font-bold text-blue-700">Attendee</p>

              <p className="text-sm text-gray-500">Book Events</p>
            </div>
          )}

          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Settings className="text-gray-600" size={20} />
            </div>

            <p className="text-2xl font-bold text-gray-700">TicketNG</p>

            <p className="text-sm text-gray-500">v1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickAccessDashboard;