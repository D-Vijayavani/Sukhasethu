
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PostSurgeryPlan.css';  // Importing the CSS file

const PostSurgeryPlan = () => {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleClick = (index) => {
    setSelected(index);
  };
  const goToLogin = () => {
    navigate('/login'); // This will redirect to the login page
  };

  return (
  <div className='full-page-wrapper'>
    <div className="container">
      <div className="image-container">
        
        {/* Feature 1 */}
        <div
          className={`image-card ${selected === 0 ? 'active' : ''}`}
          onClick={() => handleClick(0)}
        >
          <img
            src="https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=600"
            alt="Nutrition"
            className="image"
          />
          <h3>Nutrition</h3>
          <p>Personalized recovery plan for your surgery type.</p>
        </div>

        {/* Feature 2 */}
        <div
          className={`image-card ${selected === 1 ? 'active' : ''}`}
          onClick={() => handleClick(1)}
        >
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600"
            alt="Exercise"
            className="image"
          />
          <h3>Exercise</h3>
          <p>Customized exercises and diet for optimal recovery.</p>
        </div>

        {/* Feature 3 */}
        <div
          className={`image-card ${selected === 2 ? 'active' : ''}`}
          onClick={() => handleClick(2)}
        >
          <img
            src="https://plus.unsplash.com/premium_photo-1677094310956-7f88ae5f5c6b?q=80&w=600"
            alt="Chatbot"
            className="image"
          />
          <h3>Chatbot</h3>
          <p>Effective recovery guidance for a speedy healing process.</p>
        </div>

      </div>
      </div>

      <div className="cta">
        {/* <button className="cta-button">Get Your Plan Now</button> */}
        <button className="cta-button" onClick={goToLogin}>Get Your Plan Now</button>
      </div>
    </div>
  );
};

export default PostSurgeryPlan;
