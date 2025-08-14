import React from "react";
import { useTickets } from "../../context/TicketContext";

export default function Reports() {
  const { tickets } = useTickets();

  const servedTickets = tickets.filter(
    (t) => t.status === "completed" || t.status === "skipped"
  );

  const tellerNames = {
    1: "Teller 1",
    2: "Teller 2",
    3: "Teller 3",
    4: "Teller 4",
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Reports</h2>

      {servedTickets.length === 0 ? (
        <p className="text-gray-500">No served tickets yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-lg">
            <thead className="bg-gray-300 text-base text-left">
              <tr>
                <th className="p-4 border-b">Ticket No</th>
                <th className="p-3 border-b">Customer Name</th>
                <th className="p-3 border-b">Service</th>
                <th className="p-3 border-b">Status</th>
                <th className="p-3 border-b">Teller</th>
                <th className="p-3 border-b">Time Served</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {servedTickets.map((ticket) => (
                <tr
                  key={ticket.ticketNumber}
                  className={ticket.status === "skipped" ? "bg-red-50" : "bg-green-50"}
                >
                  <td className="p-3 border-b font-medium">{ticket.ticketNumber}</td>
                  <td className="p-3 border-b">{ticket.name}</td>
                  <td className="p-3 border-b">{ticket.service}</td>
                  <td className="p-3 border-b capitalize">{ticket.status}</td>
                  <td className="p-3 border-b">
                    {tellerNames[ticket.tellerId] || `Teller ${ticket.tellerId || "—"}`}
                  </td>
                  <td className="p-3 border-b">
                    {ticket.startTime
                      ? new Date(ticket.startTime).toLocaleTimeString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
