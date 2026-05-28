import { useEffect, useState } from "react";
import api from "../services/api";

function Customers() {

  const [customers, setCustomers] = useState([]);

  // FETCH CUSTOMERS
  const fetchCustomers = async () => {

    try {

      const response = await api.get("/customers");

      setCustomers(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div>

      <h1>Customers</h1>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Contact</th>
          </tr>
        </thead>

        <tbody>

          {customers.map((customer) => (

            <tr key={customer.id}>

              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.contact}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Customers;