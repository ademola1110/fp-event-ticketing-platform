import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const getEvent = async () => {
    try {
      const response = await api.get(`/events/my-events/${id}`);

      const event = response.data.event;

      setFormData({
        title: event.title,
        description: event.description,
        category: event.category,
        venue: event.venue,
        location: event.location,
        eventDate: event.eventDate.split("T")[0],
        eventTime: event.eventTime,
        capacity: event.capacity,
        coverImage: event.coverImage,
      });

      setTicketTiers(event.ticketTiers);
    } catch (error) {
      console.error(error);

      showNotification("Unable to load event.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getEvent();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (coverImage) {
        data.append("coverImage", coverImage);
      }

      data.append("ticketTiers", JSON.stringify(ticketTiers));

      const response = await api.put(`/events/${id}`, data);

      showNotification(response.data.message);

      setTimeout(() => {
        navigate("/my-events");
      }, 800);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Update failed.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-8">Update Event</h1>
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
            {!coverImage && (
              <img
                src={api.defaults.baseURL + formData.coverImage}
                alt="Current CoverImage"
                className="w-60 rounded-lg mb-4"
              />
            )}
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
            disabled={saving}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-lg disabled:bg-gray-400"
          >
            {saving ? "Updating Event..." : "Update Event"}
          </button>
        </form>
      </div>
    </div>
  );
};


export default EditEvent;
