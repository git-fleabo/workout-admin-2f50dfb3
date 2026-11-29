import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, it, expect, vi } from "vitest";
import { useState, type ReactNode } from "react";
const mocks = vi.hoisted(() => ({ overview: vi.fn(), activate: vi.fn() }));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: ReactNode; to: string }) => <a href={to}>{children}</a>,
}));
vi.mock("@/lib/supabase-programmes.browser", () => ({
  getMyProgrammeOverviewClient: mocks.overview,
  setProgrammeAssignmentStatusClient: mocks.activate,
  changeProgrammeRunClient: vi.fn(),
  chooseNextProgrammeSessionClient: vi.fn(),
}));
vi.mock("@/components/personal-programme-editor", () => ({
  PersonalProgrammeEditor: ({
    assignment,
    lockedWorkoutIds,
    initialWorkoutId,
  }: {
    assignment: { id: string };
    lockedWorkoutIds: string[];
    initialWorkoutId?: string;
  }) => {
    const [value, setValue] = useState("Unsaved target");
    return (
      <div>
        Editor for {assignment.id}, locked {lockedWorkoutIds.length}
        {initialWorkoutId ? <p>Reviewing {initialWorkoutId}</p> : null}
        <label>
          Draft target
          <input value={value} onChange={(event) => setValue(event.target.value)} />
        </label>
      </div>
    );
  },
}));
vi.mock("@/components/programme-support-planner", () => ({
  ProgrammeSupportPlanner: () => <p>Supporting schedule details</p>,
}));
import { MyProgrammeOverview } from "@/components/my-programme-overview";
const source = {
  id: "source",
  name: "Starting model",
  sessionsPerWeek: 2,
  workouts: [
    { id: "w1", name: "Original A", sequenceIndex: 0, weekNumber: 1 },
    { id: "w2", name: "Original B", sequenceIndex: 1, weekNumber: 1 },
  ],
};
const current = {
  id: "current",
  programId: "source",
  status: "active",
  currentWorkoutIndex: 0,
  startedOn: "2026-10-05",
  cycleNumber: 1,
};
const draft = {
  ...current,
  id: "draft",
  status: "paused",
  personalProgramme: {
    name: "My draft",
    sessions: [
      { workoutId: "w1", name: "My A" },
      { workoutId: "w2", name: "My B" },
    ],
  },
};
const renderOverview = (initialAssignmentId?: string, initialWorkoutId?: string) =>
  render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <MyProgrammeOverview
        initialAssignmentId={initialAssignmentId}
        initialWorkoutId={initialWorkoutId}
      />
    </QueryClientProvider>,
  );
