import { useState } from 'react';
import axios from 'axios';
import { CloudRain, Thermometer, Wind, Droplets } from 'lucide-react';
import Map from './Map';
import MandiRates from './MandiRates';
import XAIChart from './XAIChart';
import ProfitAnalysis from './ProfitAnalysis';

export default function Dashboard() {
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [weather, setWeather] = useState(null);
  const [cropFeatures, setCropFeatures] = useState({
    N: '', P: '', K: '', temperature: '', humidity: '', ph: '', rainfall: '', acres: 1
  });
  const [prediction, setPrediction] = useState(null);
  const [locationInfo, setLocationInfo] = useState(null);
  const [mandiRates, setMandiRates] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleLocationSelect = async (lat, lon) => {
    setLocation({ lat, lon });
    try {
      const weatherRes = await axios.get(`/api/weather?lat=${lat}&lon=${lon}`);
      setWeather(weatherRes.data.current);
      
      // Fetch location info (state/district)
      const locRes = await axios.get(`/api/location-info?lat=${lat}&lon=${lon}`);
      setLocationInfo(locRes.data);
      
      // Fetch Mandi rates
      if (locRes.data.state) {
        const mandiRes = await axios.get(`/api/mandi-rates?state=${locRes.data.state}&district=${locRes.data.district}`);
        setMandiRates(mandiRes.data);
      }

      // Auto-fill temp, humidity, and guess rainfall for the crop form
      setCropFeatures(prev => ({
        ...prev,
        temperature: weatherRes.data.current.temperature_2m,
        humidity: weatherRes.data.current.relative_humidity_2m,
        rainfall: weatherRes.data.current.precipitation || 100
      }));
    } catch (err) {
      console.error("Failed to fetch location data", err);
    }
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post('/api/predict', {
        N: parseFloat(cropFeatures.N),
        P: parseFloat(cropFeatures.P),
        K: parseFloat(cropFeatures.K),
        temperature: parseFloat(cropFeatures.temperature),
        humidity: parseFloat(cropFeatures.humidity),
        ph: parseFloat(cropFeatures.ph),
        rainfall: parseFloat(cropFeatures.rainfall),
        acres: parseFloat(cropFeatures.acres)
      });
      setPrediction(res.data);
    } catch (err) {
      console.error("Prediction failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Column */}
      <div className="space-y-8">
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4 text-sage-dark">1. Select Farm Location</h2>
          <div className="h-64 rounded-lg overflow-hidden border border-gray-200">
            <Map onLocationSelect={handleLocationSelect} />
          </div>
        </div>

        {weather && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
             <h2 className="text-xl font-semibold mb-4 text-sage-dark">Current Weather</h2>
             <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 bg-blue-50 p-4 rounded-lg">
                  <Thermometer className="text-blue-500" />
                  <div>
                    <p className="text-sm text-gray-500">Temperature</p>
                    <p className="font-bold text-lg">{weather.temperature_2m}°C</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-green-50 p-4 rounded-lg">
                  <Droplets className="text-green-500" />
                  <div>
                    <p className="text-sm text-gray-500">Humidity</p>
                    <p className="font-bold text-lg">{weather.relative_humidity_2m}%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-gray-50 p-4 rounded-lg">
                  <Wind className="text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Wind</p>
                    <p className="font-bold text-lg">{weather.wind_speed_10m} km/h</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-indigo-50 p-4 rounded-lg">
                  <CloudRain className="text-indigo-500" />
                  <div>
                    <p className="text-sm text-gray-500">Precipitation</p>
                    <p className="font-bold text-lg">{weather.precipitation} mm</p>
                  </div>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* Right Column */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-sage-dark">2. Crop Suitability Prediction</h2>
        <form onSubmit={handlePredict} className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nitrogen (N)</label>
              <input type="number" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border" value={cropFeatures.N} onChange={e => setCropFeatures({...cropFeatures, N: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phosphorous (P)</label>
              <input type="number" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border" value={cropFeatures.P} onChange={e => setCropFeatures({...cropFeatures, P: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Potassium (K)</label>
              <input type="number" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border" value={cropFeatures.K} onChange={e => setCropFeatures({...cropFeatures, K: e.target.value})} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-gray-700">Temperature (°C)</label>
              <input type="number" step="0.1" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border bg-gray-50" value={cropFeatures.temperature} onChange={e => setCropFeatures({...cropFeatures, temperature: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Humidity (%)</label>
              <input type="number" step="0.1" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border bg-gray-50" value={cropFeatures.humidity} onChange={e => setCropFeatures({...cropFeatures, humidity: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-gray-700">Soil pH</label>
              <input type="number" step="0.1" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border" value={cropFeatures.ph} onChange={e => setCropFeatures({...cropFeatures, ph: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Rainfall (mm)</label>
              <input type="number" step="0.1" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sage-green focus:ring-sage-green sm:text-sm p-2 border" value={cropFeatures.rainfall} onChange={e => setCropFeatures({...cropFeatures, rainfall: e.target.value})} />
            </div>
          </div>

          <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sage-dark hover:bg-sage-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sage-green transition-colors mt-6">
            Predict Best Crop
          </button>
        </form>

        {prediction && (
          <div className="mt-8 space-y-6">
            <div className="p-6 bg-green-50 rounded-xl border border-green-200 text-center animate-fade-in">
              <h3 className="text-lg font-medium text-green-800">Recommended Crop</h3>
              <p className="text-3xl font-bold text-green-600 mt-2 capitalize">{prediction.recommended_crop}</p>
              
              {prediction.top_3 && (
                <div className="mt-4 flex justify-center gap-4 text-xs">
                  {prediction.top_3.slice(1).map((item, i) => (
                    <span key={i} className="px-2 py-1 bg-white rounded border border-green-100 text-green-700">
                      Alternative: <strong>{item.crop}</strong> ({item.probability}%)
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            <XAIChart explanation={prediction.explanation} />
            
            <ProfitAnalysis financials={prediction.financials} cropName={prediction.recommended_crop} />
          </div>
        )}
      </div>

      {/* Full Width Row for Mandi Rates if location selected */}
      {location.lat && (
        <div className="lg:col-span-2 mt-8">
           <MandiRates rates={mandiRates} locationInfo={locationInfo} />
        </div>
      )}
    </div>
  );
}
