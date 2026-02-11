import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/machines">Machines</Link></li>
        <li><Link to="/maintenance">Maintenance</Link></li>
      </ul>
    </div>
  );
}

export default Navbar;
