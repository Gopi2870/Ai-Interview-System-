from enum import Enum
from typing import Dict, Set


class SessionState(str, Enum):
    CREATED = "created"
    IN_PROGRESS = "in_progress"
    PAUSED = "paused"
    COMPLETED = "completed"
    EVALUATED = "evaluated"


ALLOWED_TRANSITIONS: Dict[SessionState, Set[SessionState]] = {
    SessionState.CREATED: {SessionState.IN_PROGRESS},
    SessionState.IN_PROGRESS: {SessionState.PAUSED, SessionState.COMPLETED},
    SessionState.PAUSED: {SessionState.IN_PROGRESS, SessionState.COMPLETED},
    SessionState.COMPLETED: {SessionState.EVALUATED},
    SessionState.EVALUATED: set(),
}


class InterviewSessionFSM:
    """Enforce valid lifecycle transitions for interview sessions."""

    def __init__(self, initial: SessionState = SessionState.CREATED):
        self.state = initial

    def transition(self, target: SessionState) -> SessionState:
        if target not in ALLOWED_TRANSITIONS[self.state]:
            raise ValueError(f"Invalid transition from {self.state.value} to {target.value}")
        self.state = target
        return self.state