describe("planning a personal version alongside a current run", () => {
  beforeEach(() => {
    mocks.activate.mockReset();
  });
  it("opens saved targets for a session linked from Today", async () => {
    mocks.overview.mockResolvedValue({
      assignments: [{ ...draft, status: "active" }],
      templates: [source],
      skippedWorkoutIds: [],
      lockedWorkoutIds: [],
    });
    renderOverview("draft", "w1");
    expect(await screen.findByText("Reviewing w1")).toBeVisible();
    expect(screen.getByText("Saved sessions and targets (2)").closest("details")).toHaveAttribute(
      "open",
    );
    expect(mocks.activate).not.toHaveBeenCalled();
  });
  it("shows every week's saved targets and compares the selected exercise across weeks", async () => {
    const bench = (weights: string[]) => ({
      exercise: "Bench Press",
      trackingMode: "weight_reps",
      setRows: weights.map((weight) => ({ weight, reps: "5" })),
    });
    mocks.overview.mockResolvedValue({
      assignments: [
        {
          ...current,
          currentWorkoutIndex: 1,
          personalProgramme: {
            name: "My training block",
            sessions: [
              { workoutId: "w1", name: "My A", plan: { movements: [bench(["60", "60", "60"])] } },
              {
                workoutId: "w2",
                name: "My B",
                plan: { movements: [bench(["70", "65"])] },
                reviewedPlan: {
                  movements: [
                    bench(["67.5", "62.5"]),
                    {
                      exercise: "Front Lever",
                      trackingMode: "hold",
                      setRows: [{ durationSeconds: "20" }],
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
      templates: [
        { ...source, workouts: [source.workouts[0], { ...source.workouts[1], weekNumber: 2 }] },
      ],
      skippedWorkoutIds: ["w1"],
      lockedWorkoutIds: ["w1"],
    });
    renderOverview();
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "View programme targets" }));
    const dialog = within(screen.getByRole("dialog", { name: "Programme targets" }));
    expect(dialog.getByRole("heading", { name: "Week 1" })).toBeVisible();
    expect(dialog.getByRole("heading", { name: "Week 2" })).toBeVisible();
    expect(dialog.getByText("3 sets × 60 kg · 5 reps")).toBeVisible();
    expect(dialog.getByText("1 set × 67.5 kg · 5 reps / 1 set × 62.5 kg · 5 reps")).toBeVisible();
    expect(dialog.getByText("1 set × 20 sec")).toBeVisible();
    expect(dialog.getByText("Skipped")).toBeVisible();
    expect(dialog.queryByText(/70 kg/)).not.toBeInTheDocument();

    await user.selectOptions(dialog.getByRole("combobox", { name: "Exercise" }), "Bench Press");
    expect(dialog.getAllByText("Bench Press", { selector: "p" })).toHaveLength(2);
    expect(dialog.queryByText("1 set × 20 sec")).not.toBeInTheDocument();
    await user.selectOptions(dialog.getByRole("combobox", { name: "Week" }), "2");
    expect(dialog.queryByRole("heading", { name: "Week 1" })).not.toBeInTheDocument();
    expect(dialog.getByRole("heading", { name: "Week 2" })).toBeVisible();
  });
  it("leads an active run with its next action and keeps unsaved editing through disclosure changes", async () => {
    const activePersonal = {
      ...draft,
      id: "current",
      status: "active",
      personalProgramme: {
        ...draft.personalProgramme,
        sessions: [
          { workoutId: "w1", name: "Week 1 · Capacity" },
          { workoutId: "w2", name: "Week 1 · Intensity" },
        ],
      },
    };
    const baseline = JSON.stringify(activePersonal);
    mocks.overview.mockResolvedValue({
      assignments: [activePersonal],
      templates: [source],
      skippedWorkoutIds: [],
      lockedWorkoutIds: ["w1"],
    });
    renderOverview();
    const action = await screen.findByRole("link", { name: "Go to next workout", exact: true });
    const summary = screen.getByText("Saved sessions and targets (2)");
    expect(summary.closest("details")).not.toHaveAttribute("open");
    expect(
      screen.getByText("Supporting goals and schedule").closest("details"),
    ).not.toHaveAttribute("open");
    expect(screen.getByText("Programme controls").closest("details")).not.toHaveAttribute("open");
    expect(action.compareDocumentPosition(summary) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      within(screen.getByText("Next to complete").parentElement!).getByText("Week 1 · Capacity", {
        exact: true,
      }),
    ).toBeVisible();
    expect(screen.queryByText(/Week 1 · Week 1/)).toBeNull();
    await userEvent.click(summary);
    const target = screen.getByRole("textbox", { name: "Draft target" });
    expect(target).toBeVisible();
    await userEvent.clear(target);
    await userEvent.type(target, "Keep this unsaved edit");
    await userEvent.click(summary);
    await userEvent.click(summary);
    expect(screen.getByRole("textbox", { name: "Draft target" })).toHaveValue(
      "Keep this unsaved edit",
    );
    expect(JSON.stringify(activePersonal)).toBe(baseline);
    expect(mocks.activate).not.toHaveBeenCalled();
  });
  it("opens a draft for editing without pausing or changing the current programme", async () => {
    mocks.overview.mockImplementation(async (selected?: string) => ({
      assignments: [current, draft],
      templates: [source],
      skippedWorkoutIds: [],
      lockedWorkoutIds: selected === "draft" ? [] : ["w1"],
    }));
    renderOverview("draft");
    expect(await screen.findByText("Editor for draft, locked 0")).toBeInTheDocument();
    expect(screen.getByText("Saved sessions and targets (2)").closest("details")).toHaveAttribute(
      "open",
    );
    expect(screen.getByRole("button", { name: "Start programme" })).toBeDisabled();
    expect(screen.getByText(/Pause or end your current programme/)).toBeInTheDocument();
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Back to current programme" }));
    await waitFor(() =>
      expect(screen.queryByText("Editor for draft, locked 0")).not.toBeInTheDocument(),
    );
    expect(mocks.activate).not.toHaveBeenCalled();
  });
  it("lets a prepared draft be activated explicitly when no other run is active", async () => {
    mocks.activate.mockReset();
    mocks.activate.mockResolvedValue(draft);
    mocks.overview.mockResolvedValue({
      assignments: [draft],
      templates: [source],
      skippedWorkoutIds: [],
      lockedWorkoutIds: [],
    });
    renderOverview();
    expect(await screen.findByText("Editor for draft, locked 0")).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "Start programme" }));
    await waitFor(() => expect(mocks.activate).toHaveBeenCalledWith("draft", "active"));
  });
});
