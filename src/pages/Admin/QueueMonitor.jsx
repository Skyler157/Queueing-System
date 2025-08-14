import React from "react";
import { useTickets } from "../../context/TicketContext";


const QueueMonitor = () => {
  const { tickets } = useTickets();

  const tellers = [1, 2, 3, 4];

  const getNowServing = (id) =>
    tickets.find((t) => t.status === "in_service" && t.tellerId === id);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Queue Monitor</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {tellers.map((id) => {
          const ticket = getNowServing(id);
          return (
            <div
              key={id}
              className="bg-indigo-100 border-l-4 border-indigo-600 rounded shadow p-4"
            >
              <p className="text-md font-semibold text-indigo-800 mb-1">
                Teller {id}
              </p>
              {ticket ? (
                <p className="text-3xl font-bold text-indigo-900">
                  {ticket.ticketNumber}
                </p>
              ) : (
                <p className="text-gray-500 italic">Idle</p>
              )}
            </div>
          );
        })}
      </div>

      <h3 className="text-lg font-semibold mb-3">All Tickets</h3>
      <ul className="space-y-2">
        {tickets.map((ticket) => (
          <li
            key={ticket.ticketNumber}
            className={`p-3 border rounded flex justify-between items-center text-sm ${
              ticket.status === "completed"
                ? "bg-green-50 text-green-700"
                : ticket.status === "skipped"
                ? "bg-red-50 text-red-700"
                : ticket.status === "in_service"
                ? "bg-blue-50 text-blue-700"
                : "bg-white"
            }`}
          >
            <span>
              {ticket.ticketNumber} - {ticket.service}
              {ticket.tellerId ? ` (Teller ${ticket.tellerId})` : ""}
            </span>
            <span className="capitalize">{ticket.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QueueMonitor;
