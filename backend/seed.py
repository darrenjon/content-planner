"""Insert 50 sample posts spread across the 4 statuses."""

from datetime import UTC, datetime, timedelta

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
PLATFORM_SETS = [
    [],
    ["x"],
    ["threads", "instagram"],
    ["linkedin"],
    ["x", "facebook"],
    ["instagram"],
    ["threads"],
]


def main() -> None:
    create_db_and_tables()
    now = datetime.now(UTC)
    with Session(engine) as session:
        for i in range(50):
            title = TITLES[i % len(TITLES)]
            session.add(
                Post(
                    title=f"{title} #{i + 1}",
                    content=f"Notes for '{title}': outline, key shots, caption ideas, and hashtags to try.",
                    status=STATUSES[i % len(STATUSES)],
                    # Post i is i * 30 hours old: a mix of just now, hours, days and months.
                    created_at=now - timedelta(hours=i * 30),
                    platforms=PLATFORM_SETS[i % len(PLATFORM_SETS)],
                )
            )
        session.commit()
    print("Inserted 50 posts.")


if __name__ == "__main__":
    main()
