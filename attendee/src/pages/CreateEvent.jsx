import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import { useNotification } from "../context/NotificationContext";

const CreateEvent = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    location: "",
    eventDate: "",
    eventTime: "",
    capacity: "",
  });

  const [coverImage, setCoverImage] = useState(null);

  const [ticketTiers, setTicketTiers] = useState([
    {
      name: "",
      price: "",
      quantity: "",
    },
  ]);

  // Handle normal inputs
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Prevent mouse wheel from changing number values
  const preventWheelChange = (e) => {
    e.target.blur();
  };

  // Handle image
  const handleImageChange = (e) => {
    setCoverImage(e.target.files[0] || null);
  };

  // Handle ticket tier inputs
  const handleTierChange = (index, field, value) => {
    setTicketTiers((prevTiers) =>
      prevTiers.map((tier, tierIndex) =>
        tierIndex === index
          ? {
              ...tier,
              [field]: value,
            }
          : tier,
      ),
    );
  };

  // Add ticket tier
  const addTicketTier = () => {
    setTicketTiers((prevTiers) => [
      ...prevTiers,
      {
        name: "",
        price: "",
        quantity: "",
      },
    ]);
  };

  // Remove ticket tier
  const removeTicketTier = (index) => {
    setTicketTiers((prevTiers) =>
      prevTiers.filter((_, tierIndex) => tierIndex !== index),
    );
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("venue", formData.venue);
      data.append("location", formData.location);
      data.append("eventDate", formData.eventDate);
      data.append("eventTime", formData.eventTime);
      data.append("capacity", formData.capacity);

      if (coverImage) {
        data.append("coverImage", coverImage);
      }

      data.append("ticketTiers", JSON.stringify(ticketTiers));

      const response = await api.post("/events", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      showNotification(response.data.message || "Event created successfully.");

      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        venue: "",
        location: "",
        eventDate: "",
        eventTime: "",
        capacity: "",
      });

      setCoverImage(null);

      setTicketTiers([
        {
          name: "",
          price: "",
          quantity: "",
        },
      ]);

      // Go to event details
      setTimeout(() => {
        navigate(`/my-events/${response.data.event._id}`);
      }, 1000);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Failed to create event.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Create Event</h1>

          <p className="text-gray-500 mt-2">Create and publish your event.</p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="text-blue-700 hover:text-blue-800 font-medium"
        >
          Dashboard
        </button>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Event Title */}
          <div>
            <label className="block mb-2 font-semibold">Event Title</label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-semibold">Description</label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-2 font-semibold">Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              required
            >
              <option value="">Select Category</option>
              <option value="Music">Music</option>
              <option value="Technology">Technology</option>
              <option value="Business">Business</option>
              <option value="Education">Education</option>
              <option value="Sports">Sports</option>
              <option value="Religious">Religious</option>
              <option value="Comedy">Comedy</option>
              <option value="Others">Others</option>
            </select>
          </div>

          {/* Venue */}
          <div>
            <label className="block mb-2 font-semibold">Venue</label>

            <input
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block mb-2 font-semibold">Location</label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          {/* Date and Time */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-semibold">Event Date</label>

              <input
                type="date"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Event Time</label>

              <input
                type="time"
                name="eventTime"
                value={formData.eventTime}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>
          </div>

          {/* Capacity */}
          <div>
            <label className="block mb-2 font-semibold">Capacity</label>

            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              onWheel={preventWheelChange}
              min="1"
              step="1"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          {/* Cover Image */}
          <div>
            <label className="block mb-2 font-semibold">Cover Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

            {coverImage && (
              <p className="text-sm text-gray-500 mt-2">
                Selected: {coverImage.name}
              </p>
            )}
          </div>

          {/* Ticket Tiers */}
          <div>
            <h2 className="text-2xl font-bold mb-5">Ticket Tiers</h2>

            {ticketTiers.map((tier, index) => (
              <div
                key={index}
                className="border border-gray-300 rounded-lg p-5 mb-5"
              >
                <div className="grid md:grid-cols-3 gap-4">
                  {/* Ticket Name */}
                  <div>
                    <label className="block mb-2 text-sm font-medium">
                      Ticket Name
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. VIP"
                      value={tier.name}
                      onChange={(e) =>
                        handleTierChange(index, "name", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block mb-2 text-sm font-medium">
                      Price (₦)
                    </label>

                    <input
                      type="number"
                      placeholder="e.g. 50000"
                      value={tier.price}
                      onChange={(e) =>
                        handleTierChange(index, "price", e.target.value)
                      }
                      onWheel={preventWheelChange}
                      min="0"
                      step="1"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block mb-2 text-sm font-medium">
                      Quantity
                    </label>

                    <input
                      type="number"
                      placeholder="e.g. 200"
                      value={tier.quantity}
                      onChange={(e) =>
                        handleTierChange(index, "quantity", e.target.value)
                      }
                      onWheel={preventWheelChange}
                      min="1"
                      step="1"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                {/* Remove */}
                {ticketTiers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTicketTier(index)}
                    className="text-red-600 hover:text-red-700 mt-4 font-medium"
                  >
                    Remove Ticket Tier
                  </button>
                )}
              </div>
            ))}

            {/* Add Tier */}
            <button
              type="button"
              onClick={addTicketTier}
              className="bg-gray-200 hover:bg-gray-300 px-5 py-3 rounded-lg font-medium transition"
            >
              + Add Ticket Tier
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-lg font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            {loading ? "Creating Event..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
