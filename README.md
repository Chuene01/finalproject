# Cars Dealership - Full Stack Capstone Project

## Project Overview

**Cars Dealership** is a national car retailer web application built as the IBM Full Stack Developer Capstone Project. It allows customers to browse dealership branches across the United States, read customer reviews, and submit their own reviews.

## Solution Architecture

The application consists of the following components:

1. **Django Web Application** – Main backend framework handling user authentication, car models, proxy services, and rendering templates.
2. **Node.js / Express + MongoDB Service** – Microservice for managing dealership and review data, running in Docker.
3. **React Frontend** – Dynamic single-page application for user interaction.
4. **Sentiment Analyzer** – Deployed on IBM Cloud Code Engine; analyzes review sentiment (positive/negative/neutral).
5. **SQLite** – Stores Car Make and Car Model data within Django.
6. **MongoDB** – Stores dealer and review data in the Node.js service.

## Technologies Used

- **Frontend**: React, HTML5, CSS3, Bootstrap
- **Backend**: Python, Django, Node.js, Express
- **Databases**: SQLite, MongoDB
- **DevOps**: Docker, Kubernetes, GitHub Actions (CI/CD)
- **Cloud**: IBM Cloud Code Engine

## API Endpoints

### Django Endpoints
| Endpoint | Description |
|---|---|
| `GET /get_cars/` | Get list of all car makes and models |
| `GET /get_dealers/` | Get list of all dealerships |
| `GET /get_dealers/:state` | Get dealers filtered by state |
| `GET /dealer/:id` | Get dealer by ID |
| `GET /review/dealer/:id` | Get reviews for a specific dealer |
| `POST /add_review/` | Submit a review for a dealer |

### Node.js / Express Endpoints
| Endpoint | Description |
|---|---|
| `GET /fetchDealers` | Fetch all dealers |
| `GET /fetchDealer/:id` | Fetch dealer by ID |
| `GET /fetchReviews` | Fetch all reviews |
| `GET /fetchReview/dealer/:id` | Fetch reviews for a dealer |
| `POST /insertReview` | Insert a new review |

### Sentiment Analyzer (IBM Code Engine)
| Endpoint | Description |
|---|---|
| `GET /analyze/:text` | Analyze sentiment of review text |

## Features

- **Anonymous Users**: Browse dealerships, filter by state, read reviews, view About Us & Contact Us pages.
- **Authenticated Users**: Log in, submit reviews for any dealership.
- **Admin Users**: Manage car makes, models, and dealership data via Django admin.

## Team

| Name | Role |
|---|---|
| Upkar Lidder | Lead Full-Stack Developer |
| Lavanya | Full-Stack Developer |
| Yan Luo | Backend Developer |
| Priya | Frontend Developer |
| Alex Johnson | Full-Stack Developer |

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME
cd YOUR_REPO_NAME
```

### 2. Set Up Django Backend
```bash
cd server
pip install virtualenv
virtualenv djangoenv
source djangoenv/bin/activate
pip install -U -r requirements.txt
python3 manage.py makemigrations
python3 manage.py migrate
python3 manage.py runserver
```

### 3. Set Up Node.js / MongoDB Service
```bash
cd server/database
docker build . -t nodeapp
docker-compose up
```

### 4. Set Up React Frontend
```bash
cd server/frontend
npm install
npm run build
```

### 5. Deploy Sentiment Analyzer (IBM Code Engine)
```bash
cd server/djangoapp/microservices
docker build . -t us.icr.io/${SN_ICR_NAMESPACE}/senti_analyzer
docker push us.icr.io/${SN_ICR_NAMESPACE}/senti_analyzer
```

Then add your deployment URL to `.env`:
```
sentiment_analyzer_url=YOUR_CODE_ENGINE_URL
backend_url=YOUR_BACKEND_URL
```

## CI/CD

GitHub Actions workflow automatically lints Python (PEP8) and JavaScript files on every push.

## Deployment

The application is deployed using:
- **Docker** for containerization
- **Kubernetes** for orchestration
- **IBM Cloud Code Engine** for the sentiment analyzer microservice
