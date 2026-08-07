import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PaymentCallback from "./pages/PaymentCallback";
import MyTickets from "./pages/MyTickets";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import CreateEvent from "./pages/CreateEvent";
import TicketDetails from "./pages/TicketDetails";
import MyEvents from "./pages/MyEvents";
import EditEvent from "./pages/EditEvent";
import OrganizerBookings from "./pages/OrganizerBookings";
import BookingDetails from "./pages/BookingDetails";
import AdminDashboard from "./pages/AdminDashboard";
import AdminEvents from "./pages/AdminEvents";
import AdminEventDetails from "./pages/AdminEventDetails";
import OrganizerEventDetails from "./pages/OrganizerEventDetails";
import PaymentSuccess from "./pages/PaymentSuccess";
import PendingApprovals from "./pages/PendingApprovals";
import AdminBookings from "./pages/AdminBookings";
import AttendeeDashboard from "./pages/AttendeeDashboard";
import MyBookings from "./pages/MyBookings";
import AttendeeBookingDetails from "./pages/AttendeeBookingDetails";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import ScrollToTop from "./components/ScrollToTop";
import ScrollUpButton from "./components/ScrollToTopButton";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/events" element={<Events />} />
        <Route
          path="/events/:id"
          element={
            <ProtectedRoute roles={["attendee"]}>
              <EventDetails />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute roles={["attendee", "organizer", "admin"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment/callback"
          element={
            <ProtectedRoute roles={["attendee"]}>
              <PaymentCallback />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-tickets"
          element={
            <ProtectedRoute roles={["attendee"]}>
              <MyTickets />
            </ProtectedRoute>
          }
        />
        <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/tickets/:id" element={<TicketDetails />} />
        <Route path="/my-events" element={<MyEvents />} />
        <Route path="/edit-event/:id" element={<EditEvent />} />
        <Route path="/organizer-bookings" element={<OrganizerBookings />} />
        <Route path="/organizer-bookings/:id" element={<BookingDetails />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/events/:id" element={<AdminEventDetails />} />
        <Route path="/my-events/:id" element={<OrganizerEventDetails />} />
        <Route
          path="/payment/success"
          element={
            <ProtectedRoute roles={["attendee"]}>
              <PaymentSuccess />
            </ProtectedRoute>
          }
        />
        <Route path="/admin/events/pending" element={<PendingApprovals />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route
          path="/attendee-dashboard"
          element={
            <ProtectedRoute roles={["attendee"]}>
              <AttendeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute roles={["attendee"]}>
              <MyBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings/:id"
          element={
            <ProtectedRoute allowedRoles={["attendee"]}>
              <AttendeeBookingDetails />
            </ProtectedRoute>
          }
        />
        <Route path="/payment" element={<Payment />} />
      </Routes>

      <Footer />
      <ScrollUpButton />
    </>
  );
}
