# Adaptive Travel Guide

**English** | [Українська](README.uk.md)

A web application that recommends places to visit based on the user's interests. It compares the traveller's profile with descriptions of places using semantic search, then helps to build a trip plan with a route on the map.

**[Open the live website](https://adaptive-travel-guide.vercel.app)**

> The backend runs on a free hosting plan and goes to sleep when idle, so the first request may take up to a minute.

![Home page](frontend/src/assets/Screen_home.webp)

| Recommendations                                                      | Trip plan                                                       |
| -------------------------------------------------------------------- | --------------------------------------------------------------- |
| ![Personalized recommendations](frontend/src/assets/Screen_rec.webp) | ![Trip plan with a route](frontend/src/assets/Screen_plan.webp) |

## Features

- Personalized recommendations of places based on interests and travel style
- Trip plans with dates and selected places
- Driving route between the places on an interactive map
- Current weather and exchange rate for the destination
- Registration and login by email or with Google
- Ukrainian and English interface, light and dark themes

## Tech stack

- **Backend:** Python 3.12, Django 6, Django REST Framework, PostgreSQL (Neon), pgvector
- **Recommendations:** Sentence Transformers (`paraphrase-multilingual-MiniLM-L12-v2`)
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, React Leaflet
- **Localization:** react-i18next, django-modeltranslation
- **Authentication:** JWT in cookies, Google OAuth
- **External services:** OSRM (routes), OpenWeather, exchange rates API
- **API documentation:** drf-spectacular (OpenAPI 3.0, Swagger UI)
- **Deployment:** Docker, Render (backend), Vercel (frontend)

## How recommendations work

1. The description of each place is converted into a 384-dimensional vector and stored in PostgreSQL.
2. The user's selected interests and free-text wishes are converted into the same kind of vector.
3. pgvector sorts the places of the chosen city by cosine distance to the user's vector, and the closest ones are shown.
4. If few places are similar enough, the list is filled up with the next closest ones.
5. If the user has no vector yet, places from the selected categories go first.

**Note:** generating vectors is turned off in production because of the hosting memory limit (512 MB). They are calculated locally and saved to the database, and production only uses the stored vectors. To run everything, including vector generation, start the project locally.

## Getting started

### Requirements

- PostgreSQL with the [pgvector](https://github.com/pgvector/pgvector) extension, or a [Neon](https://neon.tech) database
- Docker and Docker Compose, **or** Python 3.12+ and Node.js 20.19+

### 1. Clone the repository

```bash
git clone https://github.com/olyflower/adaptive-travel-guide
cd adaptive-travel-guide
```

### 2. Prepare the database

Run this once in your database:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### 3. Set the environment variables

Create `backend/.env` and `frontend/.env` from the `.env.example` files in the same folders and fill in your values.

Docker Compose does not start a database. If PostgreSQL runs on your computer, `DB_HOST=localhost` will not work from the container: use a Neon database or your computer's address.

### 4a. Run with Docker

```bash
docker compose up --build
```

Migrations are applied automatically. Create an administrator in a second terminal:

```bash
docker compose exec backend python manage.py createsuperuser
```

### 4b. Run without Docker

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000
```

Frontend, in a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

### Local addresses

- Website: http://localhost:5173
- API: http://localhost:8000
- API documentation: http://localhost:8000/api/docs/
- Admin panel: http://localhost:8000/admin/ (the path can be changed with `ADMIN_PATH` in `backend/.env`)

A new database has no places. Add cities, categories and places in the admin panel.

## License

[MIT](LICENSE)
