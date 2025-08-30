

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
import traceback
import os

app = Flask(__name__)

# Enable CORS for all routes
CORS(app)

# Load all models and encoders
print("Loading models and preprocessors...")
try:
    # Load models
    model_diet = joblib.load("post_surgery_diet_model.pkl")
    model_exercise = joblib.load("post_surgery_model.pkl")
    
    # Load label encoders - following the structure from ex.py
    label_encoders = {}
    label_encoders["Condition"] = joblib.load("condition_label_encoder.pkl")
    label_encoders["Diet_Plan"] = joblib.load("diet_label_encoder.pkl")
    
    # For exercise, load from the combined file
    exercise_encoders = joblib.load("label_encoders.pkl")
    label_encoders["Exercise"] = exercise_encoders["Exercise"]
    
    # Load scaler
    scaler = joblib.load("diet_scaler.pkl")
    
    print("Models and preprocessors loaded successfully.")
    print(f"Available label encoders: {list(label_encoders.keys())}")
except Exception as e:
    print(f"Error loading models: {str(e)}")
    traceback.print_exc()

@app.route('/predict', methods=['POST', 'OPTIONS'])
def predict():
    # Handle OPTIONS request for preflight
    if request.method == 'OPTIONS':
        response = jsonify({})
        return response
    
    try:
        data = request.json
        print(f"Received data: {data}")
        
        condition = data['condition']
        weight = float(data['weight'])
        age = int(data['age'])
        
        # Encode condition
        try:
            condition_encoded = label_encoders["Condition"].transform([condition])[0]
            print(f"Condition '{condition}' encoded as {condition_encoded}")
        except Exception as e:
            print(f"Error encoding condition: {str(e)}")
            return jsonify({"error": f"Condition '{condition}' not found in encoder"}), 400
        
        # Create input DataFrame with the same structure as in training
        input_df = pd.DataFrame([[condition_encoded, weight, age]], 
                               columns=["condition_encoded", "Weight", "Age"])
        print(f"Input dataframe: {input_df}")
        
        # Scale features
        try:
            scaled_features = scaler.transform(input_df)
            print(f"Scaled features: {scaled_features}")
        except Exception as e:
            print(f"Error scaling features: {str(e)}")
            return jsonify({"error": f"Error scaling features: {str(e)}"}), 500
        
        # Predict diet
        try:
            predicted_diet = model_diet.predict(scaled_features)
            diet_name = label_encoders["Diet_Plan"].inverse_transform(predicted_diet)[0]
            print(f"Predicted diet: {diet_name}")
        except Exception as e:
            print(f"Error predicting diet: {str(e)}")
            traceback.print_exc()
            return jsonify({"error": f"Diet prediction error: {str(e)}"}), 500
        
        # Predict exercise
        try:
            predicted_exercise = model_exercise.predict(scaled_features)
            exercise_name = label_encoders["Exercise"].inverse_transform(predicted_exercise)[0]
            print(f"Predicted exercise: {exercise_name}")
        except Exception as e:
            print(f"Error predicting exercise: {str(e)}")
            traceback.print_exc()
            return jsonify({"error": f"Exercise prediction error: {str(e)}"}), 500
        
        # Return the recommendations
        result = {
            "diet": diet_name,
            "exercise": exercise_name
        }
        print(f"Returning result: {result}")
        return jsonify(result)
        
    except Exception as e:
        print(f"Unhandled error: {str(e)}")
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/test', methods=['GET'])
def test():
    """Simple test endpoint to verify the server is working"""
    return jsonify({
        "status": "success", 
        "message": "API is working",
        "loaded_encoders": list(label_encoders.keys()) if 'label_encoders' in globals() else [],
        "available_conditions": list(label_encoders["Condition"].classes_) if "Condition" in label_encoders else []
    })

if __name__ == '__main__':
    port = 5001  # Use a different port than 5000 which is used by AirPlay on Mac
    print(f"Starting Flask server on port {port}...")
    app.run(host='0.0.0.0', port=port, debug=True)