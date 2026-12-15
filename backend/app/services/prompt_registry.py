from typing import Dict


TEMPLATES: Dict[str, str] = {
    "interview_question:v1": (
        "Role: {role}\nDifficulty: {difficulty}\nTopic: {topic}\n"
        "Ask one concise, practical interview question tailored to the candidate's background."
    ),
    "answer_evaluation:v1": (
        "Evaluate the answer to '{question}' on Technical Accuracy (0-100), "
        "Clarity (0-100), and Depth (0-100). Answer: {answer}"
    ),
    "resume_tailored:v1": (
        "Given candidate skills [{skills}] and target role {role}, generate a scenario-based question."
    ),
}


def render_prompt(template_key: str, **variables: str) -> str:
    if template_key not in TEMPLATES:
        raise KeyError(f"Unknown prompt template: {template_key}")
    return TEMPLATES[template_key].format(**variables)
