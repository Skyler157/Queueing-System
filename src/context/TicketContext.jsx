import React, { createContext, useContext, useState } from "react";

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);

  const tellers = [1, 2, 3, 4];

  const updateTicketStatus = (ticketNumber, updates) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.ticketNumber === ticketNumber ? { ...t, ...updates } : t
      )
    );
  };

  const assignTicketToAvailableTeller = (ticket) => {
    const busyTellers = tickets
      .filter((t) => t.status === "in_service")
      .map((t) => t.tellerId);

    const availableTeller = tellers.find((id) => !busyTellers.includes(id));

    if (availableTeller) {
      const updates = {
        status: "in_service",
        tellerId: availableTeller,
        startTime: Date.now(),
      };
      updateTicketStatus(ticket.ticketNumber, updates);
    }
  };

  const addTicket = (ticket) => {
    const newTicket = {
      ...ticket,
      status: "pending",
    };

    setTickets((prev) => {
      const updated = [...prev, newTicket];
      
      setTimeout(() => {
        assignTicketToAvailableTeller(newTicket);
      }, 100);

      return updated;
    });
  };

  return (
    <TicketContext.Provider
      value={{ tickets, addTicket, updateTicketStatus }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => useContext(TicketContext);
