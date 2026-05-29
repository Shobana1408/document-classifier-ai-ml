from sqlalchemy.orm import Session

from app.models.history_model import DocumentHistory


def save_history(
    db: Session,
    filename: str,
    predicted_category: str,
    confidence_score: float,
    file_type: str
):
    history = DocumentHistory(
        filename=filename,
        predicted_category=predicted_category,
        confidence_score=confidence_score,
        file_type=file_type
    )

    db.add(history)
    db.commit()
    db.refresh(history)

    return history


def get_all_history(db: Session):
    return (
        db.query(DocumentHistory)
        .order_by(DocumentHistory.uploaded_at.desc())
        .all()
    )


def delete_history_by_id(db: Session, history_id: int):
    record = db.query(DocumentHistory).filter(DocumentHistory.id == history_id).first()

    if not record:
        return None

    db.delete(record)
    db.commit()

    return record