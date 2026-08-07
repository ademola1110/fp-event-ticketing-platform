import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

const TicketDetails = () => {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTicket();
  }, [id]);

  const getTicket = async () => {
    try {
      const response = await api.get(`/tickets/${id}`);

      setTicket(response.data.ticket);
      setQrCode(response.data.qrCode);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadTicket = async () => {
    try {
      const response = await api.get(`/tickets/download/${ticket._id}`, {
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${ticket.ticketNumber}.pdf`;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Unable to download ticket.");
    }
  };

  if (loading) return <Loader />;

  if (!ticket) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center">
        <h1 className="text-3xl font-bold">Ticket Not Found</h1>

        <p className="mt-4 text-gray-500">
          The ticket you're looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-700 text-white p-8">
          <h1 className="text-3xl font-bold">{ticket.event.title}</h1>

          <p className="mt-2 text-blue-100">Event Admission Ticket</p>
        </div>

        {/* Body */}
        <div className="grid md:grid-cols-2 gap-10 p-8">
          {/* Left */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Ticket Information</h2>

            <div className="space-y-4">
              <p>
                <strong>Ticket Number:</strong>
                <br />
                <span className="font-mono text-blue-700">
                  {ticket.ticketNumber}
                </span>
              </p>

              <p>
                <strong>Ticket Type:</strong>
                <br />
                {ticket.booking?.ticketTier}
              </p>

              <p>
                <strong>Status:</strong>
                <br />
                <span className="capitalize">{ticket.status}</span>
              </p>

              <p>
                <strong>Attendee:</strong>
                <br />
                {ticket.attendee.firstName} {ticket.attendee.lastName}
              </p>

              <p>
                <strong>Email:</strong>
                <br />
                {ticket.attendee.email}
              </p>

              <p>
                <strong>Date:</strong>
                <br />
                {new Date(ticket.event.eventDate).toDateString()}
              </p>

              <p>
                <strong>Time:</strong>
                <br />
                {ticket.event.eventTime}
              </p>

              <p>
                <strong>Venue:</strong>
                <br />
                {ticket.event.venue}
              </p>

              <p>
                <strong>Location:</strong>
                <br />
                {ticket.event.location}
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold mb-6">QR Code</h2>

            <img
              src={qrCode}
              alt="Ticket QR Code"
              className="w-60 h-60 border rounded-lg p-2 bg-white"
            />

            <button
              onClick={downloadTicket}
              className="mt-8 w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg transition"
            >
              Download Ticket (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
