from pathlib import Path
import joblib
import numpy as np


BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_PATH = BASE_DIR / "ml" / "trained_models" / "document_classifier.pkl"
VECTORIZER_PATH = BASE_DIR / "ml" / "trained_models" / "vectorizer.pkl"


def load_model_and_vectorizer():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            "Model file not found. Please train the model first using python ml/train_model.py"
        )

    if not VECTORIZER_PATH.exists():
        raise FileNotFoundError(
            "Vectorizer file not found. Please train the model first using python ml/train_model.py"
        )

    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)

    return model, vectorizer


def predict_document(text: str):
    model, vectorizer = load_model_and_vectorizer()

    text_vector = vectorizer.transform([text])

    predicted_category = model.predict(text_vector)[0]

    confidence_score = 0.0

    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(text_vector)[0]
        confidence_score = float(np.max(probabilities) * 100)
    else:
        confidence_score = 100.0

    return {
        "predicted_category": predicted_category,
        "confidence_score": round(confidence_score, 2)
    }