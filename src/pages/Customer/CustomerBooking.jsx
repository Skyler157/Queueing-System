import React, { useState } from "react";
import { useTickets } from "../../context/TicketContext";

const services = [
  "Pay Fees",
  "Balance Enquiry",
  "Loan Request",
  "Account Opening",
  "Card Collection",
  "Service Cancellation",
];

export default function CustomerBooking() {
  const { addTicket } = useTickets();
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !service) return;

    const ticketNumber = `T${Math.floor(1000 + Math.random() * 9000)}`;
    const assignedTeller = Math.floor(Math.random() * 4) + 1;

    const newTicket = {
      name,
      service,
      ticketNumber,
      tellerId: assignedTeller,
      status: "in_service",
      startTime: Date.now(),
    };

    addTicket(newTicket);

    setTimeout(() => {
      setConfirmation(newTicket);
      setShowPopup(true);
    }, 300);

    setName("");
    setService("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-xl p-8 space-y-6 relative">
        <h1 className="text-2xl font-bold text-center text-indigo-700">
          Book a Service Ticket
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Your Name
            </label>
            <input
              type="text"
              className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Select Service
            </label>
            <select
              className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option value="">-- Choose a service --</option>
              {services.map((srv) => (
                <option key={srv} value={srv}>
                  {srv}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-md transition"
          >
            Book Ticket
          </button>
        </form>

        {/* Confirmation Popup */}
        {showPopup && confirmation && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md text-center">
              <h2 className="text-xl font-bold text-green-700 mb-2">
                Ticket Confirmed
              </h2>
              <p className="text-gray-700 mb-1">
                Dear <span className="font-semibold">{confirmation.name}</span>,
              </p>
              <p className="text-gray-700">
                You have been assigned ticket{" "}
                <span className="font-bold text-indigo-700">
                  {confirmation.ticketNumber}
                </span>
                .
              </p>
              <p className="text-gray-700 mb-4">
                Please proceed to{" "}
                <span className="font-bold text-indigo-700">
                  Teller {confirmation.tellerId}
                </span>
                .
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
