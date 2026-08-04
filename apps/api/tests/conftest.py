"""Shared pytest fixtures for API tests."""

from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient

from repoiq_api.app import create_app
from repoiq_api.settings import Settings


@pytest.fixture
def client() -> Iterator[TestClient]:
    """Return a test client configured for the test environment."""
    app = create_app(Settings(environment="test"))

    with TestClient(app) as test_client:
        yield test_client
