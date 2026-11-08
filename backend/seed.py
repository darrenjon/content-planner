"""Insert 50 sample posts spread across the 4 statuses."""

from sqlmodel import Session

from app.db import create_db_and_tables, engine
from app.models import Post, Status

TITLES = [
    "Studio setup tour",
    "Q&A: my camera gear",
    "Morning routine reel",
    "How I edit my videos",
    "Weekend coffee shop vlog",
]
STATUSES = list(Status)


def main() -> None:
    create_db_and_tables()
    with Session(engine) as session:
        for i in range(50):
            title = TITLES[i % len(TITLES)]
            session.add(
                Post(
                    title=f"{title} #{i + 1}",
                    content=f"Notes for '{title}': outline, key shots, caption ideas, and hashtags to try.",
                    status=STATUSES[i % len(STATUSES)],
                )
            )
        session.commit()
    print("Inserted 50 posts.")


if __name__ == "__main__":
    main()
