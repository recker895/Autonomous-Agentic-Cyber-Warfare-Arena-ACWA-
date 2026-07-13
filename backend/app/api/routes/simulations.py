from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models import Project, Simulation, User
from app.schemas import SimulationCreate, SimulationRead
from app.services.simulation_engine import advance_simulation, start_simulation

router = APIRouter(prefix="/simulations", tags=["simulations"])


@router.get("", response_model=list[SimulationRead])
def list_simulations(db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> list[Simulation]:
    return (
        db.query(Simulation)
        .join(Project)
        .filter(Project.owner_id == user.id)
        .order_by(Simulation.created_at.desc())
        .all()
    )


@router.post("", response_model=SimulationRead, status_code=201)
def create_simulation(payload: SimulationCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> Simulation:
    project = db.query(Project).filter(Project.id == payload.project_id, Project.owner_id == user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    sim = Simulation(project_id=project.id, name=payload.name)
    db.add(sim)
    db.commit()
    db.refresh(sim)
    return sim


@router.post("/{simulation_id}/start", response_model=SimulationRead)
def start(simulation_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> Simulation:
    sim = _get_owned_simulation(db, simulation_id, user)
    return start_simulation(db, sim)


@router.post("/{simulation_id}/advance", response_model=SimulationRead)
def advance(simulation_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> Simulation:
    sim = _get_owned_simulation(db, simulation_id, user)
    return advance_simulation(db, sim)


def _get_owned_simulation(db: Session, simulation_id: int, user: User) -> Simulation:
    sim = db.query(Simulation).join(Project).filter(Simulation.id == simulation_id, Project.owner_id == user.id).first()
    if not sim:
        raise HTTPException(status_code=404, detail="Simulation not found")
    return sim
