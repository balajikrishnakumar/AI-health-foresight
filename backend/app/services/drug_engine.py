def recommend_drugs(risks):
    drugs = []

    if risks["diabetes"] > 0.6:
        drugs.append({
            "name": "Metformin",
            "dose": "500 mg",
            "reason": "High glucose level",
            "warning": "Avoid if kidney disease"
        })

    if risks["heart_disease"] > 0.6:
        drugs.append({
            "name": "Atorvastatin",
            "dose": "10 mg",
            "reason": "High cholesterol",
            "warning": "Monitor liver enzymes"
        })

    return drugs
