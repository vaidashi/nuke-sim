# Nuke Sim - Nuclear Reaction Simulator

An interactive web application to explore nuclear reactions, including fusion, fission, and decay processes.

## Features

- 🔬 Five scientifically accurate nuclear reactions
- ⚡ Fast reaction switching (<1 second)
- ♿ Accessible keyboard navigation
- 📱 Responsive design (desktop & tablet)
- 🔌 Offline-capable with embedded default reaction
- 📊 Educational explanations and energy data

## Quick Start

### Using Docker (Recommended)

```bash
# Start both services
bash infrastructure/scripts/dev.sh

# Or use docker compose directly
docker compose -f infrastructure/docker/docker-compose.yml up --build
```

Then open:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs

### Local Development

Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn src.api.main:app --reload
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Testing

Backend tests:
```bash
cd backend
pytest
```

Frontend tests:
```bash
cd frontend
npm test                  # Unit tests
npm run test:e2e         # Playwright integration tests
```

## Architecture

- **Backend**: Python 3.11 + FastAPI
- **Frontend**: Next.js 14 + React + TypeScript
- **Infrastructure**: Docker + Docker Compose

See `specs/001-website-to-simulate/` for detailed architecture documentation.

## License

MIT License - see LICENSE file for details.

## Data Sources

All reaction data is sourced from IAEA Nuclear Data Services and NIST Physical Reference Data.
