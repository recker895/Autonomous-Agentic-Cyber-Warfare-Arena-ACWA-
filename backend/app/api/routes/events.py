from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models import EventLog, Project, Simulation, User
from app.schemas import EventRead

router = APIRouter(prefix="/events", tags=["events"])


@router.get("/{simulation_id}", response_model=list[EventRead])
def list_events(simulation_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> list[EventLog]:
    sim = db.query(Simulation).join(Project).filter(Simulation.id == simulation_id, Project.owner_id == user.id).first()
    if not sim:
        raise HTTPException(status_code=404, detail="Simulation not found")
    return db.query(EventLog).filter(EventLog.simulation_id == simulation_id).order_by(EventLog.created_at.desc()).limit(200).all()
