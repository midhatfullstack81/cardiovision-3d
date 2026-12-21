from fastapi import APIRouter, HTTPException

from app.schemas.content import Condition, EcgDemo, Structure
from app.services import content
from app.services.ecg import synthetic_ecg

router = APIRouter(prefix="/api/v1")


def _find(items, item_id: str):
    for item in items:
        if item.id == item_id:
            return item
    raise HTTPException(status_code=404, detail="Not found")


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/anatomy")
def list_anatomy() -> list[Structure]:
    return content.structures()


@router.get("/anatomy/{structure_id}")
def get_structure(structure_id: str) -> Structure:
    return _find(content.structures(), structure_id)


@router.get("/diseases")
def list_diseases() -> list[Condition]:
    return content.diseases()


@router.get("/diseases/{disease_id}")
def get_disease(disease_id: str) -> Condition:
    return _find(content.diseases(), disease_id)


@router.get("/ecg/demo")
def ecg_demo() -> EcgDemo:
    return synthetic_ecg()
