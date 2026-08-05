# Local Docker environment

The local stack runs the FastAPI API, Vite web application, PostgreSQL, and Redis. API and web
source directories are bind-mounted so ordinary source edits reload automatically.

## Configure

Install Docker Desktop or Docker Engine with Docker Compose v2. From the repository root, create
an untracked local environment file:

```bash
cp .env.example .env
```

Set `POSTGRES_PASSWORD` in `.env` to a local-only value before starting the stack. The committed
example intentionally leaves it blank, and Compose will refuse to start without it. Never put
real credentials in `.env.example` or expose secrets through `VITE_*` variables because Vite
embeds those values in browser code.

Confirm that the local file is ignored and validate the configuration without printing resolved
environment values:

```bash
git check-ignore .env
docker compose --env-file .env -f infra/local/compose.yaml config --quiet
```

## Start

Start in the foreground:

```bash
docker compose --env-file .env -f infra/local/compose.yaml up --build
```

Or start in the background and wait for health checks:

```bash
docker compose --env-file .env -f infra/local/compose.yaml up --build --detach --wait
```

Default endpoints and ports:

| Service         | Address                        |
| --------------- | ------------------------------ |
| Web application | `http://localhost:5173`        |
| FastAPI         | `http://localhost:8000`        |
| API liveness    | `http://localhost:8000/health` |
| API readiness   | `http://localhost:8000/ready`  |
| PostgreSQL      | `localhost:5432`               |
| Redis           | `localhost:6379`               |

Compose waits for PostgreSQL and Redis to become healthy before starting the API, and for the API
to become healthy before starting the web application. Source changes reload automatically. Run
`up --build` again after changing a dependency manifest, lockfile, Dockerfile, or configuration
file that is not bind-mounted. Recreate the affected container after changing `.env`.

The current `/ready` route checks API process readiness only. It should check PostgreSQL and Redis
after the application begins using those services.

## Inspect

```bash
docker compose --env-file .env -f infra/local/compose.yaml ps
docker compose --env-file .env -f infra/local/compose.yaml logs --follow --tail=100
docker compose --env-file .env -f infra/local/compose.yaml logs --follow api web
docker compose --env-file .env -f infra/local/compose.yaml exec postgres sh -c 'pg_isready -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
docker compose --env-file .env -f infra/local/compose.yaml exec redis redis-cli ping
curl --fail http://localhost:8000/health
curl --fail http://localhost:8000/ready
```

Open an interactive shell when deeper inspection is needed:

```bash
docker compose --env-file .env -f infra/local/compose.yaml exec api sh
docker compose --env-file .env -f infra/local/compose.yaml exec web sh
```

Avoid sharing the output of `docker compose ... config`; the fully rendered configuration can
contain the local PostgreSQL password.

## Stop and resume

Stop containers without removing them:

```bash
docker compose --env-file .env -f infra/local/compose.yaml stop
```

Resume stopped containers:

```bash
docker compose --env-file .env -f infra/local/compose.yaml start
```

Remove containers and the Compose network while preserving PostgreSQL data:

```bash
docker compose --env-file .env -f infra/local/compose.yaml down
```

The next `up` reuses the Compose-managed `postgres_data` volume.

## Reset local data

> **Warning:** This permanently deletes the local PostgreSQL volume and all data stored in it.

```bash
docker compose --env-file .env -f infra/local/compose.yaml down --volumes --remove-orphans
docker compose --env-file .env -f infra/local/compose.yaml up --build --detach --wait
```

## Port overrides

The host ports can be changed in `.env` with `REPOIQ_API_PORT`, `REPOIQ_WEB_PORT`,
`REPOIQ_POSTGRES_PORT`, and `REPOIQ_REDIS_PORT`. When changing `REPOIQ_API_PORT`, also update the
browser-facing `VITE_API_BASE_URL`.
