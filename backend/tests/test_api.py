from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    assert client.get("/api/v1/health").json() == {"status": "ok"}


def test_content():
    assert len(client.get("/api/v1/anatomy").json()) == 14
    assert len(client.get("/api/v1/diseases").json()) == 5
    assert client.get("/api/v1/anatomy/aorta").json()["name"] == "Aorta"
    assert client.get("/api/v1/diseases/heart-failure").status_code == 200


def test_unknown_id():
    assert client.get("/api/v1/anatomy/nope").status_code == 404


def test_ecg_is_labelled_synthetic():
    body = client.get("/api/v1/ecg/demo").json()
    assert body["synthetic"] is True
    assert len(body["samples"]) == 1500
