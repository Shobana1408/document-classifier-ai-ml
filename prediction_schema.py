from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class PredictionResponse(BaseModel):
    filename: str
    predicted_category: str
    confidence_score: float
    file_type: str
    message: str


class ErrorResponse(BaseModel):
    error: str


class HistoryResponse(BaseModel):
    id: int
    filename: str
    predicted_category: str
    confidence_score: float
    file_type: Optional[str]
    uploaded_at: datetime

    class Config:
        from_attributes = True