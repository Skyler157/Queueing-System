import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import BookService from "./pages/Admin/BookService";
import TellerPanel from "./pages/Admin/TellerPanel";
import QueueMonitor from "./pages/Admin/QueueMonitor";
import Reports from "./pages/Admin/Reports";
import Customers from "./pages/Customer/Customers";
import { TicketProvider } from "./context/TicketContext";


function App() {
  return (
    <TicketProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="book-service" element={<BookService />} />
            <Route path="teller-panel" element={<TellerPanel />} />
            <Route path="queue-monitor" element={<QueueMonitor />} />
            <Route path="reports" element={<Reports />} />
            </Route>
            
            <Route path="/customerbooking" element={<Customers />} />  
        </Routes>
      </Router>
    </TicketProvider>
  );
}

export default App;
