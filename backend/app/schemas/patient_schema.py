from pydantic import BaseModel
from typing import Optional

class PatientInput(BaseModel):
    age: int
    gender: str
    bp: float
    glucose: float
    cholesterol: float
    smoking: bool
