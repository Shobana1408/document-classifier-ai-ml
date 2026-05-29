from pathlib import Path
import joblib

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

from preprocessing import load_and_preprocess_data


BASE_DIR = Path(__file__).resolve().parent

DATASET_PATH = BASE_DIR / "dataset" / "documents.csv"
MODEL_DIR = BASE_DIR / "trained_models"

MODEL_PATH = MODEL_DIR / "document_classifier.pkl"
VECTORIZER_PATH = MODEL_DIR / "vectorizer.pkl"


def train_model():
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            "documents.csv not found. Please add dataset inside ml/dataset/documents.csv"
        )

    MODEL_DIR.mkdir(exist_ok=True)

    df = load_and_preprocess_data(DATASET_PATH)

    X = df["text"]
    y = df["category"]

    if len(df) < 2:
        raise ValueError("Dataset must contain at least 2 records")

    number_of_classes = y.nunique()

    # Test size should be at least equal to number of classes
    test_size = max(0.3, number_of_classes / len(df))

    if test_size >= 0.5:
        test_size = 0.4

    stratify_value = y if y.value_counts().min() >= 2 else None

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=test_size,
        random_state=42,
        stratify=stratify_value
    )

    vectorizer = TfidfVectorizer(
        max_features=5000,
        stop_words="english"
    )

    X_train_vectorized = vectorizer.fit_transform(X_train)
    X_test_vectorized = vectorizer.transform(X_test)

    model = LogisticRegression(max_iter=1000)
    model.fit(X_train_vectorized, y_train)

    y_pred = model.predict(X_test_vectorized)

    accuracy = accuracy_score(y_test, y_pred)

    print("Model trained successfully!")
    print(f"Accuracy: {accuracy * 100:.2f}%")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, zero_division=0))

    joblib.dump(model, MODEL_PATH)
    joblib.dump(vectorizer, VECTORIZER_PATH)

    print("\nModel saved successfully!")
    print(f"Model Path: {MODEL_PATH}")
    print(f"Vectorizer Path: {VECTORIZER_PATH}")


if __name__ == "__main__":
    train_model()