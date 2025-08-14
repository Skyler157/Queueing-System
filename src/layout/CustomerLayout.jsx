import React from "react";

export default function CustomerLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex flex-col items-center justify-center px-4 py-10">
      <div className="max-w-2xl w-full bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-indigo-700">Welcome to the Service Desk</h1>
          <p className="text-sm text-gray-500 mt-2">
            Please select a service to book your ticket.
          </p>
        </header>
        {children}
      </div>
    </div>
  );
}
