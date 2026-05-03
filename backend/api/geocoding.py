import httpx
from fastapi import HTTPException

async def reverse_geocode(lat: float, lon: float):
    """
    Get address details (state, district) from latitude and longitude using Nominatim.
    """
    url = f"https://nominatim.openstreetmap.org/reverse?format=json&lat={lat}&lon={lon}"
    headers = {
        "User-Agent": "AgroSage-AI/1.0"
    }
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, headers=headers)
            response.raise_for_status()
            data = response.json()
            
            address = data.get("address", {})
            state = address.get("state")
            district = address.get("district") or address.get("county") or address.get("city_district")
            
            return {
                "state": state,
                "district": district,
                "full_address": data.get("display_name")
            }
    except Exception as e:
        print(f"Geocoding failed: {e}")
        return {
            "state": None,
            "district": None,
            "full_address": "Unknown Location"
        }
