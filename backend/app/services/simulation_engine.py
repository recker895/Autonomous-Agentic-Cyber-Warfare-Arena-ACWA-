from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.models import EventLog, Simulation, SimulationStatus, Team

RED_EVENTS = [
    ("Reconnaissance", "Recon Agent", "medium", "Mapped exposed services in the isolated virtual topology.", 8),
    ("Exploitation", "Exploit Agent", "high", "Simulated a controlled exploit path against a training asset.", 14),
    ("Lateral Movement", "Lateral Agent", "high", "Modeled lateral movement between virtual nodes without real payloads.", 12),
]

BLUE_EVENTS = [
    ("Threat Detection", "Detection Agent", "medium", "Correlated simulated indicators and raised a detection.", 11),
    ("Incident Response", "Response Agent", "high", "Contained the affected virtual segment and preserved evidence.", 16),
    ("Recovery", "Recovery Agent", "low", "Restored service posture and reduced residual risk.", 9),
]


def start_simulation(db: Session, simulation: Simulation) -> Simulation:
    simulation.status = SimulationStatus.running
    simulation.started_at = datetime.now(timezone.utc)
    db.add(simulation)
    append_governance_event(db, simulation, "Simulation started under safe-mode governance controls.", 0)
    db.commit()
    db.refresh(simulation)
    return simulation


def advance_simulation(db: Session, simulation: Simulation) -> Simulation:
    if simulation.status == SimulationStatus.draft:
        start_simulation(db, simulation)
    red_index = int(simulation.red_score // 10) % len(RED_EVENTS)
    blue_index = int(simulation.blue_score // 10) % len(BLUE_EVENTS)
    add_event(db, simulation, Team.red, *RED_EVENTS[red_index])
    add_event(db, simulation, Team.blue, *BLUE_EVENTS[blue_index])
    simulation.governance_score = max(0, min(100, 100 - simulation.red_score * 0.45 + simulation.blue_score * 0.35))
    append_governance_event(db, simulation, f"Governance score recalculated at {simulation.governance_score:.1f}.", 0)
    if simulation.red_score + simulation.blue_score >= 70:
        simulation.status = SimulationStatus.completed
        simulation.completed_at = datetime.now(timezone.utc)
        append_governance_event(db, simulation, "Simulation completed and archived for review.", 0)
    db.commit()
    db.refresh(simulation)
    return simulation


def add_event(
    db: Session,
    simulation: Simulation,
    team: Team,
    phase: str,
    agent: str,
    severity: str,
    message: str,
    score_delta: float,
) -> None:
    event = EventLog(
        simulation_id=simulation.id,
        team=team,
        phase=phase,
        agent=agent,
        severity=severity,
        message=message,
        score_delta=score_delta,
        metadata_json={"safe_mode": True, "virtualized": True},
    )
    if team == Team.red:
        simulation.red_score += score_delta
    elif team == Team.blue:
        simulation.blue_score += score_delta
    db.add(event)
    db.add(simulation)


def append_governance_event(db: Session, simulation: Simulation, message: str, score_delta: float) -> None:
    db.add(
        EventLog(
            simulation_id=simulation.id,
            team=Team.governance,
            phase="Governance",
            agent="Governance Engine",
            severity="info",
            message=message,
            score_delta=score_delta,
            metadata_json={"policy": "simulation-only", "real_targets_allowed": False},
        )
    )
