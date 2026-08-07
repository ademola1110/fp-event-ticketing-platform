import { useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const Payment = () => {
  const { state } = useLocation();

  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(false);

  const bookingId = state?.bookingId;

  const handlePayment = async () => {
    if (!bookingId) {
      showNotification("Booking ID not found.", "error");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/payments/initialize", {
        bookingId,
      });

      if (response.data.success) {
        // Redirect attendee to Paystack
        window.location.href = response.data.authorizationUrl;
      } else {
        showNotification("Unable to initialize payment.", "error");
      }
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Payment initialization failed.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="bg-white rounded-xl shadow-lg p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">
          Complete Payment
        </h1>

        <p className="text-gray-600 mb-8">
          Click the button below to continue your payment securely with
          Paystack.
        </p>

        <button
          onClick={handlePayment}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default Payment;
