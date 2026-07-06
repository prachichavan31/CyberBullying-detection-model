from textblob import TextBlob
from app.ml.inference import predict_text


def analyze_text(text: str):
    result = predict_text(text)

    polarity = TextBlob(text).sentiment.polarity

    if polarity > 0.1:
        sentiment = "Positive"
        sentiment_score = round(polarity * 100, 2)
    elif polarity < -0.1:
        sentiment = "Negative"
        sentiment_score = round(abs(polarity) * 100, 2)
    else:
        sentiment = "Neutral"
        sentiment_score = 50.0

    # Upgrade risk if sentiment is strongly negative and already bullying
    if result["cyberbullying"] == "Yes" and sentiment == "Negative":
        if result["risk_level"] == "Low Risk":
            result["risk_level"] = "Medium Risk"
            result["threat_level"] = "Moderate"

    result["sentiment"] = sentiment
    result["sentiment_score"] = sentiment_score

    return result