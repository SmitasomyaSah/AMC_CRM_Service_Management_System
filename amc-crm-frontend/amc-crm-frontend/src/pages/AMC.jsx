import { useEffect, useState } from "react";
import api from "../services/api";

function AMC() {

  const [machines, setMachines] = useState([]);
  const [amcs, setAmcs] = useState([]);

  const [selectedMachine, setSelectedMachine] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [serviceFrequency, setServiceFrequency] = useState("");

  // FETCH MACHINES
  const fetchMachines = async () => {

    try {

      const response = await api.get("/machines");

      setMachines(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // FETCH AMC
  const fetchAMC = async () => {

    try {

      const response = await api.get("/amc");

      setAmcs(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // CREATE AMC
  const createAMC = async (e) => {

    e.preventDefault();

    try {

      await api.post(`/amc/${selectedMachine}`, {

        startDate,
        endDate,
        serviceFrequency

      });

      setStartDate("");
      setEndDate("");
      setServiceFrequency("");

      fetchAMC();

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {

    fetchMachines();
    fetchAMC();

  }, []);

  return (
    <div>

      <h1>AMC Management</h1>

      <form onSubmit={createAMC} className="form-container">

        <select
          value={selectedMachine}
          onChange={(e) => setSelectedMachine(e.target.value)}
        >

          <option value="">Select Machine</option>

          {machines.map((machine) => (

            <option key={machine.id} value={machine.id}>
              {machine.machineName} - {machine.customer.name}
            </option>

          ))}

        </select>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Service Frequency (Months)"
          value={serviceFrequency}
          onChange={(e) => setServiceFrequency(e.target.value)}
        />

        <button type="submit">
          Create AMC
        </button>

      </form>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Machine</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Frequency</th>
            <th>Next Service</th>
          </tr>

        </thead>

        <tbody>

          {amcs.map((amc) => (

            <tr key={amc.id}>

              <td>{amc.id}</td>

              <td>{amc.machine?.customer?.name}</td>

              <td>{amc.machine?.machineName}</td>

              <td>{amc.startDate}</td>

              <td>{amc.endDate}</td>

              <td>{amc.serviceFrequency} Months</td>

              <td>{amc.nextServiceDate}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AMC;