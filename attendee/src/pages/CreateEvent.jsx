import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useNotification } from "../context/NotificationContext";
import { Link } from "react-router-dom";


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

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setCoverImage(e.target.files[0]);
  };

  const handleTierChange = (index, field, value) => {
    const updatedTiers = [...ticketTiers];

    updatedTiers[index][field] = value;

    setTicketTiers(updatedTiers);
  };

  const addTicketTier = () => {
    setTicketTiers([
      ...ticketTiers,
      {
        name: "",
        price: "",
        quantity: "",
      },
    ]);
  };

  const removeTicketTier = (index) => {
    setTicketTiers(ticketTiers.filter((_, i) => i !== index));
  };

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

      const eventId = response.data.event._id;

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
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-8">Create Event</h1>
        <Link
          to="/organizer-dashboard"
          className="flex-1 bg-green-600 text-white py-3 rounded-lg text-center"
        >
          Dashboard
        </Link>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block mb-2 font-semibold">Event Title</label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Description</label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            >
              <option value="">Select Category</option>

              <option>Music</option>
              <option>Technology</option>
              <option>Business</option>
              <option>Education</option>
              <option>Sports</option>
              <option>Religious</option>
              <option>Comedy</option>
              <option>Others</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Venue</label>

            <input
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Location</label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-semibold">Event Date</label>

              <input
                type="date"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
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
                className="w-full border rounded-lg px-4 py-3"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Capacity</label>

            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Cover Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-5">Ticket Tiers</h2>

            {ticketTiers.map((tier, index) => (
              <div key={index} className="border rounded-lg p-5 mb-5">
                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Ticket Name"
                    value={tier.name}
                    onChange={(e) =>
                      handleTierChange(index, "name", e.target.value)
                    }
                    className="border rounded-lg px-4 py-3"
                  />

                  <input
                    type="number"
                    placeholder="Price"
                    value={tier.price}
                    onChange={(e) =>
                      handleTierChange(index, "price", e.target.value)
                    }
                    className="border rounded-lg px-4 py-3"
                  />

                  <input
                    type="number"
                    placeholder="Quantity"
                    value={tier.quantity}
                    onChange={(e) =>
                      handleTierChange(index, "quantity", e.target.value)
                    }
                    className="border rounded-lg px-4 py-3"
                  />
                </div>

                {ticketTiers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTicketTier(index)}
                    className="text-red-600 mt-4"
                  >
                    Remove Ticket Tier
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addTicketTier}
              className="bg-gray-200 px-5 py-3 rounded-lg"
            >
              + Add Ticket Tier
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-lg disabled:bg-gray-400"
          >
            {loading ? "Creating Event..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
