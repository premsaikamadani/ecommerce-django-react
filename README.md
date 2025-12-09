# Shop - E-commerce Full Stack (Skeleton)

This repository contains a minimal, runnable skeleton for an E-commerce application using:
- Django REST Framework (backend)
- SQLite (default) but docker-compose includes PostgreSQL
- React (frontend)
- JWT authentication (endpoints included)
- Docker + docker-compose ready

## Quickstart (local)
1. Build with docker-compose:
   docker compose build
   docker compose up

2. Backend admin:
   - Applies migrations automatically if you run manage.py migrate inside container. For quick local dev, you can run backend without docker using SQLite:
     cd shop-backend
     python -m venv venv
     source venv/bin/activate
     pip install -r requirements.txt
     python manage.py migrate
     python manage.py createsuperuser
     python manage.py runserver

3. Frontend:
   cd shop-frontend
   npm install
   npm start

## Notes
- This is a starter skeleton. Expand models, validations, and production settings before deploying.
