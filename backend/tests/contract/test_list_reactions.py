import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_list_reactions_returns_200():
    """Contract test: GET /api/v1/reactions returns 200 with array."""
    from src.api.main import app
    
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/reactions")
    
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)


@pytest.mark.asyncio
async def test_list_reactions_schema():
    """Contract test: each reaction summary has required fields."""
    from src.api.main import app
    
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/reactions")
    
    data = response.json()
    assert len(data) > 0
    
    for item in data:
        assert "id" in item
        assert "name" in item
        assert "category" in item
        assert isinstance(item["id"], str)
        assert isinstance(item["name"], str)
        assert isinstance(item["category"], str)
