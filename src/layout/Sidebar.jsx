import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const SidebarLink = ({ icon, label, to, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active
        ? "bg-indigo-600 text-white font-medium shadow-md"
        : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
    }`}
  >
    <div className={`p-2 rounded-lg ${active ? "bg-white/20" : "bg-indigo-100 text-indigo-600"}`}>
      {icon}
    </div>
    <span className="text-sm">{label}</span>
    {active && <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />}
  </Link>
);

const navLinks = [
  
  {
    label: "Book Service",
    to: "/book-service",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M8 2v4M12 2v4M16 2v4M4 6h16v14H4zM8 10h6M8 14h8M8 18h5" />
      </svg>
    ),
  },
  {
    label: "Teller Panel",
    to: "/teller-panel",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87" />
        <circle cx="9" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "Queue Monitor",
    to: "/queue-monitor",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
  },
  {
  label: "Reports",
  to: "/reports",
  icon: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 4a1 1 0 0 1 1-1h5l2 2h8a1 1 0 0 1 1 1v2M3 8h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
    </svg>
  ),
}

];

const Sidebar = () => {
  const location = useLocation();
  const [activePath, setActivePath] = useState(location.pathname);

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

  return (
    <aside className="w-72 h-screen flex flex-col bg-white border-r border-gray-100 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-center py-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <svg
              className="w-6 h-6 text-indigo-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 11h18M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2" />
              <circle cx="12" cy="15" r="2" />
            </svg>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Queue System
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
        
        {navLinks.map(({ label, to, icon }) => (
          <SidebarLink key={to} icon={icon} label={label} to={to} active={activePath === to} />
        ))}
      </nav>

      
    </aside>
  );
};

export default Sidebar;
