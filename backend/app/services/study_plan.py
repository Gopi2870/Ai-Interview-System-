from typing import Dict, List


def generate_study_plan(weak_topics: List[str], weeks: int = 4) -> List[Dict[str, object]]:
    """Build a multi-week interview preparation schedule prioritizing weak topics."""
    topics = weak_topics or ["data structures", "system design", "behavioral STAR"]
    plan: List[Dict[str, object]] = []
    for week in range(1, weeks + 1):
        focus = topics[(week - 1) % len(topics)]
        plan.append({
            "week": week,
            "focus_topic": focus,
            "goal": f"Complete 3 timed mock drills and review {focus} fundamentals.",
        })
    return plan
