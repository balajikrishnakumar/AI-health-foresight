from fastapi import APIRouter
from app.utils.file_parser import extract_text_from_pdf
from app.utils.lab_extractor import extract_lab_values
from app.services.risk_engine import calculate_risks

router = APIRouter()

@router.post("/predict")
async def predict_disease():
    file_path = "uploads/latest.pdf"  # saved during upload

    text = extract_text_from_pdf(file_path)
    labs = extract_lab_values(text)

    risks, explainability = calculate_risks(labs)

    return {
        "risk_prediction": risks,
        "explainability": explainability,
        "labs_detected": labs
    }
