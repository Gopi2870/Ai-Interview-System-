import pytest
from app.services.session_fsm import InterviewSessionFSM, SessionState


def test_valid_session_transitions():
    fsm = InterviewSessionFSM()
    assert fsm.transition(SessionState.IN_PROGRESS) == SessionState.IN_PROGRESS
    assert fsm.transition(SessionState.PAUSED) == SessionState.PAUSED
    assert fsm.transition(SessionState.IN_PROGRESS) == SessionState.IN_PROGRESS
    assert fsm.transition(SessionState.COMPLETED) == SessionState.COMPLETED
    assert fsm.transition(SessionState.EVALUATED) == SessionState.EVALUATED


def test_invalid_session_transition():
    fsm = InterviewSessionFSM()
    with pytest.raises(ValueError):
        fsm.transition(SessionState.EVALUATED)
