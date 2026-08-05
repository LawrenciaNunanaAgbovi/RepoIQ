# RepoIQ

RepoIQ is a developer intelligence platform. The monorepo currently contains a FastAPI service
and a React web application.

## Prerequisites

- Python 3.12
- [uv](https://docs.astral.sh/uv/)
- Node.js 22.22.2 or newer in the Node 22 release line
- Corepack

## Run the complete local stack with Docker

The Docker Compose environment runs the API, web application, PostgreSQL, and Redis with health
checks and source hot reload. Copy `.env.example` to the ignored `.env`, set a local
`POSTGRES_PASSWORD`, and follow the [local Docker environment guide](infra/local/README.md) for
start, stop, reset, and inspection commands.

## Install the API

From the repository root:

```bash
uv python install 3.12
uv sync --all-packages --group dev
```

## Install the web application

```bash
corepack pnpm install
```

## Run the API

```bash
uv run --no-sync uvicorn repoiq_api.main:app --reload
```

The liveness and readiness endpoints are available at `http://127.0.0.1:8000/health` and
`http://127.0.0.1:8000/ready`.

## Run the web application

```bash
corepack pnpm dev:web
```

The web application is available at `http://localhost:5173`. To override its backend URL, copy
`apps/web/.env.example` to `apps/web/.env.local` and edit `VITE_API_BASE_URL`. Without an explicit
value, development uses `http://127.0.0.1:8000` and production uses same-origin `/api`.

## Validate

```bash
uv run --no-sync ruff check .
uv run --no-sync ruff format --check .
uv run --no-sync mypy
uv run --no-sync pytest
uv lock --check
```

Validate the web application:

```bash
corepack pnpm format:check:web
corepack pnpm lint:web
corepack pnpm typecheck:web
corepack pnpm test:web
corepack pnpm build:web
```
