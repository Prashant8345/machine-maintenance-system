import React from "react";

function Dashboard({ totalMachines, totalTasks, pendingTasks, overdueTasks, completedTasks }) {
  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard Overview</h2>

        <div className="flex-row">
          <div className="card stat-card">
            <h3>Total Machines</h3>
            <h2>{totalMachines}</h2>
          </div>

          <div className="card stat-card">
            <h3>Total Tasks</h3>
            <h2>{totalTasks}</h2>
          </div>

          <div className="card stat-card">
            <h3>Pending Tasks</h3>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="card stat-card">
            <h3>Overdue Tasks</h3>
            <h2>{overdueTasks}</h2>
          </div>

          <div className="card stat-card">
            <h3>Completed Tasks</h3>
            <h2>{completedTasks}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
