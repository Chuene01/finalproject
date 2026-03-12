"""
Sentiment Analyzer Microservice
Deployed on IBM Cloud Code Engine
"""
from flask import Flask, jsonify
import os

app = Flask(__name__)


def analyze_sentiment(text):
    """
    Simple rule-based sentiment analysis.
    In production, this uses IBM Watson NLU.
    """
    text_lower = text.lower()

    positive_words = [
        "fantastic", "excellent", "great", "good", "amazing", "wonderful",
        "outstanding", "superb", "brilliant", "perfect", "love", "best",
        "awesome", "happy", "satisfied", "recommend", "helpful", "friendly",
        "professional", "pleased", "impressed", "fantastic", "top"
    ]

    negative_words = [
        "terrible", "horrible", "awful", "bad", "worst", "poor", "disappointing",
        "frustrated", "angry", "unhappy", "waste", "rude", "unprofessional",
        "slow", "broken", "defective", "scam", "avoid", "never", "hate"
    ]

    pos_count = sum(1 for word in positive_words if word in text_lower)
    neg_count = sum(1 for word in negative_words if word in text_lower)

    if pos_count > neg_count:
        return "positive"
    elif neg_count > pos_count:
        return "negative"
    else:
        return "neutral"


@app.route("/analyze/<text>", methods=["GET"])
def analyze(text):
    sentiment = analyze_sentiment(text)
    return jsonify({"sentiment": sentiment, "text": text})


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"})


@app.route("/", methods=["GET"])
def index():
    return jsonify({"message": "Sentiment Analyzer Service is running!"})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5050))
    app.run(host="0.0.0.0", port=port, debug=False)
