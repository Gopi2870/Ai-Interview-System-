import json
from typing import Dict


def export_report_json(report: Dict[str, object]) -> str:
    """Serialize evaluation report dictionary to formatted JSON."""
    return json.dumps(report, indent=2, sort_keys=True)


def export_report_markdown(candidate: str, overall_score: float, recommendation: str) -> str:
    """Render a concise Markdown summary of an interview evaluation report."""
    return (
        f"# Interview Evaluation Report\n\n"
        f"- **Candidate:** {candidate}\n"
        f"- **Overall Score:** {overall_score}/100\n"
        f"- **Recommendation:** {recommendation}\n"
    )
