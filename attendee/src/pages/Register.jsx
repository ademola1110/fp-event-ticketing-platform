import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserFriends, FaCalendarAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

const Register = () => {
  const navigate = useNavigate();

  const { register, loading } = useAuth();
  const { showNotification } = useNotification();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "attendee",
  });

  const [errors, setErrors] = useState({});
  const [roleError, setRoleError] = useState("");

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "firstName":
        if (!value.trim()) {
          error = "First name is required.";
        }
        break;

      case "lastName":
        if (!value.trim()) {
          error = "Last name is required.";
        }
        break;

      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = "Enter a valid email address.";
        }
        break;

      case "phone":
        if (value.length !== 11) {
          error = "Phone number must be exactly 11 digits.";
        }
        break;

      case "password":
        if (value.length < 9) {
          error = "Password must be at least 9 characters.";
        }
        break;

      case "confirmPassword":
        if (value !== formData.password) {
          error = "Passwords do not match.";
        }
        break;

      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    validateField(name, updatedValue);
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
    }));
    setRoleError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.role) {
      setRoleError("Please select a role.");
      return;
    }

    if (!emailRegex.test(formData.email)) {
      return showNotification("Enter a valid email address.", "error");
    }

    if (formData.phone.length !== 11) {
      return showNotification(
        "Phone number must be exactly 11 digits.",
        "error",
      );
    }

    if (formData.password.length < 9) {
      return showNotification(
        "Password must be at least 9 characters.",
        "error",
      );
    }

    if (formData.password !== formData.confirmPassword) {
      return showNotification("Passwords do not match.", "error");
    }
    try {
      const { confirmPassword, ...userData } = formData;

      const response = await register(userData);

      showNotification(response.message);

      setTimeout(() => {
        navigate("/login");
      }, 800);
    } catch (error) {
      showNotification(
        error.response?.data?.message || "Registration failed.",
        "error",
      );
    }
  };

  const isFormValid =
    formData.firstName.trim() &&
    formData.lastName.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
    formData.phone.length === 11 &&
    formData.password.length >= 9 &&
    formData.password === formData.confirmPassword;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Register
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Create your TicketNG account
        </p>

        <p className="text-center text-gray-600 mt-4 font-medium">
          I want to register as:
        </p>

        <div className="grid grid-cols-2 gap-4 mt-3">
          <button
            type="button"
            onClick={() => handleRoleChange("attendee")}
            className={`flex flex-col items-center gap-2 py-5 rounded-lg border-2 transition duration-200 ${
              formData.role === "attendee"
                ? "border-blue-700 bg-blue-50 text-blue-700"
                : "border-gray-300 bg-white text-gray-500 hover:border-blue-400 hover:text-blue-600"
            }`}
          >
            <FaUserFriends className="text-3xl" />
            <span className="font-semibold text-sm">Attendee</span>
            <span className="text-xs opacity-70">Discover & book events</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange("organizer")}
            className={`flex flex-col items-center gap-2 py-5 rounded-lg border-2 transition duration-200 ${
              formData.role === "organizer"
                ? "border-blue-700 bg-blue-50 text-blue-700"
                : "border-gray-300 bg-white text-gray-500 hover:border-blue-400 hover:text-blue-600"
            }`}
          >
            <FaCalendarAlt className="text-3xl" />
            <span className="font-semibold text-sm">Organizer</span>
            <span className="text-xs opacity-70">Create & manage events</span>
          </button>
        </div>

        {roleError && (
          <p className="text-red-500 text-sm mt-2 text-center">{roleError}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-medium">First Name</label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                  errors.firstName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-600"
                }`}
              />

              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-medium">Last Name</label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                  errors.lastName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-600"
                }`}
              />

              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">Phone Number</label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              maxLength={11}
              inputMode="numeric"
              required
              className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                errors.phone
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
            />

            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                errors.password
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                errors.confirmPassword
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
            />

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full py-3 rounded-lg text-white transition
    ${
      !isFormValid || loading
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-blue-700 hover:bg-blue-800"
    }`}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?
          <Link to="/login" className="text-blue-700 font-semibold ml-1">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
