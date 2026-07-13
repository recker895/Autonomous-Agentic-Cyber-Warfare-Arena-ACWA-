from fastapi import APIRouter

from app.api.routes import analytics, auth, events, projects, simulations

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(projects.router)
api_router.include_router(simulations.router)
api_router.include_router(events.router)
api_router.include_router(analytics.router)
