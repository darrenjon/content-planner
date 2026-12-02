from contextlib import asynccontextmanager
from datetime import UTC

from fastapi import APIRouter, FastAPI, HTTPException
from sqlmodel import select

from app import services
from app.db import SessionDep, create_db_and_tables
from app.models import PlatformLimitIn, Post, PostDetail, PostIn, PostOut, TextStatsIn


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


app = FastAPI(lifespan=lifespan)
router = APIRouter(prefix="/api")


def created_iso(post: Post) -> str:
    # SQLite drops the time zone; created_at is always stored in UTC.
    return post.created_at.replace(tzinfo=UTC).isoformat()


def to_out(post: Post) -> PostOut:
    return PostOut.model_validate(post, update={"time_ago": services.time_ago(created_iso(post))})


def get_post_or_404(post_id: int, session: SessionDep) -> Post:
    post = session.get(Post, post_id)
    if post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    return post


@router.get("/posts")
def list_posts(session: SessionDep) -> list[PostOut]:
    return [to_out(post) for post in session.exec(select(Post).order_by(Post.id))]


@router.get("/posts/{post_id}")
def get_post(post_id: int, session: SessionDep) -> PostDetail:
    post = get_post_or_404(post_id, session)
    readable = services.format_date(created_iso(post))
    return PostDetail(**to_out(post).model_dump(), created_readable=readable)


@router.post("/posts", status_code=201)
def create_post(data: PostIn, session: SessionDep) -> PostOut:
    # mode="json" turns the Platform enums into plain strings for the JSON column.
    post = Post.model_validate(data.model_dump(mode="json"))
    session.add(post)
    session.commit()
    session.refresh(post)
    return to_out(post)


@router.put("/posts/{post_id}")
def update_post(post_id: int, data: PostIn, session: SessionDep) -> PostOut:
    post = get_post_or_404(post_id, session)
    post.sqlmodel_update(data.model_dump(mode="json"))
    session.add(post)
    session.commit()
    session.refresh(post)
    return to_out(post)


@router.post("/text-stats")
def text_stats(data: TextStatsIn) -> dict:
    stats = services.text_stats(data.text)
    if stats is None:
        raise HTTPException(status_code=502, detail="Text Stats is unavailable")
    return stats


@router.post("/platform-limit")
def platform_limit(data: PlatformLimitIn) -> list[dict]:
    results = [services.check_limit(data.text, platform) for platform in data.platforms]
    if None in results:
        raise HTTPException(status_code=502, detail="Platform Limit is unavailable")
    return results


app.include_router(router)
