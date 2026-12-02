# Backend

FastAPI + SQLModel + SQLite. Requires [uv](https://docs.astral.sh/uv/).

```bash
uv sync                    # install deps into .venv
uv run fastapi dev --port 8001   # http://localhost:8001 (docs at /docs)
uv run python seed.py      # insert 50 sample posts
uv run pytest              # run tests
```

Data is stored in `posts.db`. Delete it to start fresh.
