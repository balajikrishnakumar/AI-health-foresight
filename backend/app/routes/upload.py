from fastapi import APIRouter, UploadFile, File
import shutil
import os

router = APIRouter()

@router.post("/upload-report")
async def upload_report(file: UploadFile = File(...)):
    os.makedirs("uploads", exist_ok=True)
    file_path = "uploads/latest.pdf"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"message": "Report uploaded successfully"}
