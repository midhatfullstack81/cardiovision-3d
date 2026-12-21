from pydantic import BaseModel


class Structure(BaseModel):
    id: str
    name: str
    group: str
    description: str
    role: str


class Source(BaseModel):
    label: str
    url: str


class Condition(BaseModel):
    id: str
    name: str
    description: str
    anatomy: str
    risks: str
    symptoms: str
    explanation: str
    sources: list[Source]


class EcgDemo(BaseModel):
    synthetic: bool
    sample_rate_hz: int
    unit: str
    samples: list[float]
