from django.shortcuts import render
from django.http import HttpResponseRedirect, HttpResponse, JsonResponse
from django.contrib.auth.models import User
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from datetime import datetime
import logging
import json

from .models import CarMake, CarModel
from .restapis import get_request, analyze_review_sentiments, post_review

logger = logging.getLogger(__name__)


def get_dealerships(request, state="All"):
    """Get all dealerships or filter by state"""
    if state == "All":
        endpoint = "/fetchDealers"
    else:
        endpoint = f"/fetchDealers/{state}"

    dealerships = get_request(endpoint)
    if dealerships:
        return JsonResponse({"status": 200, "dealers": dealerships})
    return JsonResponse({"status": 500, "message": "Error fetching dealers"})


def get_dealer_details(request, dealer_id):
    """Get dealer details by ID"""
    if dealer_id:
        endpoint = f"/fetchDealer/{dealer_id}"
        dealership = get_request(endpoint)
        if dealership:
            return JsonResponse({"status": 200, "dealer": dealership})
    return JsonResponse({"status": 400, "message": "Bad Request"})


def get_dealer_reviews(request, dealer_id):
    """Get reviews for a dealer"""
    if dealer_id:
        endpoint = f"/fetchReviews/dealer/{dealer_id}"
        reviews = get_request(endpoint)
        if reviews:
            for review_detail in reviews:
                response = analyze_review_sentiments(review_detail.get('review', ''))
                review_detail['sentiment'] = response.get('sentiment', 'neutral')
            return JsonResponse({"status": 200, "reviews": reviews})
    return JsonResponse({"status": 400, "message": "Bad Request"})


def get_cars(request):
    """Get all car makes and models"""
    count = CarMake.objects.filter().count()
    print(f"Car makes count: {count}")
    if count == 0:
        initiate()

    car_models = CarModel.objects.select_related('car_make')
    cars = []
    for car_model in car_models:
        cars.append({
            "CarModel": car_model.name,
            "CarMake": car_model.car_make.name,
            "CarType": car_model.car_type,
            "ModelYear": car_model.year,
            "Seats": car_model.seats,
        })
    return JsonResponse({"CarModels": cars})


@csrf_exempt
def login_user(request):
    """Handle user login"""
    data = json.loads(request.body)
    username = data.get('userName')
    password = data.get('password')
    user = authenticate(username=username, password=password)
    data = {"userName": username}
    if user is not None:
        login(request, user)
        data = {"userName": username, "status": "Authenticated"}
    return JsonResponse(data)


def logout_request(request):
    """Handle user logout"""
    data = {"userName": ""}
    if request.user.is_authenticated:
        data = {"userName": request.user.username}
        logout(request)
    return JsonResponse(data)


@csrf_exempt
def registration(request):
    """Handle user registration"""
    data = json.loads(request.body)
    username = data.get('userName')
    password = data.get('password')
    first_name = data.get('firstName')
    last_name = data.get('lastName')
    email = data.get('email')

    username_exist = False
    email_exist = False

    try:
        User.objects.get(username=username)
        username_exist = True
    except Exception:
        logger.debug(f"{username} is new user")

    if not username_exist:
        user = User.objects.create_user(
            username=username,
            first_name=first_name,
            last_name=last_name,
            password=password,
            email=email,
        )
        login(request, user)
        return JsonResponse({"userName": username, "status": "Authenticated"})
    else:
        return JsonResponse({"userName": username, "error": "Already Registered"})


@csrf_exempt
def add_review(request):
    """Add a review for a dealer"""
    if request.user.is_anonymous:
        return JsonResponse({"status": 403, "message": "Unauthorized"})
    data = json.loads(request.body)
    try:
        response = post_review(data)
        return JsonResponse({"status": 200})
    except Exception as e:
        logger.error(f"Error in add_review: {e}")
        return JsonResponse({"status": 401, "message": "Error in posting review"})


def about(request):
    return render(request, 'About.html')


def contact(request):
    return render(request, 'Contact.html')


def index(request):
    return render(request, 'index.html')


def initiate():
    """Initialize car makes and models in the database"""
    car_make_data = [
        {"name": "Toyota", "description": "Japanese automotive manufacturer", "country": "Japan", "year": 1937},
        {"name": "Ford", "description": "American multinational automaker", "country": "USA", "year": 1903},
        {"name": "Chevrolet", "description": "American automobile division of GM", "country": "USA", "year": 1911},
        {"name": "Honda", "description": "Japanese public multinational conglomerate", "country": "Japan", "year": 1948},
        {"name": "BMW", "description": "German multinational company", "country": "Germany", "year": 1916},
    ]

    car_make_objs = []
    for data in car_make_data:
        car_make_objs.append(
            CarMake(
                name=data['name'],
                description=data['description'],
                country_of_origin=data['country'],
                founded_year=data['year'],
            )
        )
    CarMake.objects.bulk_create(car_make_objs)

    toyota = CarMake.objects.get(name="Toyota")
    ford = CarMake.objects.get(name="Ford")
    chevrolet = CarMake.objects.get(name="Chevrolet")
    honda = CarMake.objects.get(name="Honda")
    bmw = CarMake.objects.get(name="BMW")

    car_model_data = [
        {"car_make": toyota, "name": "Camry", "type": "SEDAN", "year": 2023, "seats": 5},
        {"car_make": toyota, "name": "RAV4", "type": "SUV", "year": 2023, "seats": 5},
        {"car_make": toyota, "name": "Highlander", "type": "SUV", "year": 2022, "seats": 8},
        {"car_make": ford, "name": "F-150", "type": "PICKUP", "year": 2023, "seats": 5},
        {"car_make": ford, "name": "Mustang", "type": "COUPE", "year": 2023, "seats": 4},
        {"car_make": ford, "name": "Explorer", "type": "SUV", "year": 2022, "seats": 7},
        {"car_make": chevrolet, "name": "Malibu", "type": "SEDAN", "year": 2023, "seats": 5},
        {"car_make": chevrolet, "name": "Equinox", "type": "SUV", "year": 2023, "seats": 5},
        {"car_make": honda, "name": "Civic", "type": "SEDAN", "year": 2023, "seats": 5},
        {"car_make": honda, "name": "CR-V", "type": "SUV", "year": 2023, "seats": 5},
        {"car_make": bmw, "name": "3 Series", "type": "SEDAN", "year": 2023, "seats": 5},
        {"car_make": bmw, "name": "X5", "type": "SUV", "year": 2023, "seats": 5},
    ]

    car_model_objs = []
    for data in car_model_data:
        car_model_objs.append(
            CarModel(
                car_make=data['car_make'],
                name=data['name'],
                car_type=data['type'],
                year=data['year'],
                seats=data['seats'],
            )
        )
    CarModel.objects.bulk_create(car_model_objs)
