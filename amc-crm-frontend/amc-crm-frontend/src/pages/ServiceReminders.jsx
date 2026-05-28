import { useEffect, useState } from "react";
import api from "../services/api";

function ServiceReminders() {

  const [services, setServices] = useState([]);

  // FETCH UPCOMING SERVICES
  const fetchUpcomingServices = async () => {

    try {

      const response = await api.get("/services/upcoming");

      setServices(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {

    fetchUpcomingServices();

  }, []);

  return (
    <div>

      <h1>Upcoming Services</h1>

      <table>

        <thead>

          <tr>
            <th>Customer</th>
            <th>Machine</th>
            <th>Next Service Date</th>
            <th>AMC End Date</th>
          </tr>

        </thead>

        <tbody>

          {services.map((amc) => (

            <tr key={amc.id}>

              <td>{amc.machine?.customer?.name}</td>

              <td>{amc.machine?.machineName}</td>

              <td>{amc.nextServiceDate}</td>

              <td>{amc.endDate}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ServiceReminders;