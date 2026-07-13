# ACWA Architecture

ACWA is organized as a clean, service-oriented full-stack application.

## Backend

- `app/api`: FastAPI routers and request dependencies.
- `app/core`: configuration, security, and logging.
- `app/db`: SQLAlchemy session setup and startup seed routine.
- `app/models`: persistence entities.
- `app/schemas`: request and response DTOs.
- `app/services`: domain behavior for topology and simulation scoring.

The simulation engine produces deterministic safe-mode events. It models red team and blue team agent outcomes, governance scoring, and timeline logs without running real exploit code, scanning external systems, or creating offensive payloads.

## Frontend

- `src/api`: typed API client.
- `src/components`: reusable dashboard panels.
- `src/pages`: application shell and workflows.
- `src/types`: shared TypeScript interfaces.

## Data Flow

1. The user signs in and receives a JWT.
2. Projects store virtual topology definitions.
3. Simulations belong to projects and track red, blue, and governance scores.
4. Advancing a simulation appends red, blue, and governance events.
5. The dashboard renders topology, metrics, logs, and the attack timeline.

## Safety Boundary

ACWA is intentionally a virtual arena. All agent activity is represented as metadata and scoring events. The system should not be extended to target real infrastructure from inside this project.
