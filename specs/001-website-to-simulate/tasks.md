# Tasks: Nuclear Reaction Simulation Website

**Input**: Design documents from `/specs/001-website-to-simulate/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)
```
1. Load plan.md from feature directory
2. Load design docs (data-model.md, contracts/, research.md, quickstart.md)
3. Generate tasks by category (Setup, Tests, Core, Integration, Polish)
4. Enforce ordering & TDD (tests before implementation)
5. Assign [P] to parallel-safe tasks (distinct files, no dependency)
6. Output numbered tasks and dependency guidance
```

## Format: `[ID] [P?] Description`
[P] = Can run in parallel (different files, no ordering dependency)

## Phase 3.1: Setup
- [x] T001 Create backend folder structure (backend/src/{api,core,models,services,data} + tests/{contract,integration,unit}).
- [x] T002 Create frontend folder structure (frontend/src/{pages,components,services,lib} + tests/{integration,unit}).
- [x] T003 Initialize backend Python project (pyproject.toml or requirements.txt) with FastAPI + uvicorn + pydantic + pytest + ruff.
- [x] T004 Initialize frontend Next.js TypeScript project (package.json) with React, testing libs (Jest, Testing Library, Playwright), ESLint.
- [x] T005 [P] Add root tooling config: .editorconfig, .gitignore, ruff config, eslint config.
- [x] T006 Add Dockerfiles (infrastructure/docker/backend.Dockerfile & frontend.Dockerfile) and docker-compose.yml wiring services + shared network.
- [x] T007 Add dev script infrastructure/scripts/dev.sh to orchestrate both services.
- [x] T008 Define licensing & OSS compliance note (LICENSE + third_party.md skeleton).

## Phase 3.2: Tests First (TDD) – MUST COMPLETE BEFORE 3.3
Contract Tests (from openapi.yaml):
- [x] T009 [P] Contract test list reactions endpoint → backend/tests/contract/test_list_reactions.py (assert 200 + schema of array items).
- [x] T010 [P] Contract test get reaction by id (valid id) → backend/tests/contract/test_get_reaction.py.
- [x] T011 [P] Contract test unknown reaction id returns 404 → backend/tests/contract/test_get_reaction_404.py.

Backend Unit Tests:
- [x] T012 [P] Unit test reaction loader returns all five expected IDs → backend/tests/unit/test_reaction_loader.py.
- [x] T013 [P] Unit test dataset schema validation (reject invalid structure) → backend/tests/unit/test_dataset_validation.py.
- [x] T014 [P] Unit test logging event structure (mock logger) → backend/tests/unit/test_logging_event.py.

Frontend Unit / Component Tests:
- [x] T015 [P] Component test ReactionMenu keyboard navigation cycles and selects → frontend/tests/unit/reaction_menu.test.tsx.
- [x] T016 [P] Component test ReactionViewer renders default reaction data → frontend/tests/unit/reaction_viewer.test.tsx.
- [x] T017 [P] Component test LoadingIndicator displays on pending fetch → frontend/tests/unit/loading_indicator.test.tsx.

Integration / End-to-End Tests:
- [x] T018 [P] Playwright test reaction selection flow (list → select → update <1s) → frontend/tests/integration/reaction_selection.spec.ts.
- [x] T019 [P] Playwright test offline fallback (disable network, attempt switch) → frontend/tests/integration/offline_fallback.spec.ts.
- [x] T020 [P] Playwright a11y test menu roles & ARIA labels (axe scan) → frontend/tests/integration/accessibility_menu.spec.ts.

Performance / Smoke (Still tests phase):
- [x] T021 [P] Backend performance micro-test ensures list endpoint <150ms local (pytest marker) → backend/tests/integration/test_perf_list_reactions.py.

## Phase 3.3: Core Implementation (ONLY after tests are failing)
Backend Core:
- [x] T022 Implement data model (Reaction dataclass / pydantic model) → backend/src/models/reaction.py.
- [x] T023 [P] Implement reactions_dataset.py with five reaction definitions + source refs → backend/src/data/reactions_dataset.py.
- [x] T024 Implement reaction_loader service (load + validate schema) → backend/src/services/reaction_loader.py.
- [x] T025 Implement logging utility (structured JSON log) → backend/src/core/logging.py.
- [x] T026 Implement FastAPI routes (list & detail) using loader & logging → backend/src/api/reactions.py.
- [x] T027 Wire FastAPI app entrypoint main (uvicorn) with routes + CORS → backend/src/api/__init__ or main.py.

Frontend Core:
- [x] T028 Define shared type definitions (Reaction / ReactionSummary) → frontend/src/lib/types.ts.
- [x] T029 [P] Implement API client (fetch wrapper with timeout + error handling) → frontend/src/services/api.ts.
- [x] T030 Implement ReactionMenu component (keyboard + highlight) → frontend/src/components/ReactionMenu.tsx.
- [x] T031 Implement ReactionViewer component (shows reaction details + Q-value logic) → frontend/src/components/ReactionViewer.tsx.
- [x] T032 Implement LoadingIndicator component (progress / spinner) → frontend/src/components/LoadingIndicator.tsx.
- [x] T033 Implement index page (default fetch + menu + viewer + offline notice) → frontend/src/pages/index.tsx.

## Phase 3.4: Integration
- [x] T034 Backend integrate logging into selection detail endpoint (fire event) → reactions.py.
- [x] T035 Add OpenAPI generation & expose /docs (FastAPI default) → backend.
- [x] T036 Implement offline embedding (serialize default reaction as inline JSON in Next.js page) → frontend/src/pages/index.tsx.
- [x] T037 Add error banner UX + graceful fallback logic → ReactionViewer / index.
- [x] T038 Container compose integration (depends_on healthchecks) → docker-compose.yml.
- [x] T039 Add CORS configuration (localhost:3000) → backend main.
- [x] T040 Ensure payload size check (<100KB) with CI assert step script → infrastructure/scripts/payload_check.py.

## Phase 3.5: Polish
- [x] **T041**: Additional test: Offline embedding verification (`frontend/tests/unit/offline_embed.test.tsx`)
- [x] **T042**: Additional test: Integration logging events (`backend/tests/integration/test_logging_events.py`)
- [x] **T043**: Additional test: Performance smoke test script (`infrastructure/scripts/perf_reaction_switch.py`)
- [ ] **T044**: Run full test suite (backend: `pytest`, frontend: `npm test`)
- [ ] **T045**: Fix any failing tests from T044
- [ ] **T046**: Generate final documentation (README, architecture diagrams)
- [ ] **T047**: Verify Constitution compliance (simplicity, observability, explicit interfaces)
- [ ] **T048**: Final smoke test using quickstart.md procedure

## Dependencies Summary
- T009–T021 MUST precede all implementation (T022+).
- Backend model (T022) before dataset (T023) optional parallel? → Keep sequential for clarity.
- Dataset (T023) before loader (T024); loader before routes (T026).
- Logging utility (T025) before routes (T026) & logging integration (T034).
- Type defs (T028) before components (T030–T033).
- API client (T029) before menu/viewer/index (T030–T033).
- Offline embedding (T036) after basic page implementation (T033).
- Polish tasks after all core + integration tasks green.

## Parallel Execution Examples
```
# Example 1: Launch core contract & component tests in parallel (after setup):
Task: "T009 Contract test list reactions endpoint"
Task: "T010 Contract test get reaction by id"
Task: "T011 Contract test unknown reaction id"
Task: "T015 Component test ReactionMenu keyboard navigation"
Task: "T016 Component test ReactionViewer renders default data"
Task: "T017 Component test LoadingIndicator displays on pending fetch"

