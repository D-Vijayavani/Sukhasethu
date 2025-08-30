

import React, { useState } from "react";
import { Routes, Route,useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import HomePage from "./home";
import LoginPage from "./login";
import PredictionForm from "./components/PredictionForm";
import RasaBot from "./components/RasaBot"; 
import ErrorBoundary from "./ErrorBoundary";
import AboutPage from "./about"; 
import { FaHeartbeat } from "react-icons/fa";
import "./ChatButton.css";

function App() {
  const [showChatbot, setShowChatbot] = useState(false);
  const navigate = useNavigate();

  const handleCloseChatbot = () => {
    console.log("Closing chatbot");
    setShowChatbot(false);
  };

  const toggleChatbot = () => {
    setShowChatbot(prevState => !prevState);
  };
  
  
  const handleRedirect = () => {
    navigate("/login");
  };


  return (
    <div>
      <Navbar />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/services" element={<PredictionForm />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </ErrorBoundary>

      {!showChatbot && (
        <button 
          onClick={toggleChatbot} 
          className="chat-toggle-button"
          aria-label="Open chat assistant"
        >
          <FaHeartbeat className="robot-icon" />
        </button>
      )}

      {showChatbot && (
        <RasaBot 
          onClose={handleCloseChatbot} 
        />
      )}
      
    </div>
  );
}

export default App;