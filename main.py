from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

from app.database.db import create_tables
from app.models.history_model import DocumentHistory

from app.routes import predict_routes, upload_routes, history_routes


app = FastAPI(
    title="AI Document Classifier API",
    description="Backend API for classifying documents using Machine Learning",
    version="1.0.0"
)

# Create uploads folder automatically
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

# Create database tables automatically
create_tables()

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(predict_routes.router)
app.include_router(upload_routes.router)
app.include_router(history_routes.router)


@app.get("/")
def home():
    return {
        "message": "AI Document Classifier Backend is running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "OK",
        "service": "AI Document Classifier API"
    }