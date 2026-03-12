import requests
import os
from dotenv import load_dotenv

load_dotenv()

backend_url = os.getenv('backend_url', 'http://localhost:3030')
sentiment_analyzer_url = os.getenv('sentiment_analyzer_url', 'http://localhost:5050')


def get_request(endpoint, **kwargs):
    params = ""
    if kwargs:
        for key, value in kwargs.items():
            params += f"{key}={value}&"

    request_url = f"{backend_url}{endpoint}?{params}"
    print(f"GET from {request_url}")
    try:
        response = requests.get(request_url)
        return response.json()
    except Exception as e:
        print(f"Network exception occurred: {e}")
        return None


def analyze_review_sentiments(text):
    request_url = f"{sentiment_analyzer_url}/analyze/{text}"
    print(f"Analyzing sentiment: {request_url}")
    try:
        response = requests.get(request_url)
        return response.json()
    except Exception as e:
        print(f"Unexpected error: {e}")
        return {"sentiment": "unknown"}


def post_review(data_dict):
    request_url = f"{backend_url}/insertReview"
    try:
        response = requests.post(request_url, json=data_dict)
        print(f"Response: {response.status_code}")
        return response.json()
    except Exception as e:
        print(f"Network exception occurred: {e}")
        return None
