import { useState, useEffect } from "react";
import { useTickets } from "../../context/TicketContext";

const services = [
  { code: "PF001", name: "Pay Fees", department: "Accounts" },
  { code: "BE002", name: "Balance Enquiry", department: "Customer Service" },
  { code: "LR003", name: "Loan Request", department: "Loans Department" },
  { code: "NA004", name: "New Account Opening", department: "Accounts" },
  { code: "CC005", name: "Card Collection", department: "Front Desk" },
];

const generateTicket = (serviceCode) => {
  const prefix = serviceCode.slice(0, 2).toUpperCase();
  const number = Math.floor(100 + Math.random() * 900);
  return `${prefix}${number}`;
};

export default function BookService() {
  const [formData, setFormData] = useState({ name: "", service: "" });
  const [ticket, setTicket] = useState(null);
  const [assignedTeller, setAssignedTeller] = useState(null);
  const { addTicket, tickets } = useTickets();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.service) return;

    const ticketNumber = generateTicket(formData.service);
    const selectedService = services.find((s) => s.code === formData.service);

    const newTicket = {
      id: Date.now(),
      name: formData.name,
      service: selectedService?.name,
      department: selectedService?.department,
      code: formData.service,
      ticketNumber,
      status: "pending",
      createdAt: new Date(),
    };

    addTicket(newTicket);
    setTicket(newTicket);
    setAssignedTeller(null);
    setFormData({ name: "", service: "" });
  };

  useEffect(() => {
    if (!ticket) return;

    const interval = setInterval(() => {
      const updated = tickets.find((t) => t.ticketNumber === ticket.ticketNumber);
      if (updated?.status === "in_service" && updated?.tellerId) {
        setAssignedTeller(updated.tellerId);
        clearInterval(interval); 
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [ticket, tickets]);

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Book a Service</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 space-y-5 border border-gray-100"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Service</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">-- Select a service --</option>
            {services.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name} ({s.department})
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
        >
          Book Ticket
        </button>
      </form>

      {ticket && (
        <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-md text-green-700 shadow-sm">
          <h3 className="text-lg font-semibold mb-1">Ticket Booked Successfully!</h3>
          <p>
            <span className="font-medium">Name:</span> {ticket.name}
          </p>
          <p>
            <span className="font-medium">Ticket Number:</span>{" "}
            <span className="text-lg font-bold">{ticket.ticketNumber}</span>
          </p>
          <p className="text-sm mt-2 text-gray-600">
            Please wait to be called...
          </p>

          {assignedTeller && (
            <div className="mt-4 text-indigo-800 font-semibold text-lg">
              Please proceed to Teller {assignedTeller}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
