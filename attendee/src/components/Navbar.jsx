import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X, LogOut, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDesktopProfileMenu, setShowDesktopProfileMenu] = useState(false);
  const [showMobileProfileMenu, setShowMobileProfileMenu] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const profileRef = useRef(null);

  const dashboardLink =
    user?.role === "admin"
      ? "/admin-dashboard"
      : user?.role === "organizer"
        ? "/organizer-dashboard"
        : "/attendee-dashboard";

  const dashboardName =
    user?.role === "admin"
      ? "Admin Dashboard"
      : user?.role === "organizer"
        ? "Organizer Dashboard"
        : "Attendee Dashboard";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Close desktop profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowDesktopProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-700">
          TicketNG
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-700">
              Home
            </Link>
          </li>

          <li>
            <Link to="/events" className="hover:text-blue-700">
              Events
            </Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-blue-700">
              About
            </Link>
          </li>

          <li>
            <Link to="/contact" className="hover:text-blue-700">
              Contact
            </Link>
          </li>
        </ul>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <div ref={profileRef} className="relative">
                <button
                  onClick={() =>
                    setShowDesktopProfileMenu(!showDesktopProfileMenu)
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white transition"
                >
                  Profile
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      showDesktopProfileMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showDesktopProfileMenu && (
                  <div className="absolute right-0 mt-2 w-60 bg-white border rounded-lg shadow-lg overflow-hidden z-50">
                    <Link
                      to={dashboardLink}
                      onClick={() => setShowDesktopProfileMenu(false)}
                      className="block px-4 py-3 hover:bg-gray-100"
                    >
                      {dashboardName}
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setShowDesktopProfileMenu(false)}
                      className="block px-4 py-3 hover:bg-gray-100"
                    >
                      Profile Settings
                    </Link>
                  </div>
                )}
              </div>

              {/* Desktop Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 hover:bg-gray-100"
          >
            Home
          </Link>

          <Link
            to="/events"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 hover:bg-gray-100"
          >
            Events
          </Link>

          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 hover:bg-gray-100"
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 hover:bg-gray-100"
          >
            Contact
          </Link>

          {user ? (
            <>
              {/* Mobile Profile */}
              <div className="border-t">
                <button
                  onClick={() =>
                    setShowMobileProfileMenu(!showMobileProfileMenu)
                  }
                  className="w-full flex items-center justify-between px-6 py-3 hover:bg-gray-100"
                >
                  <span>Profile</span>

                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      showMobileProfileMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showMobileProfileMenu && (
                  <div className="bg-gray-50">
                    <Link
                      to={dashboardLink}
                      onClick={() => {
                        setIsOpen(false);
                        setShowMobileProfileMenu(false);
                      }}
                      className="block px-10 py-3 hover:bg-gray-200"
                    >
                      {dashboardName}
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => {
                        setIsOpen(false);
                        setShowMobileProfileMenu(false);
                      }}
                      className="block px-10 py-3 hover:bg-gray-200"
                    >
                      Profile Settings
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Logout */}
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                  setShowMobileProfileMenu(false);
                }}
                className="block w-full text-left px-6 py-3 hover:bg-gray-100 text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-3 hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-3 hover:bg-gray-100"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
