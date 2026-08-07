import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { useNotification } from "../context/NotificationContext";

const AdminEventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [event, setEvent] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState("");

  const getEvent = async () => {
    try {
      const response = await api.get(`/events/admin/${id}`);

      setEvent(response.data.event);
      setStatistics(response.data.statistics);
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Unable to load event.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getEvent();
  }, [id]);

  const openActionModal = (action) => {
    setActionType(action);
    setShowActionModal(true);
  };

  const confirmAction = async () => {
    try {
      setProcessing(true);

      if (actionType === "delete") {
        const response = await api.delete(`/events/${id}`);

        showNotification(response.data.message);

        navigate("/admin/events");
      } else {
        const response = await api.patch(
          `/events/admin/${id}/${actionType}`,
        );

        showNotification(response.data.message);

        await getEvent();
      }

      setShowActionModal(false);
      setActionType("");
    } catch (error) {
      console.error(error);

      showNotification(
        error.response?.data?.message || "Action failed.",
        "error",
      );
    } finally {
      setProcessing(false);
    }
  };

  if (loading || !event || !statistics) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold mb-8">Event Details</h1>

      <img
        src={event.coverImage}
        alt={event.title}
        className="w-full h-96 object-cover rounded-xl shadow"
      />

      <div className="grid lg:grid-cols-2 gap-8 mt-10">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Event Information</h2>

          <div className="space-y-4">
            <p>
              <strong>Title:</strong> {event.title}
            </p>

            <p>
              <strong>Description:</strong>
              <br />
              {event.description}
            </p>

            <p>
              <strong>Category:</strong> {event.category}
            </p>

            <p>
              <strong>Venue:</strong> {event.venue}
            </p>

            <p>
              <strong>Location:</strong> {event.location}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(event.eventDate).toLocaleDateString()}
            </p>

            <p>
              <strong>Time:</strong> {event.eventTime}
            </p>

            <p>
              <strong>Capacity:</strong> {event.capacity}
            </p>

            <p>
              <strong>Status:</strong> {event.status}
            </p>

            <p>
              <strong>Approved:</strong> {event.isApproved ? "Yes" : "No"}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Organizer Information</h2>

          <div className="space-y-4">
            <p>
              <strong>Name:</strong> {event.organizer.firstName}{" "}
              {event.organizer.lastName}
            </p>

            <p>
              <strong>Email:</strong> {event.organizer.email}
            </p>

            <p>
              <strong>Phone:</strong> {event.organizer.phone}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-10">
        <h2 className="text-2xl font-bold mb-6">Ticket Tiers</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {event.ticketTiers.map((ticket) => (
            <div key={ticket._id} className="border rounded-xl p-5">
              <h3 className="text-xl font-bold">{ticket.name}</h3>

              <p className="mt-2">
                Price:
                <strong>₦{ticket.price.toLocaleString()}</strong>
              </p>

              <p>
                Quantity:
                <strong>{ticket.quantity}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-500">Revenue Generated</h3>

          <h1 className="text-4xl font-bold mt-4">
            ₦{statistics.revenue.toLocaleString()}
          </h1>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-500">Tickets Sold</h3>

          <h1 className="text-4xl font-bold mt-4">{statistics.ticketsSold}</h1>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-500">Tickets Remaining</h3>

          <h1 className="text-4xl font-bold mt-4">
            {statistics.ticketsRemaining}
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mt-10">
        {!event.isApproved && event.status !== "cancelled" && (
          <button
            disabled={processing}
            onClick={() => openActionModal("approve")}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg"
          >
            Approve
          </button>
        )}

        {event.isApproved && event.status !== "cancelled" && (
          <button
            disabled={processing}
            onClick={() => openActionModal("reject")}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg"
          >
            Reject
          </button>
        )}

        {event.status !== "cancelled" && (
          <button
            disabled={processing}
            onClick={() => openActionModal("cancel")}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg"
          >
            Cancel Event
          </button>
        )}

        <button
          disabled={processing}
          onClick={() => openActionModal("delete")}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg"
        >
          Delete Event
        </button>
        <Link
          to={`/admin/events`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Back to AdminEvents
        </Link>
      </div>
      {showActionModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Confirm Action</h2>

              <button
                onClick={() => {
                  setShowActionModal(false);
                  setActionType("");
                }}
                className="text-gray-500 hover:text-black text-2xl"
              >
                ×
              </button>
            </div>

            <p className="text-gray-600 mb-8">
              {actionType === "approve" &&
                "Are you sure you want to approve this event?"}

              {actionType === "reject" &&
                "Are you sure you want to reject this event?"}

              {actionType === "cancel" &&
                "Are you sure you want to cancel this event?"}

              {actionType === "delete" &&
                "This action cannot be undone. Are you sure you want to delete this event?"}
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowActionModal(false);
                  setActionType("");
                }}
                disabled={processing}
                className="border px-5 py-2 rounded-lg"
              >
                Close
              </button>

              <button
                onClick={confirmAction}
                disabled={processing}
                className={`text-white px-5 py-2 rounded-lg ${
                  actionType === "approve"
                    ? "bg-green-600 hover:bg-green-700"
                    : actionType === "cancel"
                      ? "bg-gray-700 hover:bg-gray-800"
                      : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {processing ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEventDetails;
