"""ASGI entry point for the RepoIQ API."""

from repoiq_api.app import create_app

app = create_app()

__all__ = ["app", "create_app"]
