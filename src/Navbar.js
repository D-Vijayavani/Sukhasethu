

import React, { useState } from "react";
import { Link } from "react-router-dom";  // Ensure React Router is set up
import { FaHome, FaBriefcase, FaInfoCircle, FaPhone, FaCalculator, FaAlignRight } from "react-icons/fa";
import BmiCalculator from "./BmiCalculator"; // Ensure this component exists
import "./Navbar.css";

const Navbar = () => {
  const [showBmi, setShowBmi] = useState(false);
  

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top"> 
        
        <div className="container">
          <Link className="navbar-brand" to="/">SUKHA SETHU</Link>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/"><FaHome /> Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services"><FaBriefcase /> Planner </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about"><FaInfoCircle /> About Us</Link>
              </li>

              <li className="nav-item" onClick={() => setShowBmi(true)}>
                <Link className="nav-link" to="#"><FaCalculator /> BMI Calculator</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {showBmi && <BmiCalculator onClose={() => setShowBmi(false)} />}
    </div>
  );
};

export default Navbar;
