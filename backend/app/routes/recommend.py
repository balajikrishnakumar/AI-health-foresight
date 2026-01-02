from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, List

router = APIRouter()


# ---------- REQUEST MODEL ----------
class DrugRequest(BaseModel):
    risks: Dict[str, float]


# ---------- RESPONSE MODEL ----------
class Drug(BaseModel):
    id: str
    name: str
    purpose: str
    dosage: str
    warning: str
    confidence: float


class DrugResponse(BaseModel):
    recommended_drugs: List[Drug]


@router.post("/recommend-drug", response_model=DrugResponse)
async def recommend_drug(req: DrugRequest):
    risks = req.risks
    drugs: List[dict] = []

    # ❤️ Heart Disease
    if risks.get("heart_disease", 0) >= 0.3:
        drugs.append({
            "id": "D001",
            "name": "Atorvastatin",
            "purpose": "Lower cholesterol and reduce heart disease risk",
            "dosage": "10–20 mg once daily",
            "warning": "Monitor liver function",
            "confidence": round(risks.get("heart_disease", 0), 2),
        })

    # 🍬 Diabetes
    if risks.get("diabetes", 0) >= 0.25:
        drugs.append({
            "id": "D002",
            "name": "Metformin",
            "purpose": "Control blood glucose levels",
            "dosage": "500 mg twice daily",
            "warning": "Avoid in severe kidney disease",
            "confidence": round(risks.get("diabetes", 0), 2),
        })

    # 🩺 Kidney Disease
    if risks.get("kidney_disease", 0) >= 0.25:
        drugs.append({
            "id": "D003",
            "name": "Losartan",
            "purpose": "Protect kidney function and control BP",
            "dosage": "25–50 mg once daily",
            "warning": "Monitor potassium levels",
            "confidence": round(risks.get("kidney_disease", 0), 2),
        })

    # 🟢 Fallback
    if not drugs:
        drugs.append({
            "id": "D000",
            "name": "Lifestyle Modification",
            "purpose": "Prevent disease progression",
            "dosage": "Diet & exercise",
            "warning": "Consult physician",
            "confidence": 1.0,
        })

    return {"recommended_drugs": drugs}
