import pytest
import time
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_list_reactions_performance():
    """Performance test: list endpoint responds in <150ms locally."""
    from src.api.main import app

    async with AsyncClient(app=app, base_url="http://test") as client:
        start = time.time()
        response = await client.get("/api/v1/reactions")
        elapsed = (time.time() - start) * 1000  # Convert to ms

        assert response.status_code == 200
        assert elapsed < 150, f"Response took {elapsed:.2f}ms, expected <150ms"
