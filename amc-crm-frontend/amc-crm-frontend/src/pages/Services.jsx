import { useEffect, useState } from "react";
import api from "../services/api";

function Services() {

  const [amcs, setAmcs] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [services, setServices] = useState([]);

  const [selectedAMC, setSelectedAMC] = useState("");
  const [selectedTechnician, setSelectedTechnician] = useState("");
  const [description, setDescription] = useState("");

  // FETCH AMCS
  const fetchAMCs = async () => {

    try {

      const response = await api.get("/amc");

      setAmcs(response.data);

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

  // FETCH SERVICES
  const fetchServices = async () => {

    try {

      const response = await api.get("/services");

      setServices(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  // CREATE SERVICE
  const createService = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        `/services/${selectedAMC}/${selectedTechnician}`,
        {
          description
        }
      );

      setDescription("");

      fetchServices();

    } catch (error) {
      console.error(error);
    }
  };

  // COMPLETE SERVICE
  const completeService = async (serviceId) => {

    try {

      await api.put(`/services/${serviceId}/complete`);

      fetchServices();
      fetchAMCs();

    } catch (error) {
      console.error(error);
    }
  };

  // AUTO LOAD
  useEffect(() => {

    fetchAMCs();
    fetchTechnicians();
    fetchServices();

  }, []);

  return (
    <div>

      <h1>Service Management</h1>

      <form onSubmit={createService} className="form-container">

        <select
          value={selectedAMC}
          onChange={(e) => setSelectedAMC(e.target.value)}
        >

          <option value="">Select AMC</option>

          {amcs.map((amc) => (

            <option key={amc.id} value={amc.id}>
              {amc.machine?.machineName} - {amc.machine?.customer?.name}
            </option>

          ))}

        </select>

        <select
          value={selectedTechnician}
          onChange={(e) => setSelectedTechnician(e.target.value)}
        >

          <option value="">Select Technician</option>

          {technicians.map((tech) => (

            <option key={tech.id} value={tech.id}>
              {tech.name}
            </option>

          ))}

        </select>

        <input
          type="text"
          placeholder="Service Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          Create Service
        </button>

      </form>

      <table>

        <thead>

          <tr>
            <th>Customer</th>
            <th>Machine</th>
            <th>Technician</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {services.map((service) => (

            <tr key={service.id}>

              <td>{service.amc?.machine?.customer?.name}</td>

              <td>{service.amc?.machine?.machineName}</td>

              <td>{service.technician?.name}</td>

              <td>{service.status}</td>

              <td>

                {service.status === "PENDING" && (

                  <button
                    onClick={() => completeService(service.id)}
                  >
                    Complete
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

export default Services;