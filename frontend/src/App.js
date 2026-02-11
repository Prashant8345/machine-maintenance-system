import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";

import "./styles.css";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import Machines from "./pages/Machines";
import Maintenance from "./pages/Maintenance";

function App() {
  const [machines, setMachines] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [totalMachines, setTotalMachines] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [overdueTasks, setOverdueTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);

  const fetchMachines = async () => {
    const res = await axios.get("http://localhost:5001/api/machines");
    setMachines(res.data);
    setTotalMachines(res.data.length);
  };

  const fetchUpcomingTasks = async () => {
    const res = await axios.get("http://localhost:5002/api/maintenance/upcoming");
    setTasks(res.data);

    const allTasks = res.data;
    setTotalTasks(allTasks.length);

    const pending = allTasks.filter((t) => t.status === "PENDING").length;
    const overdue = allTasks.filter((t) => t.status === "OVERDUE").length;
    const completed = allTasks.filter((t) => t.status === "COMPLETED").length;

    setPendingTasks(pending);
    setOverdueTasks(overdue);
    setCompletedTasks(completed);
  };

  useEffect(() => {
    fetchMachines();
    fetchUpcomingTasks();
  }, []);

  return (
    <Router>
      <Header />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              totalMachines={totalMachines}
              totalTasks={totalTasks}
              pendingTasks={pendingTasks}
              overdueTasks={overdueTasks}
              completedTasks={completedTasks}
            />
          }
        />

        <Route
          path="/machines"
          element={
            <Machines
              machines={machines}
              fetchMachines={fetchMachines}
              fetchUpcomingTasks={fetchUpcomingTasks}
            />
          }
        />

        <Route
          path="/maintenance"
          element={
            <Maintenance
              machines={machines}
              tasks={tasks}
              fetchUpcomingTasks={fetchUpcomingTasks}
            />
          }
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
