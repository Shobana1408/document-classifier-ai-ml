from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from app.database.db import Base


class DocumentHistory(Base):
    __tablename__ = "document_history"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    predicted_category = Column(String, nullable=False)
    confidence_score = Column(Float, nullable=False)
    file_type = Column(String, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<DocumentHistory(filename={self.filename}, category={self.predicted_category})>"