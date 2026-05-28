import { useEffect, useState } from "react";
import api from "../services/api";

function Complaints() {

  const [customers, setCustomers] = useState([]);
  const [machines, setMachines] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [complaints, setComplaints] = useState([]);

  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedMachine, setSelectedMachine] = useState("");
  const [description, setDescription] = useState("");

  const [selectedTechnician, setSelectedTechnician] = useState({});

  // FETCH CUSTOMERS
  const fetchCustomers = async () => {

    try {

      const response = await api.get("/customers");

      setCustomers(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // FETCH MACHINES
  const fetchMachines = async () => {

    try {

      const response = await api.get("/machines");

      setMachines(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // FETCH TECHNICIANS
  const fetchTechnicians = async () => {

    try {

      const response = await api.get("/auth/technicians");

      setTechnicians(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // FETCH COMPLAINTS
  const fetchComplaints = async () => {

    try {

      const response = await api.get("/complaints");

      setComplaints(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // CREATE COMPLAINT
  const createComplaint = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        `/complaints/${selectedMachine}?description=${description}`
      );

      setDescription("");

      fetchComplaints();

    } catch (error) {
      console.error(error);
    }
  };

  // ASSIGN TECHNICIAN
  const assignTechnician = async (complaintId) => {

    const technicianId = selectedTechnician[complaintId];

    if(!technicianId){
      alert("Select technician first");
      return;
    }

    try {

      await api.put(
        `/complaints/${complaintId}/assign/${technicianId}`
      );

      fetchComplaints();

    } catch (error) {
      console.error(error);
    }
  };

  // RESOLVE COMPLAINT
  const resolveComplaint = async (complaintId) => {

    try {

      await api.put(`/complaints/${complaintId}/resolve`);

      fetchComplaints();

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {

    fetchCustomers();
    fetchMachines();
    fetchTechnicians();
    fetchComplaints();

  }, []);

  return (
    <div>

      <h1>Complaint Management</h1>

      <form onSubmit={createComplaint} className="form-container">

        <select
          value={selectedCustomer}
          onChange={(e) => setSelectedCustomer(e.target.value)}
        >

          <option value="">Select Customer</option>

          {customers.map((customer) => (

            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>

          ))}

        </select>

        <select
          value={selectedMachine}
          onChange={(e) => setSelectedMachine(e.target.value)}
        >

          <option value="">Select Machine</option>

          {machines.map((machine) => (

            <option key={machine.id} value={machine.id}>
              {machine.machineName}
            </option>

          ))}

        </select>

        <input
          type="text"
          placeholder="Complaint Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          Create Complaint
        </button>

      </form>

      <table>

        <thead>

          <tr>
            <th>Customer</th>
            <th>Machine</th>
            <th>Technician</th>
            <th>Status</th>
            <th>Assign</th>
            <th>Resolve</th>
          </tr>

        </thead>

        <tbody>

          {complaints.map((complaint) => (

            <tr key={complaint.id}>

              <td>{complaint.customer?.name}</td>

              <td>{complaint.machine?.machineName}</td>

              <td>{complaint.technician?.name || "Not Assigned"}</td>

              <td>{complaint.status}</td>

              <td>

                {complaint.technician == null && (

                  <>
                    <select
                      onChange={(e) =>
                        setSelectedTechnician({
                          ...selectedTechnician,
                          [complaint.id]: e.target.value
                        })
                      }
                    >

                      <option value="">Select Technician</option>

                      {technicians.map((tech) => (

                        <option key={tech.id} value={tech.id}>
                          {tech.name}
                        </option>

                      ))}

                    </select>

                    <button
                      onClick={() => assignTechnician(complaint.id)}
                    >
                      Assign
                    </button>

                  </>

                )}

              </td>

              <td>

                {complaint.status !== "RESOLVED" && (

                  <button
                    onClick={() => resolveComplaint(complaint.id)}
                  >
                    Resolve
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

export default Complaints;