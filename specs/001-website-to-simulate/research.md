# Research: Nuclear Reaction Simulation Website

Date: 2025-10-03
Spec: /home/ash/Documents/misc/spec-kit-apps/nuke-sim/specs/001-website-to-simulate/spec.md

## Decision Log Format
Each entry lists Decision, Rationale, Alternatives.

## Technology Selections
### Backend Framework
- Decision: FastAPI
- Rationale: Async performance, built-in OpenAPI generation, type hints synergy.
- Alternatives: Flask (less typing + schema), Starlette (lower-level), Django (too heavy for MVP).

### Frontend Framework
- Decision: Next.js
- Rationale: Rapid dev, file-based routing, future SSR/ISR flexibility, broad ecosystem.
- Alternatives: Plain React (would need manual build + routing), Astro (overhead for interactive UI), SvelteKit (less team familiarity assumed).

### Data Persistence
- Decision: In-memory static dataset (Python module + JSON duplication for frontend) with build-time embed.
- Rationale: Small fixed reaction set, no mutation; avoids DB complexity.
- Alternatives: SQLite (unnecessary overhead), Remote API (adds latency & dependency).

### Logging Format
- Decision: JSON lines: {timestamp, level, event, reactionId}
- Rationale: Machine parsable & minimal.
- Alternatives: Plain text (worse for automated analysis), external service (overkill MVP).

### Accessibility
- Decision: WAI-ARIA menu pattern, roles="menu"/"menuitem", keyboard navigation arrows + Enter.
- Rationale: Standards alignment, minimal complexity.
- Alternatives: Custom div-based no-role (non-compliant), full design system (overkill).

### Offline Strategy
- Decision: Embed default reaction JSON in frontend bundle; prefetch static dataset after load.
- Rationale: Guarantees offline initial experience.
- Alternatives: Service Worker caching (deferred), full PWA (scope creep).

### Q-Values
- Decision: Provide approximate Q for DT Fusion and U-235 Fission only.
- Rationale: Educational clarity; avoids misleading precision.
- Alternatives: Omit entirely (reduces educational value), dynamic calculation (needs more physics logic).

### Containerization
- Decision: Separate Dockerfiles + docker-compose for local orchestration.
- Rationale: Clear separation; reproducible dev environment.
- Alternatives: Single multi-stage combined image (may revisit for production optimization).

## Risks & Mitigations
| Risk | Impact | Mitigation |
|------|--------|-----------|
| Dual stack overhead | Slight complexity | Keep backend strictly static + logging for MVP |
| Reaction data inaccuracies | Misinformation | Include sourceReference field; manual QA |
| Performance regressions | Slow UX | Add simple performance smoke in quickstart |
| Accessibility gaps | Excludes users | Run axe checks in integration test |

## Outstanding Items
None (all clarifications resolved in spec assumptions).
