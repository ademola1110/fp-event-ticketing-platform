import { Link } from "react-router-dom";

const TicketCard = ({ ticket }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold">{ticket.event.title}</h2>

      <p className="mt-3">
        <strong>Ticket:</strong> {ticket.ticketTier}
      </p>

      <p className="mt-2">
        <strong>Ticket Number:</strong>
      </p>

      <p className="font-mono text-blue-700">{ticket.ticketNumber}</p>

      <p className="mt-2">
        <strong>Date:</strong> {new Date(ticket.event.eventDate).toDateString()}
      </p>

      <Link
        to={`/tickets/${ticket._id}`}
        className="block mt-6 text-center bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg"
      >
        View Ticket
      </Link>
    </div>
  );
};

export default TicketCard;
