import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

const Login = () => {
  const navigate = useNavigate();

  const { login, loading } = useAuth();
  const { showNotification } = useNotification();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await login(formData);
      console.log("Login response:", response);
      console.log("Token:", response.token);
      showNotification(response.message);

      setTimeout(() => {
        switch (response.user.role) {
          case "admin":
            navigate("/admin-dashboard");
            break;

          case "organizer":
            navigate("/organizer-dashboard");
            break;

          case "attendee":
            navigate("/attendee-dashboard");
            break;

          default:
            navigate("/");
        }
      }, 800);
    } catch (error) {
      showNotification(
        error.response?.data?.message || "Login failed.",
        "error",
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700">Login</h1>

        <p className="text-center text-gray-500 mt-2">Welcome back</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block mb-2 font-medium">Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-6">
          Don't have an account?
          <Link to="/register" className="text-blue-700 ml-1 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
