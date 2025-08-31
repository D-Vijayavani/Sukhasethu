


import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { FaBriefcase,FaCalculator,FaHome,FaInfoCircle } from "react-icons/fa";
import './BmiCalculator.css';

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="container mt-5 pt-5">
        <div className="row">
          <div className="col-lg-6 d-flex justify-content-center">
            <BMICalculator />
          </div>
          <div className="col-lg-6 d-flex justify-content-center">
            <BloodPressureCalculator />
          </div>
        </div>
      </div>
      <LoginModal />
    </div>
  );
};

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
    <div className="container">
      <a className="navbar-brand" href="#">SUKHA SETHU</a>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link" href="/"><FaHome/>Home</a></li>
          <li className="nav-item"><a className="nav-link" href="/services"><FaBriefcase/>Planner</a></li>
          <li className="nav-item"><a className="nav-link" href="/about"><FaInfoCircle />About Us</a></li>
          <li className="nav-item"><a className="nav-link" href="#"><FaCalculator />BMI Calculator</a></li>
          <li className="nav-item"><a className="nav-link" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a></li>
        </ul>
      </div>
    </div>
  </nav>
);

const BMICalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (weight && height) {
      const heightInMeters = height / 100;
      const bmiValue = weight / (heightInMeters * heightInMeters);
      setBmi(bmiValue.toFixed(2));

      if (bmiValue < 18.5) setStatus("Underweight");
      else if (bmiValue < 24.9) setStatus("Normal weight");
      else if (bmiValue < 29.9) setStatus("Overweight");
      else setStatus("Obese");
    }
  };

  return (
    <div className="calculator border rounded w-100" style={{ maxWidth: "400px",backgroundColor:"white",padding:"20px" }}>
      <h4 className="calculator-title">BMI Calculator</h4>
      <input type="number" placeholder="Weight (kg)" className="form-control mb-2" value={weight} onChange={(e) => setWeight(e.target.value)} />
      <input type="number" placeholder="Height (cm)" className="form-control mb-2" value={height} onChange={(e) => setHeight(e.target.value)} />
      <button className="btn btn-primary w-100" onClick={calculateBMI}>Calculate</button>
      {bmi && (
        <div className="mt-3">
          <p><strong>Your BMI:</strong> {bmi}</p>
          <p><strong>Status:</strong> {status}</p>
        </div>
      )}
    </div>
  );
};

const BloodPressureCalculator = () => {
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [bp, setBp] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBP = () => {
    if (systolic && diastolic) {
      const sys = parseInt(systolic);
      const dia = parseInt(diastolic);
      setBp(`${sys} / ${dia}`);

      if (sys < 90 || dia < 60) setStatus("Low Blood Pressure");
      else if (sys < 120 && dia < 80) setStatus("Normal");
      else if ((sys >= 120 && sys < 130) && dia < 80) setStatus("Elevated");
      else if ((sys >= 130 && sys < 140) || (dia >= 80 && dia < 90)) setStatus("High BP (Stage 1)");
      else if (sys >= 140 || dia >= 90) setStatus("High BP (Stage 2)");
      else setStatus("Hypertensive Crisis");
    }
  };

  return (
    <div className="calculator border rounded w-100" style={{ maxWidth: "400px",backgroundColor:"white",padding:"20px" }}>
      <h4 className="calculator-title">Blood Pressure Calculator</h4>
      <input type="number" placeholder="Systolic (mmHg)" className="form-control mb-2" value={systolic} onChange={(e) => setSystolic(e.target.value)} />
      <input type="number" placeholder="Diastolic (mmHg)" className="form-control mb-2" value={diastolic} onChange={(e) => setDiastolic(e.target.value)} />
      <button className="btn btn-primary w-100" onClick={calculateBP}>Calculate</button>
      {bp && (
        <div className="mt-3">
          <p><strong>Your BP:</strong> {bp}</p>
          <p><strong>Status:</strong> {status}</p>
        </div>
      )}
    </div>
  );
};

const LoginModal = () => (
  <div className="modal fade" id="loginModal" tabIndex="-1">
    <div className="modal-dialog">
      <div className="modal-content p-3">
        <h5 className="modal-title">Login</h5>
        <input type="text" placeholder="Username" className="form-control mb-2" />
        <input type="password" placeholder="Password" className="form-control mb-2" />
        <button className="btn btn-primary w-100">Login</button>
      </div>
    </div>
  </div>
);

export default App;
