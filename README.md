# Autonomous Agentic Cyber Warfare Arena (ACWA)

ACWA is a full-stack virtual cybersecurity simulation platform for safe red team, blue team, and governance exercises.

## Stack

- FastAPI backend with Swagger docs
- React, TypeScript, Tailwind CSS frontend
- PostgreSQL database
- Docker Compose orchestration

## Run

```bash
docker-compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend health: http://localhost:8000/health
- Swagger docs: http://localhost:8000/docs

Demo credentials:

```text
admin@acwa.local
ChangeMe123!
```

## Project Layout

```text
backend/    FastAPI app, clean architecture layers, simulation services
frontend/   React TypeScript dashboard
database/   PostgreSQL initialization and sample data
docs/       Architecture and API notes
docker/     Backend and frontend Dockerfiles plus nginx config
```

## Features

- JWT user authentication
- Dashboard metrics
- Simulation project creation and management
- Virtual network topology viewer
- Simulated Red Team AI agents for reconnaissance, exploitation, and lateral movement
- Simulated Blue Team AI agents for threat detection, incident response, and recovery
- Governance scoring and policy event logs
- Real-time-style event log refresh after each simulation advance
- Attack timeline visualization
- Analytics dashboard
- REST APIs with Swagger documentation
- Responsive UI

## Safety Boundary

This project is a virtual simulation environment. Agent activity is represented as controlled event records and scoring logic. It does not perform real scanning, exploitation, lateral movement, payload execution, or network targeting.

## Local Development Without Docker

Backend:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```
