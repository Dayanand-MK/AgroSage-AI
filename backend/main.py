import os
import sys

# Set up base directory and add to path for relative imports
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.append(BASE_DIR)

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
from typing import Optional
from api.weather import get_weather_data
from api.mandi import get_mandi_rates
from api.geocoding import reverse_geocode
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI(title="AgroSage AI", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with specific origins in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CropFeatures(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float
    acres: Optional[float] = 1.0

CROP_ECONOMICS = {
    "rice": {"cost": 32000, "yield": 26, "price": 2400},
    "maize": {"cost": 26000, "yield": 24, "price": 2100},
    "chickpea": {"cost": 21000, "yield": 9, "price": 5200},
    "kidneybeans": {"cost": 23000, "yield": 8, "price": 6800},
    "pigeonpeas": {"cost": 19000, "yield": 7, "price": 7200},
    "mothbeans": {"cost": 16000, "yield": 5, "price": 6200},
    "mungbean": {"cost": 16000, "yield": 6, "price": 7800},
    "blackgram": {"cost": 16000, "yield": 6, "price": 7800},
    "lentil": {"cost": 19000, "yield": 8, "price": 6800},
    "pomegranate": {"cost": 85000, "yield": 75, "price": 8500},
    "banana": {"cost": 95000, "yield": 360, "price": 1900},
    "mango": {"cost": 65000, "yield": 55, "price": 4800},
    "grapes": {"cost": 160000, "yield": 130, "price": 5800},
    "watermelon": {"cost": 48000, "yield": 190, "price": 1100},
    "muskmelon": {"cost": 48000, "yield": 160, "price": 1300},
    "apple": {"cost": 125000, "yield": 110, "price": 7800},
    "orange": {"cost": 75000, "yield": 95, "price": 3800},
    "papaya": {"cost": 68000, "yield": 260, "price": 1600},
    "coconut": {"cost": 48000, "yield": 160, "price": 3200},
    "cotton": {"cost": 40000, "yield": 10, "price": 7800},
    "jute": {"cost": 30000, "yield": 13, "price": 6200},
    "coffee": {"cost": 115000, "yield": 13, "price": 19000},
}


MODEL_PATH = os.path.join(BASE_DIR, "ml", "rf_model.joblib")

# Attempt to load the model, but allow the app to start if not yet trained
try:
    model = joblib.load(MODEL_PATH)
except Exception as e:
    model = None
    print(f"Warning: ML model not found at {MODEL_PATH}. Please train it first.")

@app.get("/api")
def read_root():
    return {"message": "Welcome to AgroSage AI API"}

@app.post("/api/predict")
def predict_crop(features: CropFeatures):
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    # Prepare input for prediction
    feature_dict = features.dict()
    feature_dict.pop('acres', None) # Remove acres from ML input
    input_data = pd.DataFrame([feature_dict])
    
    # Get probabilities for all classes
    probabilities = model.predict_proba(input_data)[0]
    
    # Pair each class with its probability
    crop_probs = list(zip(model.classes_, probabilities))
    
    # Sort by probability in descending order and take top 3
    top_3 = sorted(crop_probs, key=lambda x: x[1], reverse=True)[:3]
    crop_name = top_3[0][0]

    # Get feature importances for XAI
    feature_names = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
    importances = model.feature_importances_
    
    # Sort features by importance
    explanation = sorted(
        [{"feature": f, "importance": round(float(i) * 100, 2)} for f, i in zip(feature_names, importances)],
        key=lambda x: x["importance"],
        reverse=True
    )
    
    # Financial Estimation
    econ = CROP_ECONOMICS.get(crop_name, {"cost": 30000, "yield": 10, "price": 5000})
    acres = features.acres or 1.0
    
    total_investment = econ["cost"] * acres
    expected_yield = econ["yield"] * acres
    estimated_revenue = expected_yield * econ["price"]
    estimated_profit = estimated_revenue - total_investment
    
    financials = {
        "acres": acres,
        "total_investment": round(total_investment, 2),
        "expected_yield": round(expected_yield, 2),
        "estimated_revenue": round(estimated_revenue, 2),
        "estimated_profit": round(estimated_profit, 2),
        "cost_per_acre": econ["cost"],
        "price_per_quintal": econ["price"]
    }
    
    return {
        "recommended_crop": crop_name,
        "top_3": [
            {"crop": crop, "probability": round(prob * 100, 2)}
            for crop, prob in top_3
        ],
        "explanation": explanation,
        "financials": financials
    }

@app.get("/api/weather")
async def fetch_weather(lat: float, lon: float):
    return await get_weather_data(lat, lon)

@app.get("/api/mandi-rates")
async def fetch_mandi_rates(state: Optional[str] = None, district: Optional[str] = None):
    return await get_mandi_rates(state, district)

@app.get("/api/location-info")
async def fetch_location_info(lat: float, lon: float):
    return await reverse_geocode(lat, lon)

# --- Static File Serving ---

# Path to the built frontend
# Note: In Docker, we'll copy 'frontend/dist' to '/app/dist'
DIST_DIR = os.path.join(os.path.dirname(BASE_DIR), "frontend", "dist")

# If DIST_DIR doesn't exist (e.g. during local dev), we won't crash
if os.path.exists(DIST_DIR):
    app.mount("/assets", StaticFiles(directory=os.path.join(DIST_DIR, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Serve index.html for all non-API routes (SPA support)
        file_path = os.path.join(DIST_DIR, full_path)
        if os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(DIST_DIR, "index.html"))
else:
    print(f"Warning: Frontend dist directory not found at {DIST_DIR}")
