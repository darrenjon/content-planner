import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool

from app import services
from app.db import get_session
from app.main import app


@pytest.fixture(autouse=True)
def no_microservices(monkeypatch):
    # Every microservice call fails, so tests never need the services running.
    monkeypatch.setattr(services, "call", lambda *args, **kwargs: None)


@pytest.fixture(name="client")
def client_fixture():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        app.dependency_overrides[get_session] = lambda: session
        yield TestClient(app)
    app.dependency_overrides.clear()


def test_create_and_list_posts(client: TestClient):
    res = client.post("/api/posts", json={"title": "Hi", "content": "Hello"})
    assert res.status_code == 201
    assert res.json() == {
        "id": 1,
        "title": "Hi",
        "content": "Hello",
        "status": "idea",
        "platforms": [],
        "time_ago": None,
    }
    assert client.get("/api/posts").json() == [res.json()]


def test_blank_content_is_rejected(client: TestClient):
    res = client.post("/api/posts", json={"title": "Hi", "content": "   "})
    assert res.status_code == 422


def test_unknown_status_is_rejected(client: TestClient):
    res = client.post("/api/posts", json={"content": "Hello", "status": "archived"})
    assert res.status_code == 422


def test_update_post(client: TestClient):
    client.post("/api/posts", json={"content": "Hello"})
    body = {"title": "New", "content": "Edited", "status": "ready", "platforms": ["x"]}
    res = client.put("/api/posts/1", json=body)
    assert res.status_code == 200
    assert res.json() == {"id": 1, **body, "time_ago": None}


def test_update_missing_post_returns_404(client: TestClient):
    res = client.put("/api/posts/999", json={"content": "Hello"})
    assert res.status_code == 404


def test_unknown_platform_is_rejected(client: TestClient):
    res = client.post("/api/posts", json={"content": "Hello", "platforms": ["myspace"]})
    assert res.status_code == 422


def test_text_stats_returns_502_when_service_fails(client: TestClient):
    res = client.post("/api/text-stats", json={"text": "Hello"})
    assert res.status_code == 502
