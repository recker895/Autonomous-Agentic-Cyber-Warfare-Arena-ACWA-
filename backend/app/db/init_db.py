import logging

from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.db.session import Base, engine
from app.models import EventLog, Project, Simulation, Team, User
from app.services.topology import default_topology

logger = logging.getLogger(__name__)


def init_db() -> None:
    Base.metadata.create_all(bind=engine)
    db = Session(bind=engine)
    try:
        if db.query(User).filter(User.email == "admin@acwa.local").first():
            return
        user = User(
            email="admin@acwa.local",
            name="ACWA Administrator",
            role="admin",
            hashed_password=hash_password("ChangeMe123!"),
        )
        db.add(user)
        db.flush()
        project = Project(
            name="Zero Trust Training Lab",
            description="A safe virtual network for autonomous red/blue team simulation.",
            owner_id=user.id,
            topology=default_topology(),
        )
        db.add(project)
        db.flush()
        sim = Simulation(project_id=project.id, name="Baseline Containment Drill", red_score=22, blue_score=31, governance_score=100)
        db.add(sim)
        db.flush()
        db.add_all(
            [
                EventLog(simulation_id=sim.id, team=Team.red, agent="Recon Agent", phase="Reconnaissance", severity="medium", message="Mapped virtual services in the lab.", score_delta=8, metadata_json={"safe_mode": True}),
                EventLog(simulation_id=sim.id, team=Team.blue, agent="Detection Agent", phase="Threat Detection", severity="medium", message="Detected simulated anomalous scanning behavior.", score_delta=11, metadata_json={"safe_mode": True}),
                EventLog(simulation_id=sim.id, team=Team.governance, agent="Governance Engine", phase="Governance", severity="info", message="All actions remained inside the virtual environment.", score_delta=0, metadata_json={"policy": "simulation-only"}),
            ]
        )
        db.commit()
        logger.info("Seeded ACWA database with demo credentials admin@acwa.local / ChangeMe123!")
    finally:
        db.close()
