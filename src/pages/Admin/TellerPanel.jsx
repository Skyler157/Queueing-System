import React, { useState } from "react";
import { useTickets } from "../../context/TicketContext";

const TellerPanel = () => {

  const [tellerId, setTellerId] = useState(1);


  const { tickets, updateTicketStatus } = useTickets();
  const [currentTicket, setCurrentTicket] = useState(null);

  const callNextTicket = () => {
    const nonCompletedTickets = tickets.filter(
      (t) => t.status !== "completed" && t.status !== "skipped"
    );

    if (nonCompletedTickets.length === 0) {
      setCurrentTicket(null);
      return;
    }

    if (!currentTicket) {
      const next = nonCompletedTickets[0];
      updateTicketStatus(next.ticketNumber, {
        status: "in_service",
        tellerId,
        startTime: Date.now(),
      });


      setCurrentTicket({ ...next, status: "in_service", tellerId });
    } else {
      const currentIndex = nonCompletedTickets.findIndex(
        (t) => t.ticketNumber === currentTicket.ticketNumber
      );
      const nextIndex = (currentIndex + 1) % nonCompletedTickets.length;
      const next = nonCompletedTickets[nextIndex];
      updateTicketStatus(next.ticketNumber, {
        status: "in_service",
        tellerId,
        startTime: Date.now(),
      });
      setCurrentTicket({ ...next, status: "in_service", tellerId });
    }
  };

  const completeTicket = () => {
    if (currentTicket) {
      updateTicketStatus(currentTicket.ticketNumber, { status: "completed" });
      setCurrentTicket(null);
    }
  };

  const skipTicket = () => {
    if (currentTicket) {
      updateTicketStatus(currentTicket.ticketNumber, { status: "skipped" });
      setCurrentTicket(null);
    }
  };

  const handleSelectTicket = (ticket) => {
    updateTicketStatus(ticket.ticketNumber, {
      status: "in_service",
      tellerId,
      startTime: Date.now(),
    });
    setCurrentTicket({ ...ticket, status: "in_service", tellerId });
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center space-x-4">
        <label className="text-lg font-semibold text-gray-700">
          Select Teller:
        </label>
        <select
          value={tellerId}
          onChange={(e) => setTellerId(parseInt(e.target.value))}
          className="bg-white border border-gray-300 text-gray-700 text-lg rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 px-4 py-2"
        >
          <option value={1}>Teller 1</option>
          <option value={2}>Teller 2</option>
          <option value={3}>Teller 3</option>
          <option value={4}>Teller 4</option>
        </select>
      </div>


      <h2 className="text-lg font-semibold mb-4">Teller Panel</h2>

      <div className="mb-4">
        {currentTicket ? (
          <div className="p-4 border rounded bg-indigo-50">
            <p className="text-lg font-bold">
              Now Serving: {currentTicket.ticketNumber}
            </p>
            <p className="text-sm text-gray-600">
              Service: {currentTicket.service}
            </p>
          </div>
        ) : (
          <p className="text-gray-500">
            No active ticket. Click below to call the next or select from the list.
          </p>
        )}
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={callNextTicket}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          Call Next
        </button>
        {currentTicket && (
          <>
            <button
              onClick={completeTicket}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              Complete
            </button>
            <button
              onClick={skipTicket}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              Skip
            </button>
          </>
        )}
      </div>

      <h3 className="text-md font-semibold mb-2">Ticket Queue</h3>
      <ul className="space-y-2">
        {tickets.map((ticket) => {
          const isSelected = currentTicket?.ticketNumber === ticket.ticketNumber;
          return (
            <li
              key={ticket.ticketNumber}
              onClick={() => handleSelectTicket(ticket)}
              className={`p-3 border rounded flex justify-between items-center cursor-pointer ${isSelected
                ? "bg-indigo-100 border-indigo-500"
                : ticket.status === "completed"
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
              </span>
              <span className="text-sm capitalize">{ticket.status}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TellerPanel;
