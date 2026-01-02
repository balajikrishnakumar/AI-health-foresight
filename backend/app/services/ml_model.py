import numpy as np

def predict_disease(data):
    # Simple interpretable logic (Logistic style)
    diabetes_risk = min(1, (data["glucose"] / 200))
    heart_risk = min(1, (data["cholesterol"] / 250))

    return {
        "diabetes": round(diabetes_risk, 2),
        "heart_disease": round(heart_risk, 2)
    }
