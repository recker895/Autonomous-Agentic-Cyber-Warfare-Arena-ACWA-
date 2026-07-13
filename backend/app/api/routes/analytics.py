from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models import EventLog, Project, Simulation, SimulationStatus, User
from app.schemas import AnalyticsRead

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("", response_model=AnalyticsRead)
def analytics(db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> AnalyticsRead:
    project_ids = [row[0] for row in db.query(Project.id).filter(Project.owner_id == user.id).all()]
    simulations = db.query(Simulation).filter(Simulation.project_id.in_(project_ids)) if project_ids else db.query(Simulation).filter(False)
    sim_ids = [row[0] for row in simulations.with_entities(Simulation.id).all()]
    avg_governance = simulations.with_entities(func.avg(Simulation.governance_score)).scalar() or 0
    red_total = simulations.with_entities(func.sum(Simulation.red_score)).scalar() or 0
    blue_total = simulations.with_entities(func.sum(Simulation.blue_score)).scalar() or 0
    events = db.query(EventLog).filter(EventLog.simulation_id.in_(sim_ids)).count() if sim_ids else 0
    return AnalyticsRead(
        projects=len(project_ids),
        simulations=simulations.count(),
        running_simulations=simulations.filter(Simulation.status == SimulationStatus.running).count(),
        events=events,
        average_governance_score=round(float(avg_governance), 1),
        red_total=round(float(red_total), 1),
        blue_total=round(float(blue_total), 1),
    )
