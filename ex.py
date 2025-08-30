import joblib
import numpy as np
import pandas as pd

# Load Models and Preprocessors
try:
    model_diet = joblib.load("post_surgery_diet_model.pkl")
    model_exercise = joblib.load("post_surgery_model.pkl")  # Load exercise model

    label_encoders = {}
    label_encoders["Condition"] = joblib.load("condition_label_encoder.pkl")
    label_encoders["Diet_Plan"] = joblib.load("diet_label_encoder.pkl")
    label_encoders["Exercise"] = joblib.load("label_encoders.pkl")["Exercise"]  # Get exercise encoder

    scaler = joblib.load("diet_scaler.pkl")

    print("Models and preprocessors loaded successfully.")
except FileNotFoundError as e:
    raise RuntimeError(f"Error loading models or preprocessors: {e}")

# Get User Input
condition = input("Enter the medical condition (e.g., 'Knee Replacement'): ")
weight = float(input("Enter weight (kg): "))
age = int(input("Enter age: "))

# Preprocess Input
try:
    condition_encoded = label_encoders["Condition"].transform([condition])[0]
except KeyError:
    raise ValueError(f"Error: Condition '{condition}' not found in label encoder!")

# Create DataFrame with the same columns as during training
input_df = pd.DataFrame([{
    "condition_encoded": condition_encoded,
    "Weight": weight,
    "Age": age
}])

# Scale all features: condition_encoded, Weight, and Age
scaled_features = scaler.transform(input_df[["condition_encoded", "Weight", "Age"]])

# Predict Exercise
try:
    predicted_exercise = model_exercise.predict(scaled_features)
    exercise_name = label_encoders["Exercise"].inverse_transform(predicted_exercise)[0]
except Exception as e:
    raise RuntimeError(f"Error during exercise prediction: {e}")

# Predict Diet
try:
    predicted_diet = model_diet.predict(scaled_features)
    diet_name = label_encoders["Diet_Plan"].inverse_transform(predicted_diet)[0]
except Exception as e:
    raise RuntimeError(f"Error during diet prediction: {e}")

# Output Predictions
print(f"\n✅ Recommended Diet: {diet_name}")
print(f"✅ Recommended Exercise: {exercise_name}")
