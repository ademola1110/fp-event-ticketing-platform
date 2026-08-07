import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const PaymentCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const query = new URLSearchParams(location.search);
        const reference = query.get("reference");

        if (!reference) {
          throw new Error("Payment reference not found.");
        }

        const response = await api.get(`/payments/verify/${reference}`);

        showNotification(response.data.message);

        setSuccess(true);

        // Automatically navigate to PaymentSuccess page
        setTimeout(() => {
          navigate("/payment/success", {
            state: {
              message: response.data.message,
            },
          });
        }, 2000);
      } catch (error) {
        showNotification(
          error.response?.data?.message || error.message,
          "error",
        );

        setSuccess(false);
        setLoading(false);
      }
    };

    verifyPayment();
  }, [location.search, navigate, showNotification]);

  if (loading && !success) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-md w-full">
        {success ? (
          <>
            <div className="text-6xl mb-4">✅</div>

            <h1 className="text-3xl font-bold text-green-600">
              Payment Verified
            </h1>

            <p className="text-gray-600 mt-4">
              Your payment has been verified successfully.
            </p>

            <p className="text-sm text-gray-500 mt-2">Redirecting...</p>
          </>
        ) : (
          <>
            <div className="text-6xl mb-4">❌</div>

            <h1 className="text-3xl font-bold text-red-600">
              Verification Failed
            </h1>

            <p className="text-gray-600 mt-4">
              We couldn't verify your payment.
            </p>

          </>
        )}
      </div>
    </div>
  );
};

export default PaymentCallback;
