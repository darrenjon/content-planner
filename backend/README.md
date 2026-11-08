# Backend

FastAPI + SQLModel + SQLite. Requires [uv](https://docs.astral.sh/uv/).

```bash
uv sync                    # install deps into .venv
uv run fastapi dev         # http://localhost:8000 (docs at /docs)
uv run python seed.py      # insert 50 sample posts
uv run pytest              # run tests
```

Data is stored in `posts.db`. Delete it to start fresh.
