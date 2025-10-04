# Quickstart: Nuclear Reaction Simulation Website

## Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local non-container dev) (optional)
- Python 3.11 (if running backend directly)

## Run (Containers)
1. Build & start
```
docker compose -f infrastructure/docker/docker-compose.yml up --build
```
2. Open frontend: http://localhost:3000
3. API health: http://localhost:8000/api/v1/reactions

## Smoke Test
1. Load landing page → Confirm default U-235 fission reaction visible.
2. Open reaction menu → Select "Deuterium-Tritium Fusion" → View updates <1s.
3. Disable network (browser dev tools) → Attempt switching to Proton-Proton Fusion → Error banner shown, previous reaction persists.
4. Keyboard navigation: Tab to menu → Arrow Down x2 → Enter → Reaction changes.
5. Check browser console / network: Reaction list payload <100KB compressed.

## Developer Workflow
- Edit dataset at backend/src/data/reactions_dataset.py and rebuild.
- Structured logs appear in backend container stdout.

## Tests (Once Implemented)
- Backend: `pytest`
- Frontend unit: `npm test`
- Frontend integration: `npx playwright test`

## Performance Notes
- Aim FCP <2s cold start (local dev hardware)
- Reaction switch re-render <1s including network fetch

## Cleanup
```
docker compose -f infrastructure/docker/docker-compose.yml down -v
```
