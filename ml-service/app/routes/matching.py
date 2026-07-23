from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.models.ngo_matcher import NgoMatcher

router = APIRouter()
matcher = NgoMatcher()

class DonationInput(BaseModel):
    id: str
    food_type: str
    quantity_kg: float
    expiry_hours: float
    donor_reliability_score: Optional[float] = 85.0

class NgoInput(BaseModel):
    id: str
    name: str
    distance_km: float
    capacity: float
    remaining_capacity: float
    acceptance_rate: float
    availability: Optional[int] = 1
    accepted_foods: List[str]

class MatchRequest(BaseModel):
    donation: DonationInput
    ngos: List[NgoInput]

class Recommendation(BaseModel):
    ngo_id: str
    ngo_name: str
    score: float
    reasons: List[str]

@router.post("/match", response_model=List[Recommendation])
async def match_ngos(req: MatchRequest):
    try:
        recommendations = matcher.predict(req.donation.dict(), [ngo.dict() for ngo in req.ngos])
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
