import { useLocation, useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-md w-full">
        <div className="text-6xl mb-4">🎉</div>

        <h1 className="text-3xl font-bold text-green-600">
          Payment Successful
        </h1>

        <p className="text-gray-600 mt-4">
          {state?.message || "Your payment has been completed successfully."}
        </p>

        <button
          onClick={() => navigate("/my-tickets")}
          className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
        >
          View My Tickets
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
