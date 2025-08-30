import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier

# Load updated dataset
df = pd.read_csv("/Users/vijayavanidonthi/Desktop/major/project fiinal/new1/updated_diet_dataset.csv")

# Check if necessary columns exist
required_columns = ['Condition', 'Weight', 'Age', 'Diet_Plan']
missing_columns = [col for col in required_columns if col not in df.columns]

if missing_columns:
    raise KeyError(f"Error: Missing columns in dataset: {missing_columns}")

# Encode categorical features
encoder_condition = LabelEncoder()
df['condition_encoded'] = encoder_condition.fit_transform(df['Condition'])

encoder_diet = LabelEncoder()
df['diet_encoded'] = encoder_diet.fit_transform(df['Diet_Plan'])

# Define Features & Target
X = df[['condition_encoded', 'Weight', 'Age']]
y = df['diet_encoded']

# Split data into train & test sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Scale numeric features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train the RandomForestClassifier again
model_diet = RandomForestClassifier(n_estimators=100, random_state=42)
model_diet.fit(X_train_scaled, y_train)

# Save the updated model and preprocessors
joblib.dump(model_diet, "post_surgery_diet_model.pkl")
joblib.dump(encoder_diet, "diet_label_encoder.pkl")
joblib.dump(encoder_condition, "condition_label_encoder.pkl")  # Save condition encoder
joblib.dump(scaler, "diet_scaler.pkl")

print("Diet model retrained and saved successfully! 🎉")
