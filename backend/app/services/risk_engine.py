from typing import Dict, Tuple

def calculate_risks(labs: Dict[str, str]) -> Tuple[Dict[str, float], list]:
    risks = {
        "diabetes": 0.1,
        "heart_disease": 0.1,
        "kidney_disease": 0.1
    }

    explainability = []

    # 🩺 Kidney Disease
    if "creatinine" in labs and float(labs["creatinine"]) > 1.5:
        risks["kidney_disease"] = 0.85
        explainability.append("Elevated creatinine indicates reduced kidney function")

    if "egfr" in labs and float(labs["egfr"]) < 60:
        risks["kidney_disease"] = max(risks["kidney_disease"], 0.9)
        explainability.append("Low eGFR suggests chronic kidney disease")

    # 🍬 Diabetes
    if "hba1c" in labs and float(labs["hba1c"]) >= 6.5:
        risks["diabetes"] = 0.9
        explainability.append("High HbA1c indicates diabetes")

    if "glucose" in labs and float(labs["glucose"]) >= 126:
        risks["diabetes"] = max(risks["diabetes"], 0.85)
        explainability.append("Elevated fasting glucose detected")

    # ❤️ Heart Disease
    if "cholesterol" in labs and float(labs["cholesterol"]) > 240:
        risks["heart_disease"] = 0.8
        explainability.append("High cholesterol increases heart disease risk")

    if "bp" in labs:
        systolic = int(labs["bp"].split("/")[0])
        if systolic >= 140:
            risks["heart_disease"] = max(risks["heart_disease"], 0.85)
            explainability.append("High blood pressure increases cardiac risk")

    return risks, explainability
