import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import Home from "../../app/page";
import { AdvisorWorkspacePreview } from "../../components/presentation/AdvisorWorkspacePreview";
import { AdvisorWorkspaceShell } from "../../components/presentation/AdvisorWorkspaceShell";
import { PresentationProvider } from "../../lib/presentation/context";
import {
  WORKFLOW_STAGES,
  collaborationWorkflowStage,
  connectedWorkflowStage,
  planExecutionWorkflowStage,
} from "../../lib/presentation/journey";
import { en, zhCN } from "../../lib/presentation/catalog";
import { PORTFOLIO_PREVIEW } from "../../lib/presentation/portfolio";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("advisor workspace presentation contract", () => {
  it("freezes the approved advisor-first metadata and hero copy", () => {
    expect(zhCN.documentTitle).toBe("Night Voyager｜为留学顾问打造的 AI 协作平台");
    expect(zhCN.documentDescription).toBe(
      "Night Voyager 帮助顾问把散落在对话里的预算、目标、时间和现实条件整理清楚，再据此比较不同路线、说明推荐理由，并推进下一步。",
    );
    expect(zhCN.rootEyebrow).toBe("为留学顾问打造的 AI 协作平台");
    expect(zhCN.rootTitle).toBe("让复杂的留学规划，清晰地向前。");
    expect(zhCN.rootSummary).toBe(
      "Night Voyager 帮助顾问把散落在对话里的预算、目标、时间和现实条件整理清楚，再据此比较不同路线、说明推荐理由，并推进下一步。AI 协助整理与分析，关键判断仍由顾问完成。",
    );
    expect(zhCN.rootReplayAction).toBe("回放一个留学个案");
    expect(zhCN.rootSecondaryAction).toBe("GitHub ↗");

    expect(en.documentTitle).toBe(
      "Night Voyager | An AI Collaboration Platform Built for Study-Abroad Advisors",
    );
    expect(en.documentDescription).toBe(
      "Night Voyager helps advisors organize the budgets, goals, timelines, and practical constraints scattered across conversations, then compare routes, explain recommendations, and move the next step forward.",
    );
    expect(en.rootEyebrow).toBe("An AI collaboration platform built for study-abroad advisors");
    expect(en.rootTitle).toBe(
      "Move complex study-abroad planning forward with clarity.",
    );
    expect(en.rootSummary).toBe(
      "Night Voyager helps advisors organize the budgets, goals, timelines, and practical constraints scattered across conversations, then compare routes, explain recommendations, and move the next step forward. AI assists with organization and analysis; the advisor retains every consequential judgment.",
    );
    expect(en.rootReplayAction).toBe("Replay a study-abroad case");
    expect(en.rootSecondaryAction).toBe("GitHub ↗");
  });

  it("uses the closed five-stage workflow and fails closed for unknown state", () => {
    expect(WORKFLOW_STAGES).toEqual([
      "consultation_intake",
      "client_fact_review",
      "route_analysis",
      "client_confirmation",
      "execution_followup",
    ]);
    expect(collaborationWorkflowStage("bootstrapping_parent")).toBe("consultation_intake");
    expect(collaborationWorkflowStage("proposal_pending")).toBe("client_fact_review");
    expect(collaborationWorkflowStage("replan_required")).toBe("route_analysis");
    expect(collaborationWorkflowStage("recoverable_error", "replan_required")).toBe("route_analysis");
    expect(collaborationWorkflowStage("recoverable_error", "future_state_secret")).toBeNull();
    expect(connectedWorkflowStage("revision_requested")).toBe("client_fact_review");
    expect(connectedWorkflowStage("task_streaming")).toBe("route_analysis");
    expect(connectedWorkflowStage("advisor_review")).toBe("route_analysis");
    expect(connectedWorkflowStage("family_review")).toBe("client_confirmation");
    expect(connectedWorkflowStage("plan_ready")).toBe("execution_followup");
    expect(connectedWorkflowStage("role_switching", { value: "advisor_review" })).toBe("route_analysis");
    expect(connectedWorkflowStage("recoverable_error", { value: "family_review" })).toBe("client_confirmation");
    expect(connectedWorkflowStage("active_task")).toBeNull();
    expect(connectedWorkflowStage("review_required")).toBeNull();
    expect(connectedWorkflowStage("recoverable_error", { value: "future_state_secret" })).toBeNull();
    expect(planExecutionWorkflowStage("ready_to_start")).toBe("execution_followup");
    expect(planExecutionWorkflowStage("recoverable_error")).toBe("execution_followup");
    expect(planExecutionWorkflowStage("future_state_secret")).toBeNull();
  });

  it("freezes proof-segment labels and deterministic root preview facts", () => {
    expect(PORTFOLIO_PREVIEW.proofSegment).toBe("connected_same_case");
    expect(PORTFOLIO_PREVIEW.syntheticBoundary).toBe(true);
    expect(PORTFOLIO_PREVIEW.intendedField).toBe("computing");
    expect(PORTFOLIO_PREVIEW.budget).toEqual({
      currency: "CNY",
      preferredMinor: 30_000_000,
      hardCeilingMinor: 40_000_000,
    });
    expect(PORTFOLIO_PREVIEW.routes.map(({ id }) => id)).toEqual([
      "australia",
      "japan",
      "malaysia",
    ]);
    expect(PORTFOLIO_PREVIEW.routes.map(({ outcome }) => outcome)).toEqual([
      "recommended_with_condition",
      "conditional",
      "blocked",
    ]);
    expect(PORTFOLIO_PREVIEW.nextAction).toBe("review_routes");
    expect(JSON.stringify(PORTFOLIO_PREVIEW)).not.toMatch(
      /Synthetic (Australia|Japan|Malaysia) Institution|Synthetic Demo Publisher|40000000-0000|51000000-0000|2026-07-01/i,
    );
    expect(zhCN.workflowStageConsultationIntake).toBe("咨询接入");
    expect(zhCN.workflowStageClientFactReview).toBe("信息核验");
    expect(zhCN.workflowStageRouteAnalysis).toBe("方案研判");
    expect(zhCN.workflowStageClientConfirmation).toBe("客户确认");
    expect(zhCN.workflowStageExecutionFollowup).toBe("执行跟进");
    expect(en.workflowStageConsultationIntake).toBe("Consultation intake");
    expect(en.workflowStageClientFactReview).toBe("Client fact review");
    expect(en.workflowStageRouteAnalysis).toBe("Route analysis");
    expect(en.workflowStageClientConfirmation).toBe("Client confirmation");
    expect(en.workflowStageExecutionFollowup).toBe("Execution follow-up");
  });

  it("keeps the canonical preview as the only production route model", () => {
    const source = readFileSync(resolve(process.cwd(), "lib/presentation/portfolio.ts"), "utf8");

    expect(source).not.toContain("PORTFOLIO_ROUTE_STOPS");
    expect(source).not.toContain("PortfolioRouteStop");
  });

  it("renders the root as an advisor workspace and keeps the root static", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const storageRead = vi.spyOn(Storage.prototype, "getItem");
    const { container } = render(<PresentationProvider><Home /></PresentationProvider>);

    expect(screen.getByRole("heading", { level: 1, name: zhCN.rootTitle })).toBeInTheDocument();
    expect(screen.getAllByText(zhCN.rootEyebrow)).toHaveLength(2);
    expect(screen.getAllByText(/为留学顾问打造的 AI 协作平台/).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: zhCN.rootReplayAction })).toHaveAttribute("href", "/case-replay/index.html");
    expect(screen.getByRole("link", { name: zhCN.rootSecondaryAction })).toHaveAttribute(
      "href",
      "https://github.com/iTao-AI/night-voyager",
    );
    const workflow = container.querySelector<HTMLElement>(".portfolio-workflow-list")!;
    expect(within(workflow).getByText("咨询接入")).toBeInTheDocument();
    expect(within(workflow).getByText("信息核验")).toBeInTheDocument();
    expect(within(workflow).getByText("方案研判")).toBeInTheDocument();
    expect(within(workflow).getByText("客户确认")).toBeInTheDocument();
    expect(within(workflow).getByText("执行跟进")).toBeInTheDocument();

    const navigation = screen.getByRole("navigation", { name: zhCN.rootNavigationLabel });
    expect(withinText(navigation)).not.toMatch(/家庭表达|家庭决定|顾问到家庭决策流程/);
    expect(withinText(document.querySelector("main")!)).not.toMatch(/家庭表达|家庭决定|顾问到家庭决策流程/);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageRead.mock.calls.some(([key]) => key === "night-voyager:m5")).toBe(false);
  });

  it("keeps the public root hierarchy advisor-first in both locales", () => {
    const { container } = render(<PresentationProvider><Home /></PresentationProvider>);
    const assertAdvisorFirst = (locale: "zh-CN" | "en") => {
      const navigation = screen.getByRole("navigation", {
        name: locale === "zh-CN" ? zhCN.rootNavigationLabel : en.rootNavigationLabel,
      });
      const headings = container.querySelectorAll(".advisor-portfolio-shell h1, .advisor-portfolio-shell h2, .advisor-portfolio-shell h3");
      expect(withinText(navigation)).not.toMatch(/家庭表达|家庭决定|顾问到家庭决策流程|Family input|Family decision|Advisor-to-family decision flow/i);
      expect([...headings].map((heading) => heading.textContent ?? "").join(" ")).not.toMatch(
        /家庭表达|家庭决定|顾问到家庭决策流程|Family input|Family decision|Advisor-to-family decision flow/i,
      );
    };

    assertAdvisorFirst("zh-CN");
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    assertAdvisorFirst("en");
  });

  it("keeps the shared shell presentation-only and exposes one route heading", () => {
    const sourcePaths = [
      "components/presentation/AdvisorWorkspaceShell.tsx",
      "components/presentation/WorkflowRail.tsx",
      "components/presentation/AdvisorWorkspacePreview.tsx",
    ];
    for (const relativePath of sourcePaths) {
      const source = readFileSync(resolve(process.cwd(), relativePath), "utf8");
      expect(source).not.toMatch(/fetch\s*\(|XMLHttpRequest|EventSource|localStorage\.setItem|sessionStorage\.setItem|document\.cookie|createTask|mutation/i);
    }

    render(
      <PresentationProvider>
        <AdvisorWorkspaceShell
          activeRole="advisor"
          contextKey="contextPortfolio"
          currentStage="route_analysis"
          mainId="shell-main"
          proofSegment="independent_execution_scenario"
          status={<p>Current route analysis</p>}
          titleKey="rootTitle"
        >
          <p>Current work</p>
        </AdvisorWorkspaceShell>
      </PresentationProvider>,
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(zhCN.proofSegmentIndependentExecutionScenario)).toBeInTheDocument();
    expect(screen.getByRole("list", { name: zhCN.workflowRailLabel })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").filter((item) => item.getAttribute("aria-current") === "step")).toHaveLength(1);
  });

  it("keeps a filled primary action singular in the preview and labels plan as separate", () => {
    const { container } = render(
      <PresentationProvider>
        <AdvisorWorkspacePreview />
      </PresentationProvider>,
    );
    expect(container.querySelectorAll("[data-primary-action='true']")).toHaveLength(1);
    expect(container.querySelectorAll("[data-proof-segment='independent_execution_scenario']")).toHaveLength(0);
    expect(screen.getAllByText(/澳大利亚|Australia/).length).toBeGreaterThan(0);
    expect(zhCN.separateExecutionScenario).toMatch(/单独|独立/);
    expect(en.separateExecutionScenario).toMatch(/separate|independent/i);
  });
});

function withinText(element: Element): string {
  return element.textContent ?? "";
}
