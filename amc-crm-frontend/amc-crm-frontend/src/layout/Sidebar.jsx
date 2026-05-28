import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>AMC CRM</h2>

      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/enquiries">Enquiries</Link></li>
        <li><Link to="/quotations">Quotations</Link></li>
        <li><Link to="/customers">Customers</Link></li>
        <li><Link to="/machines">Machines</Link></li>
        <li><Link to="/amc">AMC</Link></li>
        <li><Link to="/servicereminders">Service Reminders</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/complaints">Complaints</Link></li>
      </ul>

    </div>
  );
}

export default Sidebar;