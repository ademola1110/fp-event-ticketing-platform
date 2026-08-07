import { useState } from "react";
import api from "../services/api";
import { useNotification } from "../context/NotificationContext";

const BookingModal = ({ event, selectedTier, onClose }) => {

  const { showNotification } = useNotification();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const availableTickets = selectedTier.quantity - selectedTier.sold;

  const totalAmount = quantity * selectedTier.price;

  const increaseQuantity = () => {
    if (quantity < availableTickets) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleBooking = async () => {
    try {
      setLoading(true);

      // Create booking
      const bookingResponse = await api.post("/bookings/book", {
        eventId: event._id,
        ticketTier: selectedTier.name,
        quantity,
      });

      const bookingId = bookingResponse.data.booking._id;

      // Initialize payment
      const paymentResponse = await api.post("/payments/initialize", {
        bookingId,
      });

      // Redirect to Paystack
      onClose();
      showNotification("Redirecting to Paystack...");
      window.location.href = paymentResponse.data.authorizationUrl;
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Booking failed.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Book Ticket</h2>

          <button onClick={onClose} className="text-2xl">
            ×
          </button>
        </div>

        <hr className="my-5" />

        <p>
          <strong>Event:</strong> {event.title}
        </p>

        <p className="mt-3">
          <strong>Ticket:</strong> {selectedTier.name}
        </p>

        <p className="mt-3">
          <strong>Price:</strong> ₦{selectedTier.price.toLocaleString()}
        </p>

        <p className="mt-3">
          <strong>Remaining Tickets:</strong> {availableTickets}
        </p>

        <div className="mt-6">
          <label className="block mb-3 font-semibold">Quantity</label>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={decreaseQuantity}
              disabled={quantity === 1}
              className="w-12 h-12 rounded-lg border text-xl font-bold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              −
            </button>

            <div className="w-20 h-12 border rounded-lg flex items-center justify-center text-lg font-semibold">
              {quantity}
            </div>

            <button
              type="button"
              onClick={increaseQuantity}
              disabled={quantity === availableTickets}
              className="w-12 h-12 rounded-lg border text-xl font-bold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-bold text-blue-700">
            Total: ₦{totalAmount.toLocaleString()}
          </h3>
        </div>

        <div className="flex gap-4 mt-8">
          <button onClick={onClose} className="flex-1 border py-3 rounded-lg">
            Cancel
          </button>

          <button
            onClick={handleBooking}
            disabled={loading}
            className="flex-1 bg-blue-700 text-white py-3 rounded-lg disabled:opacity-50"
          >
            {loading ? "Processing..." : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
};


export default BookingModal;
