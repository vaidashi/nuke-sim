import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_get_reaction_unknown_id_returns_404():
    """Contract test: GET /api/v1/reactions/{id} returns 404 for unknown id."""
    from src.api.main import app
    
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/reactions/unknown-reaction-xyz")
    
    assert response.status_code == 404
    data = response.json()
    assert "error" in data
    assert "code" in data
    assert isinstance(data["error"], str)
    assert isinstance(data["code"], str)
