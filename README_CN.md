# Night Voyager

[English](README.md) | 简体中文 · [双语交互回放](https://itao-ai.github.io/night-voyager/) · [文档地图](docs/README.md) · [稳定版 v0.1.6](https://github.com/iTao-AI/night-voyager/releases/tag/v0.1.6)

Night Voyager 帮助留学顾问比较路线、说清取舍，并将家庭确认的选择落实为有责任人和日期的行动计划。

## 顾问工作台概览

![顾问工作台基于合成个案比较澳大利亚、日本和马来西亚](docs/assets/advisor-workspace-overview.png)

留学顾问团队与参与确认的学生和家长共同推进同一 Case。顾问根据已确认的事实和可追溯的证据比较可行路线。顾问审核后，家庭明确选择，系统将选择、取舍与时间线写入回执，并把同一 Case 交接到执行环节。[截图清单](docs/evidence/advisor-showcase-manifest.json)记录来源版本、页面状态、图像尺寸和 SHA-256。

回放记录了用 v0.1.6 实跑的同一合成个案。可以逐步查看预算确认、路线审核、家庭回执和暂停重评，并展开原始运行截图。需要离线查看时，可从本地仓库用浏览器打开 [`web/public/case-replay/index.html`](web/public/case-replay/index.html)。[项目作品页](https://itao-ai.github.io/my-website/#experience)

## 运行稳定版演示

已发布的 v0.1.6 使用合成数据与确定性适配器，在本地运行。需要 Docker Desktop、Docker Compose 和 GNU Make。

```bash
git clone --branch v0.1.6 --depth 1 https://github.com/iTao-AI/night-voyager.git
cd night-voyager
make doctor
make demo
```

打开 [本地咨询流程](http://127.0.0.1:3000/demo/collaboration)。按 [演示步骤](https://github.com/iTao-AI/night-voyager/blob/v0.1.6/docs/operations/collaboration-walkthrough.md) 确认合成家庭预算，在 `/demo` 显式启动规划。完成路线比较和顾问审核后，以家长身份确认，查看回执和时间线，再把同一 Case 带入执行。结束后运行 `make down`。

| 可以看什么 | 演示内容 |
| --- | --- |
| [顾问路线比较](docs/assets/advisor-workspace-overview.png) | 示例个案中，澳大利亚在预算条件下推荐，日本有条件备选，马来西亚暂不可选。 |
| [家庭决策回执与时间线](docs/assets/advisor-normal-path.png) | 家庭选择先写入回执，再把同一 Case 交接到执行。 |
| [独立阻塞执行场景](docs/assets/advisor-blocked-recovery.png) | 顾问可暂停当前检查点，并要求重新评估。 |
| [移动端路线比较](docs/assets/advisor-workspace-mobile.png) | 在标准 390x844 视口读取路线差异和证据。 |

[稳定版实跑记录](docs/evidence/product-demo-v0.1.6.md)

## 当前源码的后续流程

默认分支使用 migration `0017`，已发布的 v0.1.6 使用 `0015`。以下能力在发布后加入，沿用本地合成演示环境。

- **修改已确认预算。** 顾问发起修订，核验家长提出的新预算，重跑规划并审查前后比较。随后由家长明确接受预算区间和必要取舍。[预算修订步骤](docs/operations/customer-revision-recovery.md#revise-one-confirmed-fact)
- **推迟受支持的入学时间。** 单独启用可选 Case 后打开 `/demo?scenario=intake-delay`。学生提出从 `2027-02` 到 `2028-02` 的受支持变更，顾问确认月份后启动新规划。[可选场景准备](docs/operations/controlled-intake-revision.md)
- **恢复符合条件的终态任务。** 顾问授权新任务和 SSE 流，并重新审核。[任务恢复步骤](docs/operations/customer-revision-recovery.md#recover-a-qualified-failed-task)
- **交接已保存的重评。** 复制检查点、触发原因、日期和顾问下一步责任。当前执行保持停止，后续流程另行授权。[重评交接步骤](docs/operations/plan-execution-walkthrough.md#read-and-copy-a-saved-handoff)

<details>
<summary>判断原则与截图说明</summary>

### 五阶段工作流

1. **确认事实：** 将已确认事实与对话草稿、待核实假设分开。
2. **比较路线：** 后续规划只使用明确确认的事实，按个案约束比较具备条件的路线。
3. **顾问审核：** 由顾问批准、修改或停止拟议方案。
4. **客户确认：** 保留客户的责任和明确选择。
5. **记录结果并提供下一步交接：** 持久化决策回执与行动时间线，并提供现有的角色受限入口，让同一 Case 可以继续进入执行工作区。

## 三个产品判断

- **事实先于规划：** 已确认事实与对话草稿分开保存；后续规划只使用明确确认的事实。
- **建议不能替代责任：** 智能助手可以分析并提出建议，但承担责任的决定和行动仍由顾问与客户负责，不能由模型代替。
- **变化时保留恢复入口：** 当方案前提发生变化或执行受阻时，保留版本、回执和恢复入口，不沿用过期状态继续执行。

已提交的 `advisor-normal-path.png` 是同一咨询个案的回执与行动时间线交接帧：路线研判、顾问审核和客户确认完成后，现有主操作会在 `/demo/plan?case_id=<case_id>` 把同一 Case 继续带入由服务器推导、按角色限制的执行工作区。裸 `/demo/plan` 仍是单独设置的 Happy / Blocked 场景，不承接这个 Case 或 session。

阻塞帧展示一个单独设置的确定性执行场景：当方案前提或预算发生变化，导致检查点受阻时，工作流回到顾问重新评估或安全停止。它不表示前一咨询个案会延续到这个独立场景，也不代表生产结果。

</details>

## 详细证明

### 架构

![同一 Case 经过人工确认和确定性流程，由 Next.js、FastAPI 与 PostgreSQL 支撑](docs/assets/night-voyager-architecture.svg)

浏览器通过 Next.js BFF 访问 FastAPI。确定性规则与 PostgreSQL 的租户权限约束个案、审批和回执。持久化任务由 worker 执行，进度通过授权 SSE 返回。[架构与权责](DESIGN.md) · [v0.1.6 验证](docs/how-to/verify-v0.1.6-release.md)


当前 release boundary 是 v0.1.6：local synthetic、provider-free 的 portfolio release。v0.1.6 已发布，尚未部署。Night Voyager 仍是面向留学顾问的 AI 协作平台，展示 reference-driven advisor-centered root 与三个 demo route 共享的 workspace shell。root 是 static presentation evidence，demo route 则是 local synthetic、provider-free。same-Case execution continuation 已在当前 default branch 通过 PR #103 合并。它仍是 local synthetic、provider-free，已纳入 v0.1.6，仍未部署。presentation-only root 不发起 API、session、task 或 EventSource。

完整 governed walkthrough 从 `/demo/collaboration` 开始，经 `/demo` 继续同一 Case；到达 `plan_ready` 后，主操作会进入 `/demo/plan?case_id=<case_id>`，继续使用现有 execution workspace。连接证明会保留 server-derived revision、decision、receipt、timeline、execution、role handoff、blocked checkpoint 与 `pending_future_authorization`。裸 `/demo/plan` 与 `?scenario=blocked` 仍是独立播种的 Happy / Blocked recovery 场景，不承接连接 Case 或 session。截图是评审证据，不是功能权威；semantic assertions 才是 acceptance authority。

<details>
<summary>历史视觉证明截图</summary>

![Chinese-first Night Voyager 作品集入口](docs/assets/night-voyager-portfolio-entry.png)

![review-required 阶段的 Advisor Ledger](docs/assets/m5-advisor-ledger.png)

![客户确认回执与 TimelinePlan](docs/assets/m5-family-receipt-timeline.png)

![Governed collaboration confirmed fact](docs/assets/collaboration-confirmed-fact.png)

![Planning revision comparison 与 renewed review](docs/assets/night-voyager-planning-revision.png)

Governed plan-execution development evidence（仅 synthetic review evidence）：[current action](docs/assets/plan-execution-current-action.png)、[advisor review](docs/assets/plan-execution-advisor-review.png)、[mobile reassessment](docs/assets/plan-execution-reassessment-mobile.png) 与 [mobile recovery](docs/assets/plan-execution-recovery-mobile.png)。Semantic assertions 才是 acceptance authority；截图是评审证据，不是功能权威。

</details>

## 工程证据

- **PostgreSQL 与 forced RLS：** tenant-scoped runtime role 通过狭窄 authority path 读写；released graph 为 `0001 -> 0002 -> 0003 -> 0004 -> 0005 -> 0006 -> 0007 -> 0008 -> 0009 -> 0010 -> 0011 -> 0012 -> 0013 -> 0014 -> 0015`，v0.1.6 identity 固定在 migration `0015`。
- **Durable task 与 SSE：** `AgentTask` 可跨 worker/API restart 保持，使用 bounded lease 与 generation fencing，并恢复授权 event stream。
- **Human gates：** deterministic evidence policy、advisor review 与显式 family confirmation 相互分离；模型或 adapter 输出不能自行获得 promotion authority。
- **Governed DRA mixed planning：** optional offline proof 只导入 `UNTRUSTED_CANDIDATE`；assigned-advisor verification 与 promotion 共用一个原子数据库 gate，并通过既有 durable worker 物化一个 governed mixed PlanningRun。当前 provider-free prerequisite 将 strict new work 固定到 exact post-release commit `01ba21f2996769e68cbc88f4bb0596740df27f6b` 与 `generic-strict-citation@1`；它不属于 DRA v0.1.6 release。
- **Governed collaboration authority：** v0.1.2 release 将共享 `MessageEvent` communication、typed `MemoryCandidate` proposal、assigned-advisor verification 与 atomic versioned `ConfirmedFact` publication 分离。
- **Versioned Skill runtime：** v0.1.2 release 治理 exact six-key catalog、deterministic evaluation、owner activation/rollback、five-field task/execution pin，以及 start 前的 packaged-registry validation。
- **Explicit fact-to-plan authority：** v0.1.3 migration `0009` 把 first deterministic task creation 固定为 atomic `intake -> planning` authority，并在同一 transaction 写入 pinned task、dispatch、first event 与 idempotency result；legacy runtime transition authority 继续被撤回。
- **Browser to database：** v0.1.3 `/demo/collaboration` 现在可在不创建 task 的情况下，把已确认的同一 Case 交给 `/demo`；advisor 随后显式启动真实 pinned task、SSE、review、parent decision、receipt 与 timeline 路径。整条 provider-free chain 在真实 Chromium 与 PostgreSQL 上运行，同时两个 route 仍可独立使用。
- **Planning revision journey：** v0.1.4 发布 provider-free `request revision`、controlled student preferred-country change、retained predecessor lineage、successor PlanningRun、deterministic old/new comparison、fresh advisor authorization，以及 only the current family decision。blocked budget counterfactual 不会到达 approval 或 decision。
- **Governed timeline execution：** v0.1.5 发布 provider-free `/demo/plan` vertical、closed Happy/Blocked scenario、structured family attestation、assigned-advisor verification、immutable receipt recovery、PostgreSQL-owned risk/date authority、reassessment stop，以及 bilingual responsive/action-hierarchy proof；不创建新 `AgentTask`、provider call、successor business row 或 deployment。
- **Connected same-Case execution：** 该 continuation 已在当前 default branch 通过 PR #103 合并。它仍是 local synthetic、provider-free，已纳入 v0.1.6，仍未部署。它新增 server-derived case-scoped context，并通过既有 execution reducer、receipt、reload recovery、role handoff、blocked checkpoint 与 reassessment stop 延续 exact connected Case。独立播种的 Happy / Blocked scenario 继续保持独立；它不新增 migration、mutation authority、successor、provider call 或 deployment。
- **Portfolio 与 maintenance boundary：** v0.1.6 记录 v0.1.5 之后的 maintenance：PR #100 的 SQLAlchemy `2.0.52`、PR #101 的 routine frontend patches、PR #104 的 Next.js `16.3.3` security patch、CodeQL default setup，以及 PR #106 的 test-only all-percent repair。这些只是 point-in-time maintenance/hosted-proof facts，不是永久 audit-zero claim；不可变的 v0.1.5 release evidence 保持不变。
- **Complementary-evidence Slice 0 status：** Slice 0 已永久以 local `evaluation_invalid` safe stop 结束。它没有 `MkeCaptureArtifactV2`、Slice 0 terminal receipt、information-gain conclusion、candidate persistence、Slice 1/2 unlock、successful cross-project evidence loop。PR #87 已 merged；hosted CI 与 publication cleanup 已完成；该状态已纳入 v0.1.6，且没有解锁后续阶段。

## 验证 release

Evaluator 只需要 Docker Desktop、Docker Compose 与 GNU Make：

```bash
make help
make doctor
make demo
make proof
make down
```

当前 advisor workspace 入口位于 `http://127.0.0.1:3000/`，SSR 使用 exact `zh-CN`；页头 `中文` / `English` 控件可显式选择 exact `en`。仅展示使用的 preference key 是 `night-voyager:presentation-locale:v1`，不会进入 session journey、HTTP/BFF request、task、SSE 或 domain authority。连接证明按 [collaboration runbook](docs/operations/collaboration-walkthrough.md) 从 `/demo/collaboration` 进入 `/demo`，再进入主操作 `/demo/plan?case_id=<case_id>`；独立执行场景按 [plan execution walkthrough](docs/operations/plan-execution-walkthrough.md) 访问裸 `/demo/plan` 或 `?scenario=blocked`。[v0.1.6 release/source-archive verification guide](docs/how-to/verify-v0.1.6-release.md)定义 current release gates。

如需验证当前 source 的 same-Case walkthrough，请从
`/demo/collaboration` 开始，先输入 preferred 与 hard-ceiling total program budget：默认示例为
`300,000` / `400,000` CNY，`紧预算`示例为 `100,000` / `120,000`。输入必须是正的整元金额，
本地校验通过前不会发送 mutation；提交后的 intent 会在 proposal、advisor review 与 reload recovery
中保持 immutable。然后确认 synthetic family fact，选择
`继续进入规划`（English 为 `Continue to planning`），再在 `/demo` 执行显式 task action。Handoff
本身只做 read-only validation，creates no task。预算过紧时会保留 server-owned routes 与 Evidence，
但不会进入 approval 或 family decision。

Live intake 是 server-backed `/demo/collaboration` route；[collaboration walkthrough](docs/operations/collaboration-walkthrough.md)
中的预算截图只是 static review evidence，不提供 route eligibility 或 authority。

当前 focused planning-revision proof 使用
`NIGHT_VOYAGER_COMPOSE_PROOF_MODE=planning-revision`。Screenshot 维护显式隔离：
`UPDATE_PORTFOLIO_SCREENSHOTS` 更新当前 release captures，
`UPDATE_PLANNING_REVISION_SCREENSHOT` 只能更新
`night-voyager-planning-revision.png`。

v0.1.5 发布的 governed independent execution path 位于裸 `/demo/plan`，操作步骤见
[plan execution walkthrough](docs/operations/plan-execution-walkthrough.md)。
PR #80、PR #83、PR #84 与 PR #85 均已合并并纳入已发布的 v0.1.5；release
包含 governed authority、recovery/reassessment closure、reconciliation，以及
professional presentation/evaluator-first DX。PR #87 已 merged；其 hosted CI 与
publication cleanup 已完成。

`make doctor` 检查 Docker、Compose capability、本地端口、host project filesystem 至少 5 GiB，以及 Docker VM filesystem 至少 8 GiB。运维人员只能通过 `NIGHT_VOYAGER_DOCKER_MINIMUM_KB` 调整 Docker VM 门槛；检查会 fail closed，且绝不会自动删除 Docker 资源。`make demo` 迁移并 seed fresh synthetic stack。`make proof` 验证配置、public hygiene 与隔离 installed wheel，不要求 host Python、uv、Node.js 或 npm。`make compose-proof` 还会在真实 Chromium 中执行 browser-to-database flow。

## 合成与本地边界

- v0.1.6 是 local synthetic portfolio release，在既有 portfolio workflow 上发布 governed timeline execution、recovery/reassessment authority、reconciliation、professional evaluator-facing presentation 与 connected same-Case continuation；仍未部署，也不代表 production deployment 或 production tenancy。
- 仓库不包含真实学生记录，也不宣称录取结果、真实用户、SLA、可用性或业务收益。
- worker 与 SSE 仅提供 deterministic local proof，不代表 distributed high availability。
- Live DRA、OpenClaw、remote provider、消息通道与 product-path MKE 均未连接。Deterministic offline DRA candidate import、atomic promotion 与 governed mixed PlanningRun generation 已在本地实现。两次分别授权的 bounded live attempt 返回了 25 与 83 条 same-run Evidence，全部为 `uncited`，并都在 candidate import 前停止。第三次 provider attempt 未获授权；strict live acceptance 仍不完整。M4B 仍是 optional read-only compatibility adapter，所有投影保持 `UNTRUSTED_CANDIDATE`。
- Planning-revision PR 1、PR 2、PR 3 已在 v0.1.4 作为 controlled provider-free evidence 发布。它保留 25 and 83 row 失败尝试为 zero cited rows；strict live acceptance remains incomplete，且 no third provider attempt。
- Governed collaboration PR A、versioned Skill governance PR B 与 browser walkthrough/inspector PR C 已在 v0.1.2 作为 local synthetic capability 发布。`/demo/collaboration` 本身不创建 `AgentTask`；只有 same-Case handoff 后在 `/demo` 执行显式 action，才会启动既有 governed planning path。
- v0.1.6 不新增 live provider、production deployment、distributed HA、SLA、真实学生数据、真实学校覆盖、顾问团队采用、录取结果或 business-benefit claim。
- Governed timeline-execution PR A/B/C 只作为 local synthetic、provider-free
  evidence 发布；不宣称 deployment、live provider、real user 或 outcome。

## Milestone 与历史

- [v0.1.6 release notes](docs/releases/v0.1.6.md)
- [v0.1.5 historical release notes](docs/releases/v0.1.5.md)
- [v0.1.4 historical release notes](docs/releases/v0.1.4.md)
- [v0.1.3 历史 release notes](docs/releases/v0.1.3.md)
- [v0.1.2 历史 release notes](docs/releases/v0.1.2.md)
- [v0.1.1 历史 release notes](docs/releases/v0.1.1.md)
- [v0.1.0 历史 release notes](docs/releases/v0.1.0.md)
- [架构与 milestone 历史](DESIGN.md)
- [文档索引](docs/README.md)
- [Connected demo storyboard](docs/design/demo-storyboard.md)
- M5 connected advisor-to-family demo 已实现为 [runbook](docs/operations/connected-demo.md)所述的 local synthetic walkthrough。
- [M4B optional read-only MKE candidate proof](docs/operations/mke-candidate-proof.md)；输出保持 `UNTRUSTED_CANDIDATE`。
- [Governed DRA mixed-evidence proof](docs/operations/dra-consumer-proof.md)；candidate import、atomic human promotion 与 governed mixed PlanningRun generation 已形成 deterministic local closure，connected synthetic `/demo` 保持不变。
- [Governed collaboration 与 confirmed-fact reference](docs/reference/collaboration-and-confirmed-facts.md)、[authority runbook](docs/operations/collaboration-authority.md)及 [browser walkthrough](docs/operations/collaboration-walkthrough.md)；PR A 与 PR C 已在 v0.1.2 作为 authority 与 presentation layer 发布。
- [Versioned Skills 与 runtime pins](docs/reference/versioned-skills-and-runtime-pins.md)及 [Skill governance runbook](docs/operations/skill-governance.md)；PR B 已在 v0.1.2 发布，PR C 已实现其 read-only server projection。
- [Governed fact-to-plan walkthrough](docs/operations/collaboration-walkthrough.md)与 [connected continuation](docs/operations/connected-demo.md)；同一 confirmed Case 现在可在本地进入显式 deterministic planning，且不依赖 provider。

## Contributor 路径

Contributor 还需要由 [uv](https://docs.astral.sh/uv/) 管理的 Python 3.12.13、Node.js 24.18.0 与 npm：

```bash
make doctor MODE=dev
make check
make db-check
make collaboration-check
make skills-check
make dra-check
make mke-check
```

更多信息见 [AGENTS.md](AGENTS.md)、[ADR 0012](docs/decisions/0012-versioned-planning-revision-authority.md)、[CONTRIBUTING.md](CONTRIBUTING.md) 与 [SECURITY.md](SECURITY.md)。

## License

MIT
