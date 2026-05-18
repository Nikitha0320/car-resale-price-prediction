from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import pandas as pd
import joblib

# Create FastAPI app
app = FastAPI()

# Allow React frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained model
model = joblib.load("car_price_model.pkl")

# Load encoders
fuel_encoder = joblib.load("fuel_encoder.pkl")
seller_encoder = joblib.load("seller_encoder.pkl")
transmission_encoder = joblib.load("transmission_encoder.pkl")

# Input schema
class CarInput(BaseModel):
    present_price: float
    driven_kms: int
    fuel_type: str
    seller_type: str
    transmission: str
    owner: int
    car_age: int

# Home route
@app.get("/")
def home():
    return {
        "message": "Car Price Prediction API Running"
    }

# Prediction route
@app.post("/predict")
def predict_price(data: CarInput):

    # Encode categorical values
    fuel = fuel_encoder.transform([data.fuel_type])[0]

    seller = seller_encoder.transform([data.seller_type])[0]

    transmission = transmission_encoder.transform(
        [data.transmission]
    )[0]

    # Create dataframe for prediction
    input_df = pd.DataFrame([{
        "Present_Price": data.present_price,
        "Kms_Driven": data.driven_kms,
        "Fuel_Type": fuel,
        "Seller_Type": seller,
        "Transmission": transmission,
        "Owner": data.owner,
        "Car_Age": data.car_age
    }])

    # Predict price
    prediction = model.predict(input_df)[0]

    # Return response
    return {
        "predicted_price_lakhs": round(float(prediction), 2)
    }