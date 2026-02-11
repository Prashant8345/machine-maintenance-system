import React, { useState } from "react";
import axios from "axios";

function Maintenance({ machines, tasks, fetchUpcomingTasks }) {
  const [selectedMachineId, setSelectedMachineId] = useState("");
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");

  const scheduleTask = async (e) => {
    e.preventDefault();

    if (!selectedMachineId || !taskName || !scheduledDate) {
      alert("Please fill required task fields!");
      return;
    }

    await axios.post("http://localhost:5002/api/maintenance/task", {
      machine_id: selectedMachineId,
      task_name: taskName,
      description: taskDescription,
      scheduled_date: scheduledDate,
      status: "PENDING"
    });

    setSelectedMachineId("");
    setTaskName("");
    setTaskDescription("");
    setScheduledDate("");

    fetchUpcomingTasks();
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    await axios.put(`http://localhost:5002/api/maintenance/task/${taskId}/status`, {
      status: newStatus
    });

    fetchUpcomingTasks();
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    await axios.delete(`http://localhost:5002/api/maintenance/task/${taskId}`);
    fetchUpcomingTasks();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Schedule Maintenance Task</h2>

        <form onSubmit={scheduleTask}>
          <select value={selectedMachineId} onChange={(e) => setSelectedMachineId(e.target.value)}>
            <option value="">Select Machine</option>
            {machines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.machine_name} (ID: {m.id})
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Task Name"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Task Description"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
          />

          <input
            type="date"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
          />

          <button className="btn btn-primary" type="submit">
            Schedule Task
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Upcoming Maintenance Tasks</h2>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Machine ID</th>
              <th>Task</th>
              <th>Description</th>
              <th>Date</th>
              <th>Status</th>
              <th>Update</th>
              <th>Remove</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.machine_id}</td>
                <td>{t.task_name}</td>
                <td>{t.description}</td>
                <td>{t.scheduled_date}</td>
                <td>{t.status}</td>

                <td>
                  <select value={t.status} onChange={(e) => updateTaskStatus(t.id, e.target.value)}>
                    <option value="PENDING">PENDING</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="OVERDUE">OVERDUE</option>
                  </select>
                </td>

                <td>
                  <button className="btn btn-danger" onClick={() => deleteTask(t.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {tasks.length === 0 && (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No maintenance tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Maintenance;
