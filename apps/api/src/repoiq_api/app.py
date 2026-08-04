"""FastAPI application construction."""

from fastapi import FastAPI

from repoiq_api.routes.health import router as health_router
from repoiq_api.settings import Settings, get_settings


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure a RepoIQ API application instance."""
    app_settings = settings or get_settings()

    app = FastAPI(
        title=app_settings.app_name,
        version="0.1.0",
    )
    app.state.settings = app_settings
    app.include_router(health_router)

    return app
