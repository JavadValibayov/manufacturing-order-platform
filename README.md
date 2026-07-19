# Manufacturing Order Platform

A full-stack web application for submitting and tracking 3D printing manufacturing orders — built to mirror the core workflow of [FormNow by Formlabs](https://now.formlabs.com).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, Django REST Framework, JWT Auth |
| Frontend | React, Redux Toolkit, React Router |
| Database | PostgreSQL (prod) / SQLite (dev) |
| Infrastructure | Docker, Docker Compose, Nginx |
| CI/CD | GitHub Actions |
| API Docs | Auto-generated via drf-spectacular (Swagger UI) |

## Features

- JWT authentication (register, login, protected routes)
- Submit manufacturing orders with file upload (STL, OBJ, 3MF)
- Real-time order status tracking with visual timeline
- Dashboard with order stats and history
- Auto-generated REST API documentation at `/api/docs/`
- Full test suite with 4 automated backend tests

## Quick Start

```bash
# Clone and run
git clone https://github.com/JavadValibayov/manufacturing-order-platform
cd manufacturing-order-platform
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/
- API Docs: http://localhost:8000/api/docs/

## Running Tests

```bash
cd backend && python manage.py test --verbosity=2
```

## Architecture

```
React (Redux) ──► Nginx ──► Django REST API ──► SQLite/PostgreSQL
                                   │
                              JWT Auth
                                   │
                            File Storage (S3 in prod)
```
