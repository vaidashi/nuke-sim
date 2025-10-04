import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_get_reaction_by_id_returns_200():
    """Contract test: GET /api/v1/reactions/{id} returns 200 for valid id."""
    from src.api.main import app
    
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/reactions/u235-fission")
    
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == "u235-fission"


@pytest.mark.asyncio
async def test_get_reaction_schema():
    """Contract test: reaction detail has all required fields."""
    from src.api.main import app
    
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/reactions/u235-fission")
    
    data = response.json()
    required_fields = [
        "id", "name", "category", "reactants", "products",
        "explanation", "energyDescriptor", "sourceReference"
    ]
    
    for field in required_fields:
        assert field in data, f"Missing required field: {field}"
    
    assert isinstance(data["reactants"], list)
    assert isinstance(data["products"], list)
    assert len(data["reactants"]) > 0
    assert len(data["products"]) > 0
