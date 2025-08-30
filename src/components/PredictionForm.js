

import "./prediction.css";
import React, { useState } from 'react';
import axios from 'axios';

const PredictionForm = () => {
  const [condition, setCondition] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dietAnimation, setDietAnimation] = useState(null);
  const [exerciseAnimation, setExerciseAnimation] = useState(null);

  const GIPHY_API_KEY = 'YiGmh0J8U41UY26VgXidX8ewjsPZbrZj';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError('');
    setDietAnimation(null);
    setExerciseAnimation(null);
    setLoading(true);

    const payload = { condition, weight, age };
    console.log("Sending payload:", payload);

    try {
      const res = await axios.post('http://localhost:5001/predict', payload, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: false,
      });

      console.log("Response received:", res.data);
      setResult(res.data);

      fetchGiphyAnimations(res.data.diet, res.data.exercise);
    } catch (err) {
      console.error("Prediction error:", err);
      if (err.response) {
        setError(err.response.data.error || `Prediction failed with status: ${err.response.status}`);
      } else if (err.request) {
        setError('No response from server. Is it running?');
      } else {
        setError('Error setting up request: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchGiphyAnimations = async (dietName, exerciseName) => {
    try {
      console.log("Raw diet name:", dietName);
      console.log("Raw exercise name:", exerciseName);

      const safeDietName = String(dietName).split(" ").slice(0, 5).join(" ");
      const safeExerciseName = String(exerciseName).split(" ").slice(0, 5).join(" ");

      const dietUrl = `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(safeDietName + "healthy food recipe")}&limit=1&rating=g`;
      const exerciseUrl = `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(safeExerciseName + " physical therapy exercises")}&limit=1&rating=g`;



      console.log("Diet request URL:", dietUrl);
      console.log("Exercise request URL:", exerciseUrl);

      const [dietResponse, exerciseResponse] = await Promise.all([
        axios.get(dietUrl),
        axios.get(exerciseUrl),
      ]);

      if (dietResponse.data.data.length > 0) {
        setDietAnimation(dietResponse.data.data[0].images.fixed_height.url);
      } else {
        // console.log("No diet GIF found");
        // setDietAnimation(null);
        setDietAnimation("https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif"); // fallback healthy food GIF
      } 
        
      
      
      

      if (exerciseResponse.data.data.length > 0) {
        setExerciseAnimation(exerciseResponse.data.data[0].images.fixed_height.url);
      } else {
        // console.log("No exercise GIF found");
        // setExerciseAnimation(null);
        setExerciseAnimation("https://media.giphy.com/media/3oKIPwoeGErMmaI43C/giphy.gif"); // fallback rehab exercise GIF

      }
    } catch (error) {
      console.error("Error fetching GIPHY animations:", error);
      if (error.response) {
        setError(`GIPHY API error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`);
      } else {
        setError(`Failed to load animations: ${error.message}`);
      }
    }
  };

return (
  <div className="center-wrapper">
    <div className="prediction-wrapper">
      
      {/* Form Container */}
      <div className="prediction-container">
        <h2 className="prediction-title" >Post-Surgery Planner</h2>

        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-group">
            <label className="form-label">Medical Condition</label>
            <input
              type="text"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Get Recommendations'}
          </button>
        </form>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
      </div>

      {/* Result Container - placed next to form */}
      {result && (
        <div className="result-container">
          <h3 className="result-title">Your Personalized Plan</h3>

          <div className="result-item">
            <p className="result-label">✅ Diet Plan:</p>
            {dietAnimation ? (
              <>
                <div className="result-animation">
                  <img src={dietAnimation} alt={result.diet} className="result-image" />
                </div>
                <p className="result-description">{result.diet}</p>
              </>
            ) : (
              <p className="result-description">{result.diet}</p>
            )}
          </div>

          <div className="result-item">
            <p className="result-label">🏋️ Exercise Plan:</p>
            {exerciseAnimation ? (
              <>
                <div className="result-animation">
                  <img src={exerciseAnimation} alt={result.exercise} className="result-image" />
                </div>
                <p className="result-description">{result.exercise}</p>
              </>
            ) : (
              <p className="result-description">{result.exercise}</p>
            )}
          </div>
        </div>
      )}

    </div>
  </div>
);
            }
export default PredictionForm;
