# RepoIQ

RepoIQ is a developer intelligence platform. This repository currently contains its initial
FastAPI service foundation.

## Prerequisites

- Python 3.12
- [uv](https://docs.astral.sh/uv/)

## Install

From the repository root:

```bash
uv python install 3.12
uv sync --all-packages --group dev
```

## Run the API

```bash
uv run --no-sync uvicorn repoiq_api.main:app --reload
```

The liveness and readiness endpoints are available at `http://127.0.0.1:8000/health` and
`http://127.0.0.1:8000/ready`.

## Validate

```bash
uv run --no-sync ruff check .
uv run --no-sync ruff format --check .
uv run --no-sync mypy
uv run --no-sync pytest
uv lock --check
```
