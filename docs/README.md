# Night Voyager Documentation

> **Release vs. Current Source**: v0.1.6 is the current local synthetic portfolio release of Night Voyager — a reference-driven AI collaboration platform for study-abroad advisors (migration `0015`; local synthetic, provider-free, not deployed). Current **`main`** uses migration `0017`, adding parent-budget revision, controlled intake revision (`2027-02` → `2028-02`), qualified terminal task recovery, and saved reassessment handoff copy.

## 1. Start Here & Interactive Walkthroughs

- **Quick Start & Release Verification**: [English Quick Start](../README.md) · [中文快速开始](../README_CN.md) · [v0.1.6 Release Notes](releases/v0.1.6.md) · [v0.1.6 source-archive verification guide](how-to/verify-v0.1.6-release.md)
- **Connected Local Walkthroughs**:
  - [Multi-Role Collaboration (`/demo/collaboration`)](operations/collaboration-walkthrough.md)
- Connected-demo reviewers: [Connected Same-Case Demo (`/demo` → `/demo/plan?case_id=...`)](operations/connected-demo.md) — M5 is implemented as a local synthetic walkthrough.
  - [Timeline Execution & Saved Reassessment Handoff (`/demo/plan`)](operations/plan-execution-walkthrough.md) · [Timeline Execution Runbook](operations/timeline-execution.md) (bare `/demo/plan` remains an independent deterministic execution scenario)
  - [Current Source: Parent-Budget Revision & Qualified Terminal Recovery](operations/customer-revision-recovery.md)
  - [Current Source: Controlled Intake Revision](operations/controlled-intake-revision.md)

## 2. Authoritative Architecture, Contracts & Database Boundaries

- **Design & Projections**: [Design System](../DESIGN.md) · connected [demo storyboard](design/demo-storyboard.md) · [Route Map](design/route-map.md) · [State & Interaction Matrix](design/state-and-interaction-matrix.md) · [Projection Matrix](design/projection-matrix.md)
- **Public Contracts**: [HTTP API v1](reference/http-api-v1.md) · [AgentTasks & Events](reference/agent-tasks-and-events.md) · [Collaboration & Confirmed Facts](reference/collaboration-and-confirmed-facts.md) · [Timeline Execution Contract](reference/timeline-execution-contract.md) · [Versioned Skills & Runtime Pins](reference/versioned-skills-and-runtime-pins.md) · [Domain & Source Manifests](reference/domain-and-source-manifests.md)
- **Accepted Architecture Decision Records (ADRs)**:
  - [ADR 0001 — Identity, Session & PostgreSQL Forced RLS](decisions/0001-identity-session-and-rls-boundary.md)
  - [ADR 0002 — Deterministic Planning & Evidence Authority](decisions/0002-deterministic-planning-and-evidence-authority.md)
  - [ADR 0003 — Advisor & Family Decision Authority](decisions/0003-advisor-family-decision-authority.md)
  - [ADR 0004 — Durable AgentTask Authority](decisions/0004-durable-agent-task-authority.md)
  - [ADR 0006 — Connected Demo BFF Authority](decisions/0006-connected-demo-bff-authority.md)
  - [ADR 0008 — Governed Collaboration & Memory Authority](decisions/0008-governed-collaboration-and-memory-authority.md)
  - [ADR 0009 — Versioned Skill Runtime Pinning](decisions/0009-versioned-skill-runtime-pinning.md)
  - [ADR 0010 — Explicit Planning-Start Authority](decisions/0010-explicit-planning-start-authority.md)
  - [ADR 0012 — Versioned Planning Revision Authority](decisions/0012-versioned-planning-revision-authority.md)
  - [ADR 0013 — Governed Timeline Execution Authority](decisions/0013-governed-timeline-execution-authority.md)
  - [ADR 0015 — Guarded Terminal Task Recovery](decisions/0015-guarded-terminal-task-recovery.md)
  - [ADR 0016 — Controlled Intake Revision Source Pins](decisions/0016-controlled-intake-revision-source-pins.md)
- **Operations, Security & Governance**: run `make db-check`, then inspect [Database Roles](operations/database-roles.md) · [Worker & SSE](operations/worker-and-sse.md) · [Collaboration Authority](operations/collaboration-authority.md) · [Skill Governance](operations/skill-governance.md) · [AGENTS.md](../AGENTS.md) · [CONTRIBUTING.md](../CONTRIBUTING.md) · [SECURITY.md](../SECURITY.md)

## 3. Acceptance Evidence & Optional Cross-Project Integrations

- **Visual & Behavioral Acceptance Records**:
  - [Advisor Showcase Manifest](evidence/advisor-showcase-manifest.json) · [Portfolio Entry Capture](assets/night-voyager-portfolio-entry.png)
  - [Saved Reassessment Handoff Evidence](evidence/reassessment-handoff-summary.md)
  - [Customer Revision Recovery Evidence](evidence/customer-revision-recovery.md)
  - [Controlled Intake Revision Evidence](evidence/controlled-intake-revision.md)
- **Optional Read-Only MKE Compatibility (M4B — not connected to `/demo`)**:
  - [MKE Consumer Reference](reference/mke-readonly-consumer.md) · [MKE Candidate Proof Runbook](operations/mke-candidate-proof.md) · [ADR 0005](decisions/0005-mke-readonly-evidence-boundary.md) (all projections remain `UNTRUSTED_CANDIDATE`)
- **Optional Governed DRA Consumer (not connected to `/demo`)**:
  - [DRA Governed Evidence Reference](reference/dra-governed-evidence.md) · [DRA Consumer Proof Runbook](operations/dra-consumer-proof.md) · [ADR 0007](decisions/0007-dra-governed-mixed-evidence-boundary.md) · [ADR 0011](decisions/0011-dra-v0-1-6-live-consumer-boundary.md) (deterministic local closure; the existing connected synthetic `/demo` remains unchanged by DRA integration; earlier 25/83-row live attempts stopped before import with zero cited rows)

## 4. Historical Process & Release Archive

> **Note**: The links below preserve approved historical specs, implementation plans, and immutable release records for auditability. Current system behavior and authoritative contracts live in code, tests, and Sections 1–3 above.

- **Approved Specs & Plans Status Index**: [superpowers/README.md](superpowers/README.md)
- **Full PR Lineage & Boundary Archive**: [reference/release-history-and-boundaries.md](reference/release-history-and-boundaries.md)

<details>
<summary>Immutable Historical Releases (v0.1.0 – v0.1.5)</summary>

- [v0.1.5 Release Notes](releases/v0.1.5.md) · [Verification Guide](how-to/verify-v0.1.5-release.md)
- [v0.1.4 Release Notes](releases/v0.1.4.md) · [Verification Guide](how-to/verify-v0.1.4-release.md)
- [v0.1.3 Release Notes](releases/v0.1.3.md) · [Verification Guide](how-to/verify-v0.1.3-release.md)
- [v0.1.2 Release Notes](releases/v0.1.2.md) · [Verification Guide](how-to/verify-v0.1.2-release.md)
- [v0.1.1 Release Notes](releases/v0.1.1.md) · [Verification Guide](how-to/verify-v0.1.1-release.md)
- [v0.1.0 Release Notes](releases/v0.1.0.md) · [Verification Guide](how-to/verify-v0.1.0-release.md)

</details>
