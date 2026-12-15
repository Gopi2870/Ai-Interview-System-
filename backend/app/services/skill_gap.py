from typing import Dict, List


LEARNING_RESOURCES: Dict[str, str] = {
    "docker": "Build and containerize a FastAPI + React multi-container app with Docker Compose.",
    "kubernetes": "Deploy a stateless API with health probes and HPA autoscaling.",
    "redis": "Implement sliding-window rate limiting and response caching with Redis.",
    "typescript": "Convert a React module to strict TypeScript interfaces and generics.",
}


def generate_skill_gap_plan(candidate_skills: List[str], target_skills: List[str]) -> Dict[str, object]:
    have = {s.lower() for s in candidate_skills}
    missing = [s for s in target_skills if s.lower() not in have]
    recommendations = [
        {
            "skill": skill,
            "action": LEARNING_RESOURCES.get(
                skill.lower(),
                f"Complete a hands-on project demonstrating {skill}.",
            ),
        }
        for skill in missing
    ]
    return {"missing_skills": missing, "recommendations": recommendations}
