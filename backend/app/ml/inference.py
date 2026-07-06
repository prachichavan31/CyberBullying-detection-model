import os
import re
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "vectorizer.pkl")

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECTORIZER_PATH)

DANGEROUS_KEYWORDS = [
    "kill", "destroy", "die", "murder", "hurt", "attack",
    "slap", "beat", "shoot", "bomb", "stab", "rape","fuck"
]

BULLY_KEYWORDS = [
    "idiot", "stupid", "ugly", "loser", "fool",
    "worthless", "hate you", "dumb", "moron"
]


def clean_text(text):
    text = str(text).lower()
    text = re.sub(r"http\\S+|www\\S+|https\\S+", "", text)
    text = re.sub(r"@\\w+", "", text)
    text = re.sub(r"#\\w+", "", text)
    text = re.sub(r"[^a-z0-9\\s]", " ", text)
    text = re.sub(r"\\s+", " ", text).strip()
    return text


def contains_dangerous_keywords(text):
    t = text.lower()
    return any(word in t for word in DANGEROUS_KEYWORDS)


def contains_bully_keywords(text):
    t = text.lower()
    return any(word in t for word in BULLY_KEYWORDS)


def predict_text(text):
    cleaned = clean_text(text)
    vec = vectorizer.transform([cleaned])

    prediction = int(model.predict(vec)[0])
    probability = float(model.predict_proba(vec)[0][1] * 100)

    threat_detected = contains_dangerous_keywords(cleaned)
    bully_keywords_found = contains_bully_keywords(cleaned)

    # Strengthen detection using keyword rules
    if threat_detected:
        prediction = 1
        probability = max(probability, 95.0)
    elif bully_keywords_found:
        prediction = 1
        probability = max(probability, 75.0)

    risk_level = "Low Risk"
    threat_level = "Safe"

    if threat_detected:
        risk_level = "High Risk"
        threat_level = "Dangerous"
    elif prediction == 1 and probability >= 70:
        risk_level = "Medium Risk"
        threat_level = "Moderate"

    return {
        "input_text": text,
        "cleaned_text": cleaned,
        "cyberbullying": "Yes" if prediction == 1 else "No",
        "toxicity_probability": round(probability, 2),
        "risk_level": risk_level,
        "threat_detected": threat_detected,
        "threat_level": threat_level
    }