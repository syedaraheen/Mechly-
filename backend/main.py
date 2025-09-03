from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import asyncio
from dotenv import load_dotenv
import logging

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Mechly AI Backend",
    description="AI-powered roadside assistance backend service",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class UserRequest(BaseModel):
    message: str
    location: Optional[str] = None
    service_type: Optional[str] = None
    urgency: Optional[str] = "medium"

class ServiceProvider(BaseModel):
    id: str
    name: str
    service: str
    rating: float
    distance: str
    eta: string
    price: str
    available: bool
    location: Dict[str, float]  # lat, lng
    phone: str
    services: List[str]

class AIResponse(BaseModel):
    message: str
    service_type: Optional[str] = None
    providers: Optional[List[ServiceProvider]] = None
    next_step: str
    confidence: float

# Mock database (replace with real database)
mock_providers = [
    ServiceProvider(
        id="1",
        name="QuickFix Mobile",
        service="Flat Tire Service",
        rating=4.8,
        distance="0.5 miles",
        eta="8-12 min",
        price="$35-50",
        available=True,
        location={"lat": 40.7128, "lng": -74.0060},
        phone="+1-555-0123",
        services=["flat_tire", "jump_start", "emergency_fuel"]
    ),
    ServiceProvider(
        id="2",
        name="Roadside Pro",
        service="Jump Start Service",
        rating=4.6,
        distance="1.2 miles",
        eta="15-20 min",
        price="$30-45",
        available=True,
        location={"lat": 40.7130, "lng": -74.0062},
        phone="+1-555-0124",
        services=["jump_start", "towing", "lockout"]
    ),
    ServiceProvider(
        id="3",
        name="Emergency Auto",
        service="Towing Service",
        rating=4.9,
        distance="0.8 miles",
        eta="10-15 min",
        price="$40-60",
        available=True,
        location={"lat": 40.7125, "lng": -74.0058},
        phone="+1-555-0125",
        services=["towing", "flat_tire", "emergency_fuel"]
    )
]

# AI Service Detection Logic
def detect_service_type(message: str) -> Dict[str, Any]:
    """Detect service type from user message using keyword matching"""
    message_lower = message.lower()
    
    service_keywords = {
        "flat_tire": ["tire", "flat", "puncture", "blowout", "tire pressure"],
        "jump_start": ["battery", "jump", "start", "dead battery", "won't start"],
        "emergency_fuel": ["fuel", "gas", "empty", "out of gas", "fuel gauge"],
        "towing": ["tow", "breakdown", "engine", "transmission", "won't move"],
        "lockout": ["lock", "keys", "locked out", "keys inside", "door lock"]
    }
    
    detected_services = []
    confidence_scores = {}
    
    for service, keywords in service_keywords.items():
        score = sum(1 for keyword in keywords if keyword in message_lower)
        if score > 0:
            detected_services.append(service)
            confidence_scores[service] = min(score / len(keywords), 1.0)
    
    if not detected_services:
        return {
            "service_type": "general",
            "confidence": 0.0,
            "message": "I understand you need roadside assistance. Could you tell me more specifically what happened with your vehicle?"
        }
    
    # Get the service with highest confidence
    best_service = max(detected_services, key=lambda x: confidence_scores[x])
    
    return {
        "service_type": best_service,
        "confidence": confidence_scores[best_service],
        "message": f"I can help you with {best_service.replace('_', ' ').title()}! Let me find nearby providers for you."
    }

def find_nearby_providers(service_type: str, user_location: Optional[str] = None) -> List[ServiceProvider]:
    """Find service providers based on service type and location"""
    # Filter providers by service type
    available_providers = [
        provider for provider in mock_providers
        if service_type in provider.services and provider.available
    ]
    
    # Sort by rating and distance (in a real app, this would use actual GPS calculations)
    available_providers.sort(key=lambda x: (x.rating, float(x.distance.split()[0])))
    
    return available_providers[:3]  # Return top 3