# Example 2: Parallel backend unit + frontend integration tests:
Task: "T012 Unit test reaction loader returns all five expected IDs"
Task: "T018 Playwright test reaction selection flow"
Task: "T019 Playwright test offline fallback"
Task: "T020 Playwright a11y test menu roles & ARIA labels"

# Example 3: Implementation parallel wave (after tests):
Task: "T023 Implement reactions_dataset.py"
Task: "T029 Implement API client"
Task: "T032 Implement LoadingIndicator component"
```

## Phase 3.6: Enhancements (Post-MVP)
- [x] **T049**: Create ReactionVisualization component with animated particle display (`frontend/src/components/ReactionVisualization.tsx`)
- [x] **T050**: Add unit tests for ReactionVisualization component (`frontend/tests/unit/reaction_visualization.test.tsx`)
- [x] **T051**: Integrate visualization into main page between menu and detail view
- [ ] **T052**: Test visualization across all 5 reactions for layout consistency

## Phase 3.7: 3D Visualization & Expanded Reactions (v0.2.0)
- [x] **T053**: Add Three.js dependencies to frontend (`@react-three/fiber`, `@react-three/drei`, `three`)
- [x] **T054**: Create Reaction3DVisualization component with interactive 3D scene (`frontend/src/components/Reaction3DVisualization.tsx`)
- [x] **T055**: Create VisualizationToggle component for 2D/3D switching (`frontend/src/components/VisualizationToggle.tsx`)
- [x] **T056**: Add unit tests for VisualizationToggle component (`frontend/tests/unit/visualization_toggle.test.tsx`)
- [x] **T057**: Integrate toggle component into main page (replace direct visualization)
- [x] **T058**: Expand backend reactions dataset from 5 to 15 reactions
  - Add 3 fusion reactions (He-3/D, CNO cycle, Li-6/D, B-11/p)
  - Add 2 fission reactions (Pu-239, Th-232 capture)
  - Add 5 decay reactions (H-3, C-14, Ra-226)
- [x] **T059**: Create enhancement documentation (`docs/enhancement-3d-visualization.md`)
- [x] **T060**: Update README with new features and reaction list
- [ ] **T061**: Install Three.js dependencies (`npm install` in frontend)
- [ ] **T062**: Test 3D visualization with all 15 reactions
- [ ] **T063**: Verify 3D controls (rotate, zoom, pan) work correctly
- [ ] **T064**: Test toggle functionality and smooth transitions
- [ ] **T065**: Validate performance (60fps target for 3D rendering)

## Validation Checklist
- [x] All contract endpoints have contract test tasks
- [x] Each entity has at least one model/service task
- [x] Tests precede implementation tasks
- [x] Parallel tasks only touch distinct files
- [x] Logging & performance requirements represented
- [x] Offline + accessibility requirements represented
- [x] Visualization enhancement added for better UX

---
*Generated from design artifacts on 2025-10-03; aligns with Constitution v0.1.0*
*Enhanced with visualization component on 2025-10-04*
