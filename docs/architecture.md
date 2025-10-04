# Architecture Overview

## System Design

Nuke Sim uses a clean separation between frontend and backend:

```
┌─────────────────┐         ┌─────────────────┐
│   Next.js UI    │ ◄─────► │  FastAPI Backend│
│  (TypeScript)   │  HTTP   │    (Python)     │
└─────────────────┘         └─────────────────┘
        │                            │
        │                            │
   Browser State              In-Memory Data
```

## Key Decisions

1. **No Database**: Reactions are static, stored in-memory for maximum performance
2. **Embedded Default**: U-235 Fission embedded in frontend for offline support
3. **Structured Logging**: All events logged as JSON for observability
4. **Accessibility First**: ARIA roles and keyboard navigation built-in

## Data Flow

1. User loads page → Default reaction renders from embedded data
2. React mounts → Fetch reactions list from API (with offline fallback)
3. User selects reaction → API fetch + loading indicator + selection logged
4. Error occurs → Display banner, preserve previous reaction

## Testing Strategy

- **Contract Tests**: Validate API schema compliance
- **Unit Tests**: Models, services, components in isolation
- **Integration Tests**: End-to-end user flows via Playwright
- **Performance Tests**: <1s reaction switch, <150ms API response

## Performance

- Payload: <100KB compressed (verified by script)
- FCP: <2s cold start
- Reaction switch: <1s including network
- API response: <150ms local

## Future Considerations

- Add more reactions (pagination if >10)
- Add search/filter for large reaction sets
- Add visual particle animations
- Add calculation features for Q-values
