from typing import Dict, List

PILLARS: Dict[str, tuple[str, ...]] = {
    "scalability": ("load balancer", "sharding", "partition", "horizontal"),
    "reliability": ("replication", "failover", "retry", "circuit breaker"),
    "caching": ("redis", "cache", "cdn", "ttl"),
    "observability": ("metrics", "logging", "tracing", "monitoring"),
}


def evaluate_system_design(response_text: str) -> Dict[str, object]:
    """Score a system design response across 4 architectural pillars."""
    lowered = response_text.lower()
    covered: List[str] = []
    missing: List[str] = []
    for pillar, keywords in PILLARS.items():
        if any(kw in lowered for kw in keywords):
            covered.append(pillar)
        else:
            missing.append(pillar)
    score = round((len(covered) / len(PILLARS)) * 100.0, 1)
    return {"score": score, "covered_pillars": covered, "missing_pillars": missing}
