from dataclasses import dataclass
from typing import List, Optional


@dataclass(frozen=True)
class CodingChallenge:
    id: str
    title: str
    difficulty: str
    function_name: str
    prompt: str
    starter_code: str


CHALLENGES: List[CodingChallenge] = [
    CodingChallenge(
        id="two-sum",
        title="Two Sum",
        difficulty="easy",
        function_name="two_sum",
        prompt="Return indices of the two numbers in nums that add up to target.",
        starter_code="def two_sum(nums, target):\n    pass\n",
    ),
    CodingChallenge(
        id="valid-parentheses",
        title="Valid Parentheses",
        difficulty="easy",
        function_name="is_valid",
        prompt="Determine if the input bracket string is properly closed and nested.",
        starter_code="def is_valid(s):\n    pass\n",
    ),
    CodingChallenge(
        id="lru-cache-capacity",
        title="LRU Cache Design",
        difficulty="medium",
        function_name="lru_hits",
        prompt="Simulate cache hits for a fixed-capacity LRU cache over key accesses.",
        starter_code="def lru_hits(capacity, keys):\n    pass\n",
    ),
]


def get_challenge(challenge_id: str) -> Optional[CodingChallenge]:
    for c in CHALLENGES:
        if c.id == challenge_id:
            return c
    return None
