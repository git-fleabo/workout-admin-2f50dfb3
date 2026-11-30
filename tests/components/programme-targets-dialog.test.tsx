import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ProgrammeTargetsDialog } from "@/components/programme-targets-dialog";
import type { ProgrammeAssignment, ProgrammeTemplate } from "@/lib/supabase-programmes.browser";
import type { PersonalProgrammeMovement } from "@/lib/personal-programme";
import { strengthTemplate } from "../helpers/base-strength-fixtures";

vi.mock("@/lib/supabase-programme-strength-review.browser", () => ({
  getActiveProgrammeStrengthVolumeReviewClient: async () => null,
}));

function movement(overrides: Partial<PersonalProgrammeMovement> = {}): PersonalProgrammeMovement {
  return {
    exerciseId: "bench",
    programmeKey: "bench:0",
    exercise: "Bench Press",
    workoutType: "Strength",
    trackingMode: "weight_reps",
    sourceDate: "",
    reason: "",
    targets: {
      durationMinutes: "",
      distance: "",
      distanceUnit: "",
      rounds: "",
      height: "",
      detail: "",
    },
    progression: { type: "source", minReps: 5, maxReps: 5, incrementKg: 2.5, maxRpe: 8 },
    baseStrength: {
      programme: "volume_intensity",
      week: 1,
      phase: "base",
      wave: 1,
      waveWeek: 1,
      role: "main",
      referenceMax: 103,
      percent: 72.5,
      plusLastSet: false,
      incrementKg: 2.5,
    },
    setRows: Array.from({ length: 3 }, () => ({
      weight: "75",
      reps: "5",
      durationSeconds: "",
      rpe: "",
      completed: true,
    })),
    ...overrides,
  };
}

async function openTargets(movements?: PersonalProgrammeMovement[], source?: ProgrammeTemplate) {
  const template = source ?? {
    ...strengthTemplate("volume_intensity", 1),
    workouts: strengthTemplate("volume_intensity", 1).workouts.slice(0, 1),
  };
  const assignment: ProgrammeAssignment = {
    id: "assignment",
    programId: template.id,
    personId: "person",
    status: "active",
    currentWorkoutIndex: 0,
    startedOn: "2026-11-30",
    completedOn: null,
    notes: null,
    createdAt: "2026-11-30",
    cycleNumber: 1,
    previousAssignmentId: null,
    pools: [],
    exercises: ["Bench Press", "High Bar Squat"].map((exerciseName, index) => ({
      id: `mapping-${index}`,
      slotKey: `slot-${index}`,
      exerciseId: `exercise-${index}`,
      exerciseName,
      focusArea: index ? "Lower Body" : "Push",
      trainingMax: 100,
      enabled: true,
      loadAdjustmentPercent: -5,
      manualAdjustmentPercent: 2.5,
      manualAdjustedAt: null,
      lastDecision: "regress",
    })),
    ...(movements
      ? {
          personalProgramme: {
            name: "My programme",
            sessions: [
              {
                workoutId: template.workouts[0].id,
                revision: 1,
                name: "Session A",
                scheduledDate: "2026-11-30",
                plan: { version: 1, locationKind: "gym", movements },
                reviewedPlan: {
                  version: 1,
                  locationKind: "gym",
                  movements: movements.map((item, index) =>
                    index === 0
                      ? {
                          ...item,
                          setRows: item.setRows.map((set) => ({ ...set, weight: "70" })),
                        }
                      : item,
                  ),
                },
              },
            ],
          },
        }
      : {}),
  };
  const baseline = JSON.stringify(assignment);
  render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <ProgrammeTargetsDialog assignment={assignment} template={template} skippedWorkoutIds={[]} />
    </QueryClientProvider>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "View programme targets" }));
  return { dialog: within(screen.getByRole("dialog")), user, assignment, baseline };
}

it("shows saved intended percentages alongside reviewed loads without deriving them from rounded weights", async () => {
  const { dialog, assignment, baseline } = await openTargets([
    movement(),
    movement({ exercise: "Row", baseStrength: undefined }),
    movement({
      exercise: "Fixed load",
      progression: { type: "fixed", minReps: 5, maxReps: 5, incrementKg: 2.5, maxRpe: 8 },
    }),
  ]);
  expect(
    dialog.getByText("3 sets × 70 kg (target 72.5% of 103 kg estimated 1RM) · 5 reps"),
  ).toBeVisible();
  expect(dialog.getAllByText("3 sets × 75 kg · 5 reps")).toHaveLength(2);
  expect(JSON.stringify(assignment)).toBe(baseline);
});

it("labels DUP back-off sets as a percentage of the top set and leaves its RPE prescription intact", async () => {
  const top = movement();
  const { dialog } = await openTargets([
    movement({ exercise: "Other lift", baseStrength: undefined }),
    movement({
      baseStrength: {
        ...top.baseStrength!,
        programme: "dup",
        phase: "peak",
        percent: null,
        backOffPercent: 90,
      },
      setRows: [
        { weight: "80", reps: "3", durationSeconds: "", rpe: "8", completed: true },
        ...Array.from({ length: 2 }, () => ({
          weight: "72.5",
          reps: "3",
          durationSeconds: "",
          rpe: "",
          completed: true,
        })),
      ],
    }),
  ]);
  expect(
    dialog.getByText(
      "1 set × 80 kg · 3 reps · RPE 8 / 2 sets × 72.5 kg (target 90% of top set) · 3 reps",
    ),
  ).toBeVisible();
  expect(dialog.queryByText(/estimated 1RM/)).not.toBeInTheDocument();
});

it("keeps adaptive target percentages with the correct exercise when filtered", async () => {
  const source = strengthTemplate("volume_intensity", 1);
  const template: ProgrammeTemplate = {
    ...source,
    methodType: "adaptive_strength_12_week",
    defaultSetChoice: "minimum",
    workouts: [
      {
        ...source.workouts[0],
        entries: [75, 80].map((percent, index) => ({
          id: `entry-${index}`,
          exerciseId: null,
          name: "Main lift",
          slotKey: `slot-${index}`,
          orderIndex: index,
          sets: null,
          reps: null,
          minSets: 3,
          maxSets: 3,
          minReps: 5,
          maxReps: 5,
          intensityPercent: percent,
          intensityMinPercent: percent,
          intensityMaxPercent: 90,
          percentBase: "training_max",
          roundingIncrement: 2.5,
          isOptional: false,
          weight: null,
          duration: null,
          rpe: null,
          rpeCap: 8,
          selectionRole: null,
          rest: "3 min",
          notes: null,
        })),
      },
    ],
  };
  const { dialog, user } = await openTargets(undefined, template);
  expect(
    await dialog.findByText(
      "3 sets × 72.5 kg (target 72.5% of 100 kg training max) · 5 reps · Rest 3 min",
    ),
  ).toBeVisible();
  expect(
    dialog.getByText("3 sets × 80 kg (target 77.5% of 100 kg training max) · 5 reps · Rest 3 min"),
  ).toBeVisible();
  await user.selectOptions(dialog.getByRole("combobox", { name: "Exercise" }), "High Bar Squat");
  expect(dialog.getByText(/80 kg \(target 77.5%/)).toBeVisible();
  expect(dialog.queryByText(/target 72.5%/)).not.toBeInTheDocument();
});
