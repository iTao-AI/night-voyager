# A study-abroad case from budget confirmation to reassessment

Night Voyager v0.1.6 exercises this workflow locally with synthetic data and deterministic adapters. The run used the [published release](https://github.com/iTao-AI/night-voyager/releases/tag/v0.1.6) at commit `ecd1ed3188c402e9de4ba181bfb9936470b50277` and migrated a fresh PostgreSQL database to `0015`.

| Stage | Observed result |
| --- | --- |
| Confirm the budget | The assigned advisor turned the synthetic family's CNY 300,000–400,000 proposal into confirmed fact version 1 and Case revision 2. |
| Plan and review | Entering planning carried the same Case forward. The planning task and initial SSE began with a separate advisor action. The comparison recommended Australia with a budget condition, kept Japan as a conditional alternative, and blocked Malaysia for this case. |
| Record the family decision | Following advisor review, the parent confirmed Australia. The persisted receipt recorded CNY 305,500–400,000 and budget flexibility. The action timeline started with document preparation. |
| Continue or stop | The receipt continued the same Case into execution. A blocked checkpoint led to advisor reassessment. After reload, the previous execution remained stopped and any next workflow awaited separate authorization. |

![The synthetic case's family decision receipt and action timeline after reload](../assets/night-voyager-v0.1.6-decision-receipt.png)

The Chromium run followed the published [collaboration walkthrough](https://github.com/iTao-AI/night-voyager/blob/v0.1.6/docs/operations/collaboration-walkthrough.md). It used the repository's `fact-to-plan.spec.ts` assertions, added screenshots, and confirmed the family's checkbox with the keyboard. The published database verifiers `verify_fact_to_plan_flow.py` and `verify_connected_plan_execution_flow.py` passed against the same run.

The browser caption and budget values describe this synthetic case. For the release gates and reproduction steps, see the [v0.1.6 verification guide](../how-to/verify-v0.1.6-release.md).

## Static replay

Open the [public replay](https://itao-ai.github.io/night-voyager/) or open [the same file](../../web/public/case-replay/index.html) in a browser from the checkout. Its four expandable screenshots come from the representative Chromium run above. Use the steps to read the recorded budget, route comparison, receipt and reassessment. The stable release archive and its instructions reproduce the live local workflow.

GitHub Pages serves the seven replay assets under `web/public/case-replay/`. After CI passes on the commit at the tip of `main`, dispatch `gh workflow run case-replay-pages.yml --ref main -f commit=<verified-main-sha>` with its full SHA. The workflow requires that SHA and publishes only the listed files.
