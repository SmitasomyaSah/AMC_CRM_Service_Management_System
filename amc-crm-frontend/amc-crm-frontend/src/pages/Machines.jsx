import { useEffect, useState } from "react";
import api from "../services/api";

function Machines() {

  const [customers, setCustomers] = useState([]);
  const [machines, setMachines] = useState([]);

  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [machineName, setMachineName] = useState("");
  //const [modelNumber, setModelNumber] = useState("");
  const [serialNumber, setSerialNumber] = useState("");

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

  // CREATE MACHINE
  const createMachine = async (e) => {

    e.preventDefault();

    try {

      await api.post(`/machines/${selectedCustomer}`, {

        machineName,
        //modelNumber,
        serialNumber

      });

      setMachineName("");
      //setModelNumber("");
      setSerialNumber("");

      fetchMachines();

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {

    fetchCustomers();
    fetchMachines();

  }, []);

  return (
    <div>

      <h1>Machines</h1>

      <form onSubmit={createMachine} className="form-container">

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

        <input
          type="text"
          placeholder="Machine Name"
          value={machineName}
          onChange={(e) => setMachineName(e.target.value)}
        />

        {/*<input
          type="text"
          placeholder="Model Number"
          value={modelNumber}
          onChange={(e) => setModelNumber(e.target.value)}
        />*/}

        <input
          type="text"
          placeholder="Serial Number"
          value={serialNumber}
          onChange={(e) => setSerialNumber(e.target.value)}
        />

        <button type="submit">
          Add Machine
        </button>

      </form>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Machine</th>
            {/*<th>Model</th>*/}
            <th>Serial</th>
          </tr>

        </thead>

        <tbody>

          {machines.map((machine) => (

            <tr key={machine.id}>

              <td>{machine.id}</td>
              <td>{machine.customer.name}</td>
              <td>{machine.machineName}</td>
              {/*<td>{machine.modelNumber}</td>*/}
              <td>{machine.serialNumber}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Machines;