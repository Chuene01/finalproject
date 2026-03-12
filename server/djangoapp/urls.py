from django.urls import path
from django.views.generic import TemplateView
from . import views

app_name = 'djangoapp'

urlpatterns = [
    # Static pages
    path('', TemplateView.as_view(template_name='index.html')),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),

    # Auth endpoints
    path('api/login/', views.login_user, name='login'),
    path('api/logout/', views.logout_request, name='logout'),
    path('api/register/', views.registration, name='register'),

    # Dealer endpoints
    path('api/get_dealers/', views.get_dealerships, name='get_dealers'),
    path('api/get_dealers/<str:state>/', views.get_dealerships, name='get_dealers_by_state'),
    path('api/dealer/<int:dealer_id>/', views.get_dealer_details, name='get_dealer_details'),
    path('api/review/dealer/<int:dealer_id>/', views.get_dealer_reviews, name='get_dealer_reviews'),
    path('api/add_review/', views.add_review, name='add_review'),

    # Car endpoints
    path('api/get_cars/', views.get_cars, name='get_cars'),

    # React app catch-all (serve index.html for React Router)
    path('dealers/', TemplateView.as_view(template_name='index.html')),
    path('dealer/<int:id>/', TemplateView.as_view(template_name='index.html')),
    path('postreview/<int:id>/', TemplateView.as_view(template_name='index.html')),
]
