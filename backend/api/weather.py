import httpx
from fastapi import HTTPException

async def get_weather_data(lat: float, lon: float):
    # Using Open-Meteo free API
    url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto"
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url)
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as exc:
            raise HTTPException(status_code=exc.response.status_code, detail=f"Error fetching weather data: {exc}")
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"Internal server error while fetching weather data: {exc}")
