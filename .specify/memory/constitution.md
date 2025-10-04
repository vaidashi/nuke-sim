<!--
Sync Impact Report
Version change: (initial) → 0.1.0
Modified principles: (new file – none renamed)
Added sections: Core Principles, Additional Constraints, Development Workflow, Governance
Removed sections: none
Templates requiring updates:
 - .specify/templates/plan-template.md ✅ (version reference updated)
 - .specify/templates/spec-template.md ✅ (no direct constitution version reference; no change needed)
 - .specify/templates/tasks-template.md ✅ (no direct constitution coupling; no change needed)
 - .specify/templates/agent-file-template.md ✅ (no references to principles; no change needed)
Deferred TODOs: none
-->

# Nuke Sim Constitution

## Core Principles

### 1. User Value First
Each iteration MUST deliver the smallest coherent slice that a user (or evaluator) can run end‑to‑end.
Gold‑plating, speculative features, and unvalidated abstractions are rejected. A change without a
clear, testable user outcome does not merge.

### 2. Test‑First & Fast Feedback
Every behavioral change MUST be preceded by a failing automated test (unit, contract, or
integration). Red → Green → Refactor is the only accepted loop. Merging untested logic or
"temporary" bypasses is prohibited. CI MUST run in <5 minutes; if slower, parallelize or reduce
scope.

### 3. Radical Simplicity
Prefer the least complex working design: single process, in‑memory data, no framework unless it
removes >1 concrete, current pain. Abstractions require a second real use case. Remove code that no
longer serves current MVP goals. Complexity MUST be justified in the plan's Complexity Tracking.

### 4. Explicit, Stable Interfaces
Public surface (CLI commands, data files, API shapes) MUST be deterministic, documented, and
backward compatible within a MINOR series. Breaking changes require a MAJOR version bump and a
migration note. Inputs/outputs SHOULD be plain text or JSON for inspectability.

### 5. Observability & Traceability
All executions MUST emit structured logs (level, timestamp, action, result). Errors MUST include an
actionable cause. Critical user flows require at least one integration test and a smoke script.
No silent failures: any unexpected exception bubbles to a clearly labeled error path.

## Additional Constraints

Security: Store no secrets in the repo. Environment configuration via clearly named variables.
Performance (MVP): Single run user flow completes in <2s on a typical dev machine.
Resilience: Fail fast with clear messaging; partial writes must be atomic or rolled back.
Data: Prefer ephemeral / temp storage until persistence is a validated requirement.
Licensing & Attribution: Only use libraries with permissive licenses (MIT, Apache 2.0, BSD) – others
require explicit approval.

## Development Workflow

Branch Naming: `<issue-or-seq>-short-desc` (e.g., `012-user-flow`).
PR Requirements: linked plan/spec context, passing tests, no [NEEDS CLARIFICATION] markers, and
Constitution adherence checklist ticked.
Definition of Done: (a) Tests passing; (b) User‑visible outcome demonstrable; (c) No unused code;
(d) Observability in place for new flows.
Code Review: At least one reviewer validates principles 2–5 explicitly; "LGTM" without rationale is
insufficient.
Refactors: Only allowed with a protective test added first if coverage is missing.

## Governance

Authority: This constitution overrides ad‑hoc preferences or historical patterns.
Amendments: Propose via PR editing this file with a Sync Impact Report. Require consensus of active
maintainers (or majority if >3). Version bump rules: MAJOR for removed/redefined principles;
MINOR for added principle/section or material expansion; PATCH for clarifications.
Compliance: Plans and PRs MUST include a Constitution Check section; violations require documented
justification or redesign.
Review Cadence: Reassess principles at the first release candidate and every 6 weeks thereafter.
Conflict Resolution: Highest priority order: (1) User Value, (2) Test‑First, (3) Simplicity. If still
blocked, defer feature and create a research task.

**Version**: 0.1.0 | **Ratified**: 2025-10-03 | **Last Amended**: 2025-10-03