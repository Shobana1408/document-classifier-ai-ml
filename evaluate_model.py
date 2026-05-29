from pathlib import Path
import joblib

from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import train_test_split

from preprocessing import load_and_preprocess_data


BASE_DIR = Path(__file__).resolve().parent

DATASET_PATH = BASE_DIR / "dataset" / "documents.csv"
MODEL_PATH = BASE_DIR / "trained_models" / "document_classifier.pkl"
VECTORIZER_PATH = BASE_DIR / "trained_models" / "vectorizer.pkl"


def evaluate_model():
    if not DATASET_PATH.exists():
        raise FileNotFoundError("Dataset not found inside ml/dataset/documents.csv")

    if not MODEL_PATH.exists():
        raise FileNotFoundError("Model not found. Please run train_model.py first")

    if not VECTORIZER_PATH.exists():
        raise FileNotFoundError("Vectorizer not found. Please run train_model.py first")

    df = load_and_preprocess_data(DATASET_PATH)

    X = df["text"]
    y = df["category"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y if y.value_counts().min() >= 2 else None
    )

    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)

    X_test_vectorized = vectorizer.transform(X_test)

    y_pred = model.predict(X_test_vectorized)

    accuracy = accuracy_score(y_test, y_pred)

    print("Model Evaluation Result")
    print("-----------------------")
    print(f"Accuracy: {accuracy * 100:.2f}%")

    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))


if __name__ == "__main__":
    evaluate_model()