@app.get("/")
async def root():
    return {"message": "Mechly AI Backend - Your Roadside Companion"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Mechly AI Backend"}

@app.post("/api/ai/chat", response_model=AIResponse)
async def chat_with_ai(request: UserRequest):
    """Main AI chat endpoint that processes user requests"""
    try:
        logger.info(f"Processing AI chat request: {request.message}")
        
        # Detect service type from user message
        service_detection = detect_service_type(request.message)
        
        if service_detection["service_type"] == "general":
            return AIResponse(
                message=service_detection["message"],
                next_step="ask_for_details",
                confidence=0.0
            )
        
        # Find nearby providers
        providers = find_nearby_providers(service_detection["service_type"], request.location)
        
        if not providers:
            return AIResponse(
                message="I'm sorry, but I couldn't find any available service providers in your area for this service. Please try again later or contact emergency services if this is urgent.",
                service_type=service_detection["service_type"],
                next_step="no_providers",
                confidence=service_detection["confidence"]
            )
        
        return AIResponse(
            message=f"Great! I found {len(providers)} nearby providers for {service_detection['service_type'].replace('_', ' ').title()}. Here are your best options:",
            service_type=service_detection["service_type"],
            providers=providers,
            next_step="show_providers",
            confidence=service_detection["confidence"]
        )
        
    except Exception as e:
        logger.error(f"Error in AI chat: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/providers", response_model=List[ServiceProvider])
async def get_providers(service_type: Optional[str] = None):
    """Get all available service providers, optionally filtered by service type"""
    try:
        if service_type:
            providers = [p for p in mock_providers if service_type in p.services]
        else:
            providers = mock_providers
        
        return providers
    except Exception as e:
        logger.error(f"Error getting providers: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/providers/{provider_id}", response_model=ServiceProvider)
async def get_provider(provider_id: str):
    """Get a specific service provider by ID"""
    try:
        provider = next((p for p in mock_providers if p.id == provider_id), None)
        if not provider:
            raise HTTPException(status_code=404, detail="Provider not found")
        return provider
    except Exception as e:
        logger.error(f"Error getting provider {provider_id}: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.post("/api/bookings")
async def create_booking(provider_id: str, service_type: str, user_location: str):
    """Create a new booking with a service provider"""
    try:
        # In a real app, this would create a booking in the database
        # and send notifications to the provider
        logger.info(f"Creating booking: provider={provider_id}, service={service_type}, location={user_location}")
        
        return {
            "booking_id": f"BK{os.urandom(4).hex().upper()}",
            "status": "confirmed",
            "provider_id": provider_id,
            "service_type": service_type,
            "user_location": user_location,
            "estimated_arrival": "15-20 minutes",
            "message": "Your service provider has been notified and is on the way!"
        }
    except Exception as e:
        logger.error(f"Error creating booking: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/services")
async def get_services():
    """Get all available service types"""
    return {
        "services": [
            {
                "id": "flat_tire",
                "name": "Flat Tire Service",
                "description": "Quick tire replacement or repair on the spot",
                "average_time": "15-30 minutes",
                "average_cost": "$35-60"
            },
            {
                "id": "jump_start",
                "name": "Jump Start Service",
                "description": "Get your battery running again quickly",
                "average_time": "10-15 minutes",
                "average_cost": "$25-45"
            },
            {
                "id": "emergency_fuel",
                "name": "Emergency Fuel Delivery",
                "description": "Fuel delivery when you're running on empty",
                "average_time": "20-40 minutes",
                "average_cost": "$40-80"
            },
            {
                "id": "towing",
                "name": "Towing Service",
                "description": "Professional towing to nearest garage",
                "average_time": "30-60 minutes",
                "average_cost": "$50-150"
            },
            {
                "id": "lockout",
                "name": "Lockout Service",
                "description": "Get back into your vehicle when keys are locked inside",
                "average_time": "15-25 minutes",
                "average_cost": "$30-60"
            }
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 