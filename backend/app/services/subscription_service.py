from typing import Dict, Set

PLAN_FEATURES: Dict[str, Set[str]] = {
    "free": {"basic_interview", "resume_upload"},
    "pro": {"basic_interview", "resume_upload", "voice_analysis", "coding_lab", "pdf_export"},
    "enterprise": {"*"},
}


def has_plan_feature(plan: str, feature: str) -> bool:
    features = PLAN_FEATURES.get(plan.lower(), set())
    return "*" in features or feature in features
