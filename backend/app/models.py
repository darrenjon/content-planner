from enum import StrEnum

from pydantic import field_validator
from sqlmodel import Field, SQLModel


class Status(StrEnum):
    idea = "idea"
    draft = "draft"
    ready = "ready"
    published = "published"


class PostBase(SQLModel):
    title: str = ""
    content: str
    status: Status = Status.idea


class Post(PostBase, table=True):
    id: int | None = Field(default=None, primary_key=True)


class PostIn(PostBase):
    """Request body for create and update (PUT replaces all fields)."""

    @field_validator("content")
    @classmethod
    def content_not_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("content must not be blank")
        return value
