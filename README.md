# Night Voyager

English | [简体中文](README_CN.md) · [Interactive Case Replay](https://itao-ai.github.io/night-voyager/?lang=en) · [Documentation Map](docs/README.md) · [Stable Release v0.1.6](https://github.com/iTao-AI/night-voyager/releases/tag/v0.1.6)

Night Voyager helps study-abroad advisors compare routes, explain the trade-offs, and carry a family's decision into a plan with named owners and dates.

![Synthetic advisor workspace comparing Australia, Japan, and Malaysia](docs/assets/advisor-workspace-overview.png)

The advisor uses confirmed information and traceable evidence to compare eligible routes. After advisor review, the family makes its own choice. Night Voyager records the decision, its trade-offs and the timeline for continuing the same case. [Screenshot provenance](docs/evidence/advisor-showcase-manifest.json)

The browser replay follows one recorded v0.1.6 synthetic case through budget confirmation, route review, the family receipt, and the pause for reassessment. It serves recorded states and original screenshots. To view it offline, open [`web/public/case-replay/index.html`](web/public/case-replay/index.html) from a local checkout. [Project portfolio](https://itao-ai.github.io/my-website/#experience)

## Run the stable demo

The published v0.1.6 runs locally with synthetic data and deterministic adapters. Install Docker Desktop with Compose and use GNU Make.

```bash
git clone --branch v0.1.6 --depth 1 https://github.com/iTao-AI/night-voyager.git
cd night-voyager
make doctor
make demo
```

Open [the local consultation](http://127.0.0.1:3000/demo/collaboration). Follow the [guided walkthrough](https://github.com/iTao-AI/night-voyager/blob/v0.1.6/docs/operations/collaboration-walkthrough.md) to confirm a synthetic family budget, then start planning explicitly on `/demo`. Review the route analysis, switch to the parent role to confirm the decision, and use the receipt and timeline to continue that same case into execution. Run `make down` when finished.

| What to inspect | What the demo shows |
| --- | --- |
| [Advisor route comparison](docs/assets/advisor-workspace-overview.png) | Australia is recommended with a budget condition, Japan is a conditional alternative, and Malaysia is blocked in the example case. |
| [Family decision receipt and timeline](docs/assets/advisor-normal-path.png) | The recorded choice precedes the handoff into execution on the same case. |
| [Independent blocked execution](docs/assets/advisor-blocked-recovery.png) | The advisor can stop the checkpoint for reassessment. |
| [Mobile route comparison](docs/assets/advisor-workspace-mobile.png) | The comparison and evidence remain readable on a 390px-wide display. |

[Representative run on the published release](docs/evidence/product-demo-v0.1.6.md)

## Current-source workflows

The default branch uses migration `0017`. The published v0.1.6 uses `0015`. The following workflows were added after the release and use the same local synthetic setup.

- **Change a confirmed budget.** Request a revision, confirm the proposed budget as the assigned advisor, then rerun planning and review the comparison. The parent explicitly accepts a budget interval and required trade-offs. [Budget revision walkthrough](docs/operations/customer-revision-recovery.md#revise-one-confirmed-fact)
- **Defer a supported intake.** Enable the opt-in synthetic case at `/demo?scenario=intake-delay`. The student proposes the supported move from `2027-02` to `2028-02`, then the advisor confirms the month and starts new planning. [Controlled intake setup](docs/operations/controlled-intake-revision.md)
- **Recover a qualified terminal task.** The advisor authorizes a fresh task and SSE stream, followed by fresh review. [Task recovery walkthrough](docs/operations/customer-revision-recovery.md#recover-a-qualified-failed-task)
- **Hand off a saved reassessment.** Copy the checkpoint, trigger, dates and next advisor responsibility while execution remains stopped awaiting separate authorization. [Saved handoff walkthrough](docs/operations/plan-execution-walkthrough.md#read-and-copy-a-saved-handoff)

<details>
<summary>How the workflow holds together</summary>

### Five-stage workflow

1. **Confirm facts:** separate confirmed facts from dialogue drafts and assumptions.
2. **Compare routes:** use only explicit facts to compare eligible routes against the case constraints.
3. **Advisor review:** let the advisor approve, revise, or stop the proposed plan.
4. **Client confirmation:** keep the client’s responsibility and explicit choice visible.
5. **Record the outcome and offer the next handoff:** preserve the decision receipt and action timeline, and offer the existing role-gated entry so the same case can continue into the execution workspace.

## Three product judgments

- **Facts before planning:** Confirmed facts are kept separate from dialogue drafts; planning consumes only explicit facts.
- **Recommendations do not replace responsibility:** The Agent analyzes and recommends, but responsibility-bearing decisions and actions remain with the advisor and client, not the model.
- **Recover instead of continuing stale state:** When premises change or execution is blocked, preserve versions, receipts, and recovery entry points instead of continuing with stale state.

The committed `advisor-normal-path.png` is the receipt and action-timeline handoff frame for the same consultation case: after route analysis, advisor review, and client confirmation, the existing primary action continues that same Case at `/demo/plan?case_id=<case_id>` in the server-derived, role-gated execution workspace. Bare `/demo/plan` remains an independently seeded Happy / Blocked scenario and does not carry the Case or session forward.

The blocked frame shows an independently seeded deterministic execution scenario: a premise or budget change blocks the checkpoint, and the workflow returns to advisor reassessment or a safe stop. It does not carry the preceding case into this independent scenario or imply a production outcome.

</details>

## Detailed proof

### Architecture

![One case across two human decisions and a durable workflow on Next.js, FastAPI, and PostgreSQL](docs/assets/night-voyager-architecture.svg)

The Next.js BFF connects the browser to FastAPI. Deterministic policy and tenant-scoped PostgreSQL records govern the case, approvals and receipts. A durable worker runs the planning task, and authorized SSE reports progress. [Architecture and authority](DESIGN.md) · [v0.1.6 verification](docs/how-to/verify-v0.1.6-release.md)


The current release boundary is v0.1.6, a local synthetic and provider-free portfolio release. v0.1.6 is published and not deployed. Night Voyager remains an AI collaboration platform for study-abroad advisors. The current release presents the reference-driven advisor-centered root and three demo routes through one shared workspace shell. The root is static presentation evidence, while the demo routes are local synthetic and provider-free. The connected same-Case execution continuation is merged on the current default branch in PR #103. It remains local synthetic and provider-free, is included in v0.1.6 and is not deployed. The presentation-only root performs no API, session, task, or EventSource work.

The complete governed walkthrough begins at `/demo/collaboration`, continues the same Case through `/demo`, and at `plan_ready` offers `/demo/plan?case_id=<case_id>` as the primary continuation into the existing execution workspace. The connected proof preserves the server-derived revision, decision, receipt, timeline, execution, role handoff, blocked checkpoint, and `pending_future_authorization`; bare `/demo/plan` and `?scenario=blocked` remain independently seeded Happy / Blocked recovery scenarios. Screenshots are review evidence, not functional authority; semantic assertions remain the acceptance authority.

<details>
<summary>Historical visual proof captures</summary>

![Chinese-first Night Voyager portfolio entry](docs/assets/night-voyager-portfolio-entry.png)

![Advisor Ledger at review-required](docs/assets/m5-advisor-ledger.png)

![Client confirmation receipt and TimelinePlan](docs/assets/m5-family-receipt-timeline.png)

![Governed collaboration confirmed fact](docs/assets/collaboration-confirmed-fact.png)

![Planning revision comparison and renewed review](docs/assets/night-voyager-planning-revision.png)

Governed plan-execution development evidence (synthetic review evidence only): [current action](docs/assets/plan-execution-current-action.png), [advisor review](docs/assets/plan-execution-advisor-review.png), [mobile reassessment](docs/assets/plan-execution-reassessment-mobile.png), and [mobile recovery](docs/assets/plan-execution-recovery-mobile.png). Semantic assertions remain the acceptance authority; screenshots are review evidence, not functional authority.

</details>

## Engineering proof

- **PostgreSQL and forced RLS:** tenant-scoped runtime roles read and mutate through narrow authority paths backed by the released graph `0001 -> 0002 -> 0003 -> 0004 -> 0005 -> 0006 -> 0007 -> 0008 -> 0009 -> 0010 -> 0011 -> 0012 -> 0013 -> 0014 -> 0015`; the v0.1.6 identity is fixed at migration `0015`.
- **Durable task and SSE:** an `AgentTask` survives worker/API restarts, uses bounded leases and generation fencing, and resumes an authorized event stream.
- **Human gates:** deterministic evidence policy, advisor review, and explicit family confirmation remain separate authorities; model or adapter output cannot promote itself.
- **Governed DRA mixed planning:** an optional offline proof imports only `UNTRUSTED_CANDIDATE` rows, keeps assigned-advisor verification and promotion in one atomic database gate, and materializes one governed mixed PlanningRun through the existing durable worker. The current provider-free prerequisite pins new strict work to exact post-release commit `01ba21f2996769e68cbc88f4bb0596740df27f6b` and `generic-strict-citation@1`; it is not part of the DRA v0.1.6 release.
- **Governed collaboration authority:** the v0.1.2 release separates shared `MessageEvent` communication, typed `MemoryCandidate` proposals, assigned-advisor verification, and atomic versioned `ConfirmedFact` publication.
- **Versioned Skill runtime:** the v0.1.2 release governs an exact six-key catalog, deterministic evaluation, owner activation/rollback, five-field task/execution pins, and pre-start packaged-registry validation.
- **Explicit fact-to-plan authority:** v0.1.3 migration `0009` makes the first deterministic task creation the atomic `intake -> planning` authority with the pinned task, dispatch, first event, and idempotency result; legacy runtime transition authority stays revoked.
- **Browser to database:** v0.1.3 `/demo/collaboration` hands the confirmed same Case to `/demo` without creating a task; the advisor then explicitly starts the real pinned task, SSE, review, parent decision, receipt, and timeline path. The provider-free chain runs in real Chromium against PostgreSQL, while both routes remain independently usable.
- **Planning revision journey:** v0.1.4 releases provider-free `request revision`, a controlled student preferred-country change, retained predecessor lineage, a successor PlanningRun, deterministic old/new comparison, fresh advisor authorization, and only the current family decision. The blocked budget counterfactual reaches neither approval nor decision.
- **Governed timeline execution:** v0.1.5 releases a provider-free `/demo/plan` vertical, closed Happy/Blocked scenarios, structured family attestations, assigned-advisor verification, immutable receipt recovery, PostgreSQL-owned risk/date authority, a reassessment stop, and a bilingual responsive/action-hierarchy proof. It creates no new `AgentTask`, provider call, successor business row, or deployment.
- **Connected same-Case execution:** PR #103 merged the continuation on the current default branch. It remains local synthetic and provider-free, is included in v0.1.6 and is not deployed. The continuation adds a server-derived case-scoped context and continues the exact connected Case through the existing execution reducer, receipts, reload recovery, role handoff, blocked checkpoint, and reassessment stop. The independently seeded Happy / Blocked scenarios remain available and distinct; it adds no migration, mutation authority, successor, provider call, or deployment.
- **Portfolio and maintenance boundary:** v0.1.6 records post-v0.1.5 maintenance: PR #100 SQLAlchemy `2.0.52`, PR #101 routine frontend patches, PR #104 Next.js `16.3.3` security patch, CodeQL default setup, and PR #106 test-only all-percent repair. These are point-in-time maintenance/hosted-proof facts, not a permanent audit-zero claim; the immutable v0.1.5 release evidence remains unchanged.
- **Complementary-evidence Slice 0 status:** Slice 0 permanently ended as local `evaluation_invalid` safe stop. It has no `MkeCaptureArtifactV2`, Slice 0 terminal receipt, information-gain conclusion, candidate persistence, Slice 1/2 unlock, or successful cross-project evidence loop. PR #87 is merged; hosted CI and publication cleanup are complete; this status is included in v0.1.6 and no later stage was unlocked.

## Evaluate the release

Evaluators need Docker Desktop, Docker Compose, and GNU Make:

```bash
make help
make doctor
make demo
make proof
make down
```

Open `http://127.0.0.1:3000/` for the advisor workspace entry. It server-renders in exact `zh-CN`; use the labelled `中文` / `English` control to select exact `en`. The presentation-only preference is stored at `night-voyager:presentation-locale:v1` and never enters the session journey, HTTP/BFF requests, task, SSE, or domain authority. For the connected same-Case proof, follow the [collaboration runbook](docs/operations/collaboration-walkthrough.md) from `/demo/collaboration` through `/demo` and the primary `/demo/plan?case_id=<case_id>` continuation. For the independent deterministic execution scenarios, use the [execution walkthrough](docs/operations/plan-execution-walkthrough.md) at bare `/demo/plan` or `?scenario=blocked`. The [v0.1.6 release/source-archive verification guide](docs/how-to/verify-v0.1.6-release.md) defines the current release gates.

For the current-source same-Case walkthrough, begin at `/demo/collaboration`,
enter the preferred and hard-ceiling total program budgets (the default
`300,000` / `400,000` CNY example or the `100,000` / `120,000` tight-budget
example), confirm the synthetic family fact, choose `继续进入规划` (`Continue to
planning` in English), and use the explicit task action on `/demo`. Whole-yuan
validation happens locally before any mutation; the submitted intent is then
immutable across proposal, advisor review, and reload recovery. The handoff itself
performs read-only validation and creates no task. After the family decision reaches
`plan_ready`, choose `Continue this Case into execution` and use the existing
execution workspace through reload, role handoff, blocked checkpoint, and advisor
reassessment. The bare `/demo/plan` route remains the independent evaluation path.

The live intake is the server-backed `/demo/collaboration` route. The budget
intake screenshot in the [collaboration walkthrough](docs/operations/collaboration-walkthrough.md)
is static review evidence only; it does not provide route eligibility or authority.

The current focused planning-revision proof uses
`NIGHT_VOYAGER_COMPOSE_PROOF_MODE=planning-revision`. Screenshot maintenance is
explicitly separated: `UPDATE_PORTFOLIO_SCREENSHOTS` updates the current
release captures, while `UPDATE_PLANNING_REVISION_SCREENSHOT` may update only
`night-voyager-planning-revision.png`.

For the governed execution path released in v0.1.5, open bare `/demo/plan` and
follow the independent-scenario section of the [plan execution walkthrough](docs/operations/plan-execution-walkthrough.md).
PR #80, PR #83, PR #84, and PR #85 are merged and included in released v0.1.5;
the release contains the governed authority, recovery/reassessment closure,
reconciliation, and professional presentation/evaluator-first DX. PR #87 is merged;
its hosted CI and publication cleanup are complete.

`make doctor` checks Docker, Compose capability, local ports, at least 5 GiB on the host project filesystem, and at least 8 GiB on the Docker VM filesystem. Operators may override only the Docker VM threshold with `NIGHT_VOYAGER_DOCKER_MINIMUM_KB`; the check fails closed and never removes Docker resources. `make demo` migrates and seeds a fresh synthetic stack. `make proof` verifies configuration, public hygiene, and an isolated installed wheel without requiring host Python, uv, Node.js, or npm. `make compose-proof` additionally exercises the browser-to-database flow in real Chromium.

## Synthetic & Local Boundaries

- **Local synthetic portfolio release**: `v0.1.6` (migration `0015`; current `main` uses `0017`) runs locally with synthetic data and deterministic adapters — not a hosted production deployment, multi-tenant SLA, or admissions-outcome claim.
- **Deterministic local worker & SSE**: Worker execution and SSE replay are verified locally and do not represent distributed high availability.
- **Optional cross-project adapters**: Live DRA, MKE, OpenClaw, and remote LLM providers are not connected to the default `/demo` path. Offline DRA candidate import/promotion and MKE read-only proofs (`UNTRUSTED_CANDIDATE`) remain isolated local capabilities; see [Documentation Map](docs/README.md) for exact records.

## Releases & Documentation

- [Documentation Map](docs/README.md) · [Architecture & Milestones](DESIGN.md) · [Versioned Planning Authority (ADR 0012)](docs/decisions/0012-versioned-planning-revision-authority.md) · [v0.1.6 Release Notes](docs/releases/v0.1.6.md) · [Agent Governance (AGENTS.md)](AGENTS.md)

<details>
<summary>Historical Release Notes (v0.1.0 – v0.1.5) & Deep Walkthrough Links</summary>

- [v0.1.5](docs/releases/v0.1.5.md) · [v0.1.4](docs/releases/v0.1.4.md) · [v0.1.3](docs/releases/v0.1.3.md) · [v0.1.2](docs/releases/v0.1.2.md) · [v0.1.1](docs/releases/v0.1.1.md) · [v0.1.0](docs/releases/v0.1.0.md)
- [Connected demo storyboard](docs/design/demo-storyboard.md) · [Connected Runbook](docs/operations/connected-demo.md) · [Collaboration Walkthrough](docs/operations/collaboration-walkthrough.md)
- [MKE Read-Only Proof](docs/operations/mke-candidate-proof.md) · [DRA Governed Mixed-Evidence Proof](docs/operations/dra-consumer-proof.md) · [Versioned Skills Reference](docs/reference/versioned-skills-and-runtime-pins.md)

</details>

## Contributor Lane

Contributors additionally need Python 3.12.13 managed by [uv](https://docs.astral.sh/uv/), Node.js 24.18.0, and npm:

```bash
make doctor MODE=dev
make check
make db-check
make collaboration-check
make skills-check
make dra-check
make mke-check
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). A Chinese version is available in [README_CN.md](README_CN.md).

## License

MIT
