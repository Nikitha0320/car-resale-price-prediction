import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score

# Load dataset
df = pd.read_csv("cardekho_data.csv")

print(df.head())

# Create Car_Age column
df["Car_Age"] = 2026 - df["Year"]

# Drop unnecessary columns
df = df.drop(["Car_Name", "Year"], axis=1)

# Label Encoding
fuel_encoder = LabelEncoder()
seller_encoder = LabelEncoder()
transmission_encoder = LabelEncoder()

df["Fuel_Type"] = fuel_encoder.fit_transform(df["Fuel_Type"])
df["Seller_Type"] = seller_encoder.fit_transform(df["Seller_Type"])
df["Transmission"] = transmission_encoder.fit_transform(df["Transmission"])

# Features and target
X = df.drop("Selling_Price", axis=1)
y = df["Selling_Price"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train model
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

# Prediction
y_pred = model.predict(X_test)

# Accuracy
score = r2_score(y_test, y_pred)

print("R2 Score:", score)

# Save model
joblib.dump(model, "car_price_model.pkl")

# Save encoders
joblib.dump(fuel_encoder, "fuel_encoder.pkl")
joblib.dump(seller_encoder, "seller_encoder.pkl")
joblib.dump(transmission_encoder, "transmission_encoder.pkl")

print("Model and encoders saved successfully")