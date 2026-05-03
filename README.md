# AgroSage AI 🌾

AgroSage AI is a comprehensive, data-driven decision support system designed to empower farmers with advanced agricultural insights. By leveraging Machine Learning, real-time weather data, and market intelligence, AgroSage AI helps optimize crop selection and maximize profitability.

## 🌐 Live Demo
You can access the live application here:  
**[https://agrosage-ai-1045649332725.us-central1.run.app](https://agrosage-ai-1045649332725.us-central1.run.app)**

## 🚀 Features

- **Crop Suitability Prediction**: Uses a Random Forest ML model to recommend the best crops based on Nitrogen (N), Phosphorus (P), Potassium (K), Temperature, Humidity, Soil pH, and Rainfall.
- **Explainable AI (XAI)**: Provides a breakdown of key factors influencing the crop recommendation.
- **Financial Analysis**: Estimates total investment, expected yield, revenue, and potential profit for the recommended crop based on acreage.
- **Real-time Market Mandi Rates**: Fetches live commodity prices from `data.gov.in` (with realistic fallback data) to help farmers plan their sales.
- **Localized Weather Integration**: Integrates Open-Meteo API for real-time weather tracking.
- **Multilingual Support**: Designed for a global audience with support for multiple languages (English, Hindi, etc.).

---

## 🛠️ Project Structure

```text
AgroSage AI/
├── backend/            # FastAPI Backend
│   ├── api/            # API Modules (Weather, Mandi, Geocoding)
│   ├── ml/             # ML Model & Training scripts
│   ├── main.py         # Main entry point
│   └── requirements.txt
├── frontend/           # React + Vite + Tailwind CSS Frontend
│   ├── src/            # Components, Hooks, i18n
│   ├── index.html
│   └── package.json
└── ml/                 # Data and Model artifacts
```

---

## 🏃 How to Execute

### 1. Prerequisites
- **Python 3.8+**
- **Node.js 18+** & **npm**

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
pip install -r requirements.txt
```
Start the FastAPI server:
```bash
python -m uvicorn main:app --reload
```
The backend will be available at `http://127.0.0.1:8000`.

### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## 📊 ML Model Details
The system utilizes a **Random Forest Classifier** trained on historical agricultural datasets. It predicts the probability of success for 22 different crop types and provides the Top 3 recommendations.

---

## 📝 Configuration
- **API Keys**: To use live Mandi data, set the `DATA_GOV_IN_API_KEY` environment variable. If not set, the system automatically falls back to realistic simulated data.
- **CORS**: The backend is configured to allow requests from the local Vite development server.

---

## 💡 Usage
1. Enter the soil nutrient levels (N, P, K).
2. Input environmental parameters or allow the system to fetch them via location.
3. Click **"Predict Best Crop"**.
4. Review the recommendation, financial breakdown, and market rates.

---

## ☁️ Deployment (Google Cloud Run)
The project is containerized and ready for Google Cloud Run. To deploy it as a unified service:

1. **Build & Deploy**:
   ```bash
   gcloud run deploy agrosage-ai --source . --allow-unauthenticated
   ```

The `Dockerfile` handles the multi-stage build (React frontend + FastAPI backend) and optimizes the production environment using `gunicorn`.

---

**Built with ❤️ for the Agricultural Community.**
