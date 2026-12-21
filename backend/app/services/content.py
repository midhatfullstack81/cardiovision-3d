import json
from functools import lru_cache
from pathlib import Path

from app.schemas.content import Condition, Structure

DATA = Path(__file__).resolve().parents[1] / "data"


def _load(path: str) -> list[dict]:
    return json.loads((DATA / path).read_text(encoding="utf-8"))


@lru_cache
def structures() -> list[Structure]:
    return [Structure(**row) for row in _load("anatomy/structures.json")]


@lru_cache
def diseases() -> list[Condition]:
    return [Condition(**row) for row in _load("diseases/diseases.json")]
