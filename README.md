# content-planner

A social media content planner for creators. Manage post drafts, track posts status, and record which platforms each post goes to.

## Features (planned)

- Create, edit, and delete post drafts
- Track post status: Idea → Draft → Ready → Published
- Tag posts with platforms (e.g. Instagram, Threads, X, LinkedIn)
- Set a planned publish date
- Filter and search posts

## Note

This app does not publish posts. It's a planning and tracking tool only.
## Run

```bash
# terminal 1
cd backend && uv sync && uv run fastapi dev --port 8001   # http://localhost:8001

# terminal 2
cd frontend && pnpm install && pnpm dev          # http://localhost:5173
```
