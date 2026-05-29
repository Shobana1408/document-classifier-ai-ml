from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.models.history_model import DocumentHistory

router = APIRouter(
    prefix="/history",
    tags=["History"]
)


@router.get("/")
def get_history(db: Session = Depends(get_db)):
    history_records = (
        db.query(DocumentHistory)
        .order_by(DocumentHistory.uploaded_at.desc())
        .all()
    )

    return [
        {
            "id": record.id,
            "filename": record.filename,
            "predicted_category": record.predicted_category,
            "confidence_score": record.confidence_score,
            "file_type": record.file_type,
            "uploaded_at": record.uploaded_at
        }
        for record in history_records
    ]


@router.delete("/{history_id}")
def delete_history(history_id: int, db: Session = Depends(get_db)):
    record = db.query(DocumentHistory).filter(DocumentHistory.id == history_id).first()

    if not record:
        return {
            "message": "History record not found"
        }

    db.delete(record)
    db.commit()

    return {
        "message": "History record deleted successfully"
    }