from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
from pathlib import Path
import shutil
import uuid

from app.database.db import get_db
from app.models.history_model import DocumentHistory
from app.services.text_extractor import extract_text_from_file
from app.services.prediction_service import predict_document

router = APIRouter(
    prefix="/predict",
    tags=["Prediction"]
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/")
def predict_document_category(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_extension = Path(file.filename).suffix.lower()

    allowed_extensions = [".pdf", ".docx", ".txt"]

    if file_extension not in allowed_extensions:
        return {
            "error": "Unsupported file type. Please upload PDF, DOCX, or TXT file."
        }

    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = UPLOAD_DIR / unique_filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    extracted_text = extract_text_from_file(file_path)

    if not extracted_text.strip():
        return {
            "error": "No text found in the uploaded document."
        }

    prediction_result = predict_document(extracted_text)

    history = DocumentHistory(
        filename=file.filename,
        predicted_category=prediction_result["predicted_category"],
        confidence_score=prediction_result["confidence_score"],
        file_type=file_extension
    )

    db.add(history)
    db.commit()
    db.refresh(history)

    return {
        "filename": file.filename,
        "predicted_category": prediction_result["predicted_category"],
        "confidence_score": prediction_result["confidence_score"],
        "file_type": file_extension,
        "message": "Document classified successfully"
    }