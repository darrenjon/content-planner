from contextlib import asynccontextmanager

from fastapi import APIRouter, FastAPI, HTTPException
from sqlmodel import select

from app.db import SessionDep, create_db_and_tables
from app.models import Post, PostIn


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


app = FastAPI(lifespan=lifespan)
router = APIRouter(prefix="/api")


@router.get("/posts")
def list_posts(session: SessionDep) -> list[Post]:
    return session.exec(select(Post).order_by(Post.id)).all()


@router.post("/posts", status_code=201)
def create_post(data: PostIn, session: SessionDep) -> Post:
    post = Post.model_validate(data)
    session.add(post)
    session.commit()
    session.refresh(post)
    return post


@router.put("/posts/{post_id}")
def update_post(post_id: int, data: PostIn, session: SessionDep) -> Post:
    post = session.get(Post, post_id)
    if post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    post.sqlmodel_update(data.model_dump())
    session.add(post)
    session.commit()
    session.refresh(post)
    return post


app.include_router(router)
