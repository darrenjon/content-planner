from datetime import UTC, datetime
from enum import StrEnum

from pydantic import field_validator
from sqlmodel import JSON, Column, Field, SQLModel


class Status(StrEnum):
    idea = "idea"
    draft = "draft"
    ready = "ready"
    published = "published"


class Platform(StrEnum):
    x = "x"
    threads = "threads"
    linkedin = "linkedin"
    instagram = "instagram"
    facebook = "facebook"


class PostBase(SQLModel):
    title: str = ""
    content: str
    status: Status = Status.idea


class Post(PostBase, table=True):
    id: int | None = Field(default=None, primary_key=True)
    # Set once on create, never changed on edit.
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    platforms: list[str] = Field(default_factory=list, sa_column=Column(JSON))


class PostIn(PostBase):
    """Request body for create and update (PUT replaces all fields)."""

    platforms: list[Platform] = []

    @field_validator("content")
    @classmethod
    def content_not_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("content must not be blank")
        return value


class PostOut(PostBase):
    id: int
    platforms: list[Platform]
    time_ago: str | None


class PostDetail(PostOut):
    created_readable: str | None


class TextStatsIn(SQLModel):
    text: str


class PlatformLimitIn(SQLModel):
    text: str
    platforms: list[Platform]
