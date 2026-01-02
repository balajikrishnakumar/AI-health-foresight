import re
from typing import Dict

def extract_lab_values(text: str) -> Dict[str, float]:
    labs = {}

    patterns = {
        "creatinine": r"creatinine[:\s]*([\d.]+)",
        "egfr": r"egfr[:\s]*([\d.]+)",
        "hba1c": r"hba1c[:\s]*([\d.]+)",
        "glucose": r"(fasting glucose|glucose)[:\s]*([\d.]+)",
        "cholesterol": r"(total cholesterol|cholesterol)[:\s]*([\d.]+)",
        "bp": r"blood pressure[:\s]*(\d+\/\d+)"
    }

    for key, pattern in patterns.items():
        match = re.search(pattern, text)
        if match:
            value = match.groups()[-1]
            labs[key] = value

    return labs
