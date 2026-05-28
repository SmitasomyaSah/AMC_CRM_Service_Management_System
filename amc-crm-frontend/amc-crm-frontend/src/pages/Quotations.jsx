import { useEffect, useState } from "react";
import api from "../services/api";

function Quotations() {

  const [enquiries, setEnquiries] = useState([]);
  const [quotations, setQuotations] = useState([]);

  const [selectedEnquiry, setSelectedEnquiry] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("SENT");

  // FETCH ENQUIRIES
  const fetchEnquiries = async () => {
    try {

      const response = await api.get("/enquiries");

      setEnquiries(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // FETCH QUOTATIONS
  const fetchQuotations = async () => {
    try {

      const response = await api.get("/quotations");

      setQuotations(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // CREATE QUOTATION
  const createQuotation = async (e) => {

    e.preventDefault();

    try {

      await api.post(`/quotations/${selectedEnquiry}`, {
        amount,
        status
      });

      setAmount("");
      setStatus("SENT");

      fetchQuotations();

    } catch (error) {
      console.error(error);
    }
  };

  //ACCEPT QUOTATION
  const acceptQuotation = async (quotationId) => {

  try {

    await api.put(
      `/quotations/${quotationId}/status?status=ACCEPTED`
    );

    // REFRESH TABLE
    fetchQuotations();

  } catch (error) {
    console.error(error);
  }
};

  // AUTO LOAD
  useEffect(() => {
    fetchEnquiries();
    fetchQuotations();
  }, []);

  return (
    <div>

      <h1>Quotations</h1>

      <form onSubmit={createQuotation} className="form-container">

        <select
          value={selectedEnquiry}
          onChange={(e) => setSelectedEnquiry(e.target.value)}
        >

          <option value="">Select Enquiry</option>

          {enquiries.map((enquiry) => (
            <option key={enquiry.id} value={enquiry.id}>
              {enquiry.customerName}
            </option>
          ))}

        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="SENT">SENT</option>
          <option value="ACCEPTED">ACCEPTED</option>
          <option value="REJECTED">REJECTED</option>
        </select>

        <button type="submit">
          Create Quotation
        </button>

      </form>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {quotations.map((quotation) => (

            <tr key={quotation.id}>

              <td>{quotation.id}</td>
              <td>{quotation.enquiry.customerName}</td>
              <td>{quotation.amount}</td>
              <td>{quotation.status}</td>
              <td>
                {quotation.status === "SENT" && (
                    <button
                    onClick={() => acceptQuotation(quotation.id)}
                    >
                    Accept
                    </button>
                )}
                </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Quotations;