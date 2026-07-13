from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.entities import SimulationStatus, Team


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserCreate(BaseModel):
    email: EmailStr
    name: str = Field(min_length=2, max_length=120)
    password: str = Field(min_length=8, max_length=128)


class UserRead(BaseModel):
    id: int
    email: EmailStr
    name: str
    role: str

    model_config = ConfigDict(from_attributes=True)


class ProjectCreate(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    description: str = ""
    topology: dict | None = None


class ProjectRead(BaseModel):
    id: int
    name: str
    description: str
    topology: dict
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class SimulationCreate(BaseModel):
    project_id: int
    name: str = Field(min_length=2, max_length=160)


class SimulationRead(BaseModel):
    id: int
    project_id: int
    name: str
    status: SimulationStatus
    red_score: float
    blue_score: float
    governance_score: float
    created_at: datetime
    started_at: datetime | None
    completed_at: datetime | None

    model_config = ConfigDict(from_attributes=True)


class EventRead(BaseModel):
    id: int
    simulation_id: int
    team: Team
    agent: str
    phase: str
    severity: str
    message: str
    score_delta: float
    metadata_json: dict
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class AnalyticsRead(BaseModel):
    projects: int
    simulations: int
    running_simulations: int
    events: int
    average_governance_score: float
    red_total: float
    blue_total: float
