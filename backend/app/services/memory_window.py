from typing import Dict, List


def trim_conversation_window(messages: List[Dict[str, str]], max_turns: int = 8) -> List[Dict[str, str]]:
    """Keep system messages plus the most recent max_turns conversation messages."""
    system_msgs = [m for m in messages if m.get("role") == "system"]
    other_msgs = [m for m in messages if m.get("role") != "system"]
    return system_msgs + other_msgs[-max_turns:]
