import re
import pandas as pd


def clean_text(text):
    text = str(text).lower()
    text = re.sub(r"http\S+", " ", text)
    text = re.sub(r"[^a-zA-Z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def load_and_preprocess_data(csv_path):
    df = pd.read_csv(csv_path)

    # Expected columns: text, category
    if "text" not in df.columns or "category" not in df.columns:
        raise ValueError("Dataset must contain 'text' and 'category' columns")

    df = df.dropna(subset=["text", "category"])

    df["text"] = df["text"].apply(clean_text)

    return df