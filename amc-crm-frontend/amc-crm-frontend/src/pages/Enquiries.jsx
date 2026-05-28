import { useEffect, useState } from "react";
import api from "../services/api";

function Enquiries() {

  // FORM STATES
  const [customerName, setCustomerName] = useState("");
  const [contact, setContact] = useState("");
  const [requirement, setRequirement] = useState("");

  // TABLE DATA
  const [enquiries, setEnquiries] = useState([]);

  // FETCH ENQUIRIES
  const fetchEnquiries = async () => {
    try {

      const response = await api.get("/enquiries");

      setEnquiries(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // CREATE ENQUIRY
  const createEnquiry = async (e) => {

    e.preventDefault();

    try {

      await api.post("/enquiries", {
        customerName,
        contact,
        requirement
      });

      // CLEAR FORM
      setCustomerName("");
      setContact("");
      setRequirement("");

      // REFRESH TABLE
      fetchEnquiries();

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <div>

      <h1>Enquiries</h1>

      <form onSubmit={createEnquiry} className="form-container">

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Contact"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <input
          type="text"
          placeholder="Requirement"
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
        />

        <button type="submit">
          Create Enquiry
        </button>

      </form>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Contact</th>
            <th>Requirement</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {enquiries.map((enquiry) => (

            <tr key={enquiry.id}>

              <td>{enquiry.id}</td>
              <td>{enquiry.customerName}</td>
              <td>{enquiry.contact}</td>
              <td>{enquiry.requirement}</td>
              <td>{enquiry.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Enquiries;