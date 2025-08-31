import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier

# Load your dataset
df = pd.read_csv("/Users/vijayavanidonthi/Desktop/major/project fiinal/new1/updated_diet_dataset.csv")  # Replace with your actual dataset file

# Check that the dataset is loaded correctly
print(df.head())

# Encode categorical features
encoder_condition = LabelEncoder()  # Encoder for medical condition
df['condition_encoded'] = encoder_condition.fit_transform(df['Condition'])

encoder_exercise = LabelEncoder()  # Encoder for exercise plan
df['exercise_encoded'] = encoder_exercise.fit_transform(df['Exercise'])

# Features and Target
X = df[['condition_encoded', 'Weight', 'Age']]  # Input features
y = df['exercise_encoded']  # Target variable (Exercise Plan)

# Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Scale the numeric features (Weight and Age)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train a RandomForestClassifier for exercise recommendation
model_exercise = RandomForestClassifier(n_estimators=100, random_state=42)
model_exercise.fit(X_train_scaled, y_train)

# Evaluate the model (optional)
accuracy = model_exercise.score(X_test_scaled, y_test)
print(f"Exercise model accuracy: {accuracy * 100:.2f}%")

# Save the model, label encoders, and scaler using joblib
joblib.dump(model_exercise, "post_surgery_model.pkl")  # Save the exercise model
joblib.dump({
    "Condition": encoder_condition,  # Save condition encoder
    "Exercise": encoder_exercise     # Save exercise encoder
}, "label_encoders.pkl")  # Save all label encoders
joblib.dump(scaler, "exercise_scaler.pkl")  # Save the scaler

print("Exercise model training complete! Model saved as 'post_surgery_model.pkl'.")
