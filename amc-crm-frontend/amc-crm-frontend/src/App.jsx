import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./layout/Sidebar";
import Dashboard from "./pages/Dashboard";
import Enquiries from "./pages/Enquiries";
import Quotations from "./pages/Quotations";
import Customers from "./pages/Customers";
import Machines from "./pages/Machines";
import AMC from "./pages/AMC";
import ServiceReminders from "./pages/ServiceReminders";
import Services from "./pages/Services";
import Complaints from "./pages/Complaints";
import "./index.css";


function App() {
  return (
    <BrowserRouter>

      <div className="app-container">

        <Sidebar />

        <div className="main-content">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/enquiries" element={<Enquiries />} />
            <Route path="/quotations" element={<Quotations />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/machines" element={<Machines />} />
            <Route path="/amc" element={<AMC />} />
            <Route path="/servicereminders" element={<ServiceReminders />} />
            <Route path="/services" element={<Services/>} />
            <Route path="/complaints" element={<Complaints />} />
          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;