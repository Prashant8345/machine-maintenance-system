import React, { useState } from "react";
import axios from "axios";

function Machines({ machines, fetchMachines, fetchUpcomingTasks }) {
  const [machineName, setMachineName] = useState("");
  const [machineType, setMachineType] = useState("");
  const [machineLocation, setMachineLocation] = useState("");
  const [machineStatus, setMachineStatus] = useState("ACTIVE");

  const addMachine = async (e) => {
    e.preventDefault();

    if (!machineName || !machineType || !machineLocation) {
      alert("Please fill all machine fields!");
      return;
    }

    await axios.post("http://localhost:5001/api/machines", {
      machine_name: machineName,
      machine_type: machineType,
      location: machineLocation,
      status: machineStatus
    });

    setMachineName("");
    setMachineType("");
    setMachineLocation("");
    setMachineStatus("ACTIVE");

    fetchMachines();
  };

  const deleteMachine = async (id) => {
    if (!window.confirm("Are you sure you want to delete this machine?")) return;

    await axios.delete(`http://localhost:5001/api/machines/${id}`);
    fetchMachines();
    fetchUpcomingTasks();
  };

  const updateMachineStatus = async (id, newStatus) => {
    await axios.put(`http://localhost:5001/api/machines/${id}/status`, {
      status: newStatus
    });

    fetchMachines();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Machine</h2>

        <form onSubmit={addMachine}>
          <input
            type="text"
            placeholder="Machine Name"
            value={machineName}
            onChange={(e) => setMachineName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Machine Type"
            value={machineType}
            onChange={(e) => setMachineType(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={machineLocation}
            onChange={(e) => setMachineLocation(e.target.value)}
          />

          <select value={machineStatus} onChange={(e) => setMachineStatus(e.target.value)}>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
            <option value="UNDER_MAINTENANCE">UNDER_MAINTENANCE</option>
          </select>

          <button className="btn btn-primary" type="submit">
            Add Machine
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Machines List</h2>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Machine Name</th>
              <th>Type</th>
              <th>Location</th>
              <th>Status</th>
              <th>Update</th>
              <th>Remove</th>
            </tr>
          </thead>

          <tbody>
            {machines.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.machine_name}</td>
                <td>{m.machine_type}</td>
                <td>{m.location}</td>
                <td>{m.status}</td>

                <td>
                  <select value={m.status} onChange={(e) => updateMachineStatus(m.id, e.target.value)}>
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                    <option value="UNDER_MAINTENANCE">UNDER_MAINTENANCE</option>
                  </select>
                </td>

                <td>
                  <button className="btn btn-danger" onClick={() => deleteMachine(m.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {machines.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No machines found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Machines;
