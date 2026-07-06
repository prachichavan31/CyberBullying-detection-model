import os
import re
import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
import sklearn.feature_extraction.text
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "labeled_data.csv")
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "vectorizer.pkl")


def clean_text(text):
    text = str(text).lower()
    text = re.sub(r"http\\S+|www\\S+|https\\S+", "", text)
    text = re.sub(r"@\\w+", "", text)
    text = re.sub(r"#\\w+", "", text)
    text = re.sub(r"[^a-z0-9\\s]", " ", text)
    text = re.sub(r"\\s+", " ", text).strip()
    return text


def main():
    print("Loading dataset from:", DATA_PATH)
    df = pd.read_csv(DATA_PATH)

    print("\\nColumns:", df.columns.tolist())
    print(df.head())

    # tweet = text column
    df["clean_text"] = df["tweet"].apply(clean_text)

    # Convert to binary:
    # class 0 = hate speech -> bully
    # class 1 = offensive language -> bully
    # class 2 = neither -> not bully
    df["label"] = df["class"].apply(lambda x: 0 if x == 2 else 1)

    print("\\nBinary label distribution:")
    print(df["label"].value_counts())

    X = df["clean_text"]
    y = df["label"]

    vectorizer = sklearn.feature_extraction.text.TfidfVectorizer(
        max_features=5000,
        ngram_range=(1, 2),
        stop_words="english"
    )
    X_vec = vectorizer.fit_transform(X)

    X_train, X_test, y_train, y_test = train_test_split(
        X_vec, y, test_size=0.2, random_state=42, stratify=y
    )

    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)

    print("\\nAccuracy:", accuracy_score(y_test, y_pred))
    print("\\nClassification Report:")
    print(classification_report(y_test, y_pred))
    print("\\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    joblib.dump(model, MODEL_PATH)
    joblib.dump(vectorizer, VECTORIZER_PATH)

    print("\\nModel saved to:", MODEL_PATH)
    print("Vectorizer saved to:", VECTORIZER_PATH)


if __name__ == "__main__":
    main()