import { useQuery } from "@tanstack/react-query";
import { ListChecks } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { countLabel } from "@/lib/display-labels";
import { usesDupBackOff } from "@/lib/base-strength-backoff";
import { JACKED_DUMBBELL_METHOD } from "@/lib/programme-methods";
import { buildProgrammeWeekOverview } from "@/lib/programme-overview";
import { getActiveProgrammeStrengthVolumeReviewClient } from "@/lib/supabase-programme-strength-review.browser";
import {
  buildTemplateProgrammeTargets,
  type ProgrammeAssignment,
  type ProgrammeTemplate,
} from "@/lib/supabase-programmes.browser";
import type { WorkoutPlanMovement } from "@/lib/workout-plan";
import { repLabel } from "@/lib/workout-preview";

type ProgrammeTargetsProps = {
  assignment: ProgrammeAssignment;
  template: ProgrammeTemplate;
  skippedWorkoutIds: string[];
};

export function ProgrammeTargetsDialog(props: ProgrammeTargetsProps) {
  const [open, setOpen] = useState(false);
  if (!props.template.workouts.length) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <ListChecks className="mr-1.5 h-4 w-4" /> View programme targets
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-xl p-4 sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>Programme targets</DialogTitle>
          <DialogDescription>
            {props.assignment.personalProgramme?.name ?? props.template.name} ·{" "}
            {countLabel(props.template.workouts.length, "session")}
          </DialogDescription>
        </DialogHeader>
        {open ? <ProgrammeTargetWeeks {...props} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function ProgrammeTargetWeeks({ assignment, template, skippedWorkoutIds }: ProgrammeTargetsProps) {
  const id = useId();
  const [selectedWeek, setSelectedWeek] = useState("");
  const [exercise, setExercise] = useState("");
  const needsVolumeReview =
    template.methodType === "adaptive_strength_12_week" && !assignment.personalProgramme;
  const volumeReview = useQuery({
    queryKey: ["programme-strength-week-review", assignment.id, "volume"],
    queryFn: () => getActiveProgrammeStrengthVolumeReviewClient(assignment.id, assignment.personId),
    enabled: needsVolumeReview,
  });
  const weeks = useMemo(() => {
    const skipped = new Set(skippedWorkoutIds);
    const saved = new Map(
      assignment.personalProgramme?.sessions.map((session) => [session.workoutId, session]),
    );
    return buildProgrammeWeekOverview(
      template.workouts,
      assignment.currentWorkoutIndex,
      template.sessionsPerWeek,
      skipped,
    ).map((week) => ({
      week: week.week,
      sessions: week.workouts.map((workout) => {
        const personal = saved.get(workout.id);
        const targets = personal
          ? {
              movements: (personal.reviewedPlan ?? personal.plan).movements,
              intensityLabels: [],
              selectionNotes: [],
              unresolved: [],
            }
          : buildTemplateProgrammeTargets(workout, template, assignment, volumeReview.data ?? null);
        return {
          id: workout.id,
          name: personal?.name ?? workout.name,
          status: skipped.has(workout.id)
            ? "Skipped"
            : workout.sequenceIndex < assignment.currentWorkoutIndex
              ? "Completed"
              : workout.sequenceIndex === assignment.currentWorkoutIndex &&
                  assignment.status === "active"
                ? "Next"
                : null,
          ...targets,
        };
      }),
    }));
  }, [assignment, template, skippedWorkoutIds, volumeReview.data]);

  if (needsVolumeReview && volumeReview.isPending) {
    return <p className="text-sm text-muted-foreground">Loading your current strength targets…</p>;
  }
  if (needsVolumeReview && volumeReview.isError) {
    return (
      <div className="space-y-2">
        <p role="alert" className="text-sm text-destructive">
          Your strength targets could not be loaded.
        </p>
        <Button variant="outline" onClick={() => void volumeReview.refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  const exercises = [
    ...new Set(
      weeks.flatMap((week) =>
        week.sessions.flatMap((session) => session.movements.map((movement) => movement.exercise)),
      ),
    ),
  ].sort((left, right) => left.localeCompare(right));
  const visibleWeeks = weeks
    .filter((week) => !selectedWeek || String(week.week) === selectedWeek)
    .map((week) => ({
      ...week,
      sessions: exercise
        ? week.sessions.flatMap((session) => {
            const matchingIndexes = session.movements.flatMap((movement, index) =>
              movement.exercise === exercise ? [index] : [],
            );
            const movements = matchingIndexes.map((index) => session.movements[index]);
            return movements.length
              ? [
                  {
                    ...session,
                    movements,
                    intensityLabels: matchingIndexes.map((index) => session.intensityLabels[index]),
                    selectionNotes: [],
                    unresolved: [],
                  },
                ]
              : [];
          })
        : week.sessions,
    }))
    .filter((week) => week.sessions.length);
  const jacked = template.methodType === JACKED_DUMBBELL_METHOD && !assignment.personalProgramme;
  const selectClass =
    "h-10 w-full min-w-0 truncate rounded-md border border-input bg-background px-2 text-sm";

  return (
    <div className="flex min-h-0 min-w-0 flex-col gap-3">
      <p className="text-xs text-muted-foreground">
        {jacked
          ? "Choose loads and work sets during the session using the programme’s prescribed path."
          : "These are planned targets. Future weights and sets may change as your programme progresses."}
      </p>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-2 sm:w-fit sm:grid-cols-[10rem_16rem]">
        <label className="grid min-w-0 gap-1 text-xs font-medium">
          Week
          <select
            className={selectClass}
            value={selectedWeek}
            onChange={(event) => setSelectedWeek(event.target.value)}
          >
            <option value="">All weeks</option>
            {weeks.map(({ week }) => (
              <option key={week} value={week}>
                Week {week}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1 text-xs font-medium">
          Exercise
          <select
            className={selectClass}
            value={exercise}
            onChange={(event) => setExercise(event.target.value)}
          >
            <option value="">All exercises</option>
            {exercises.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div
        key={`${selectedWeek}:${exercise}`}
        role="region"
        aria-label="Planned sets and loads"
        tabIndex={0}
        className="min-h-0 space-y-5 overflow-y-auto overscroll-contain pr-1"
      >
        {!visibleWeeks.length ? (
          <p className="py-4 text-sm text-muted-foreground">
            This exercise has no planned sets in the selected week.
          </p>
        ) : null}
        {visibleWeeks.map((week) => (
          <section key={week.week} aria-labelledby={`${id}-week-${week.week}`}>
            <h3 id={`${id}-week-${week.week}`} className="mb-2 text-sm font-semibold">
              Week {week.week}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {week.sessions.map((session) => (
                <article
                  key={session.id}
                  className="min-w-0 rounded-lg border border-border px-3 py-2.5"
                >
                  <header className="flex flex-wrap items-center justify-between gap-1.5">
                    <h4 className="text-sm font-medium break-words">{session.name}</h4>
                    {session.status ? (
                      <Badge variant={session.status === "Next" ? "default" : "secondary"}>
                        {session.status}
                      </Badge>
                    ) : null}
                  </header>
                  <ul className="mt-1 divide-y divide-border/70">
                    {session.movements.map((movement, index) => (
                      <li key={index} className="space-y-1 py-2 text-sm">
                        <p className="font-medium">{movement.exercise}</p>
                        <p className="text-xs leading-relaxed text-muted-foreground tabular-nums">
                          {jacked
                            ? "Load and work sets chosen during session"
                            : formatSets(movement, session.intensityLabels[index])}
                          {movement.restTime ? ` · Rest ${movement.restTime}` : ""}
                        </p>
                        {jacked && movement.reason ? (
                          <p className="text-xs text-muted-foreground">{movement.reason}</p>
                        ) : null}
                      </li>
                    ))}
                    {session.unresolved.map((entry) => (
                      <li key={entry.id} className="py-2 text-xs text-muted-foreground">
                        {entry.name} · Targets need setup
                      </li>
                    ))}
                    {session.selectionNotes.map((note, index) => (
                      <li key={index} className="py-2 text-xs text-muted-foreground">
                        {note}
                      </li>
                    ))}
                  </ul>
                  {!session.movements.length &&
                  !session.unresolved.length &&
                  !session.selectionNotes.length ? (
                    <p className="text-xs text-muted-foreground">
                      No planned targets saved for this session.
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function formatSets(movement: WorkoutPlanMovement, templateIntensity?: string | null) {
  const groups: { count: number; target: string }[] = [];
  for (const [index, set] of movement.setRows.entries()) {
    const rule = movement.progression?.type === "source" ? movement.baseStrength : undefined;
    const intensity =
      usesDupBackOff(movement) && index > 0
        ? `${rule!.backOffPercent}% of top set`
        : rule?.percent != null
          ? `${rule.percent}% of ${rule.referenceMax != null ? `${rule.referenceMax} kg ` : ""}estimated 1RM`
          : templateIntensity;
    const loadRequired =
      movement.trackingMode === "weight_reps" || movement.trackingMode === "grip_hold";
    const target =
      [
        [
          set.weight ? `${set.weight} kg` : loadRequired ? "Load to choose" : "",
          intensity ? `(target ${intensity})` : "",
        ]
          .filter(Boolean)
          .join(" "),
        set.reps ? repLabel(set.reps) : "",
        set.durationSeconds ? `${set.durationSeconds} sec` : "",
        set.rpe ? `RPE ${set.rpe}` : "",
      ]
        .filter(Boolean)
        .join(" · ") || "Target to choose";
    const previous = groups.at(-1);
    if (previous?.target === target) previous.count += 1;
    else groups.push({ count: 1, target });
  }
  return (
    groups.map(({ count, target }) => `${countLabel(count, "set")} × ${target}`).join(" / ") ||
    "No sets planned"
  );
}
