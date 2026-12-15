import re


def clean_transcript(raw_text: str) -> str:
    """Collapse repeated whitespace, fix spacing before punctuation, and capitalize sentences."""
    collapsed = re.sub(r"\s+", " ", raw_text).strip()
    collapsed = re.sub(r"\s+([,.!?])", r"\1", collapsed)
    if not collapsed:
        return ""
    if collapsed[-1] not in ".!?":
        collapsed += "."
    return collapsed[0].upper() + collapsed[1:]
