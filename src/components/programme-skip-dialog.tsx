import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SkipForward } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { countLabel, programmeSessionLabel } from "@/lib/display-labels";
import { buildProgrammeWeekOverview } from "@/lib/programme-overview";
import {
  chooseNextProgrammeSessionClient,
  type ProgrammeAssignment,
  type ProgrammeTemplate,
} from "@/lib/supabase-programmes.browser";

export function ProgrammeSkipDialog({
  assignment,
  template,
  disabled = false,
}: {
  assignment: ProgrammeAssignment;
  template: ProgrammeTemplate;
  disabled?: boolean;
}) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [openedAtIndex, setOpenedAtIndex] = useState(assignment.currentWorkoutIndex);
  const [targetId, setTargetId] = useState("");
  const skip = useMutation({
    mutationFn: (workoutId: string) => chooseNextProgrammeSessionClient(assignment.id, workoutId),
    onSuccess: async (count) => {
      await Promise.all(
        [
          "my-programme-overview",
          "programme-assignments",
          "programme-schedule",
          "programme-workout-offers",
          "next-suggested-workouts",
          "scheduled-workout-plans",
          "weekly-review",
        ].map((key) => queryClient.invalidateQueries({ queryKey: [key] })),
      );
      setOpen(false);
      toast.success(`${countLabel(count, "programme session")} skipped`, {
        description: "Your chosen session is next on Today.",
      });
    },
  });
  const currentIndex = assignment.currentWorkoutIndex;
  const names = new Map(
    assignment.personalProgramme?.sessions.map((session) => [session.workoutId, session.name]),
  );
  const sessions = buildProgrammeWeekOverview(
    template.workouts,
    currentIndex,
    template.sessionsPerWeek,
  ).flatMap((week) =>
    week.workouts.map((workout) => ({
      id: workout.id,
      index: workout.sequenceIndex,
      label: programmeSessionLabel(names.get(workout.id) ?? workout.name, week.week),
    })),
  );
  const later = sessions.filter((session) => session.index > currentIndex);
  const target = later.find((session) => session.id === targetId);
  const toSkip = target
    ? sessions.filter((session) => session.index >= currentIndex && session.index < target.index)
    : [];
  const changed = currentIndex !== openedAtIndex;

  if (assignment.status !== "active" || (!later.length && !open)) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (skip.isPending) return;
        if (nextOpen) {
          skip.reset();
          setOpenedAtIndex(currentIndex);
          setTargetId(later[0]?.id ?? "");
        }
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" disabled={disabled}>
          <SkipForward className="mr-1.5 h-4 w-4" /> Skip ahead
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] overflow-y-auto rounded-xl p-4 sm:p-6">
        <DialogHeader className="pr-6">
          <DialogTitle>Choose your next programme session</DialogTitle>
          <DialogDescription>
            Sessions listed below will be marked as skipped when you confirm.
          </DialogDescription>
        </DialogHeader>
        {changed && !skip.isPending ? (
          <p role="alert" className="text-sm text-destructive">
            Your programme position changed. Reopen Skip ahead to review the latest sessions.
          </p>
        ) : (
          <>
            <label className="grid min-w-0 gap-1.5 text-sm font-medium">
              Next programme session
              <select
                className="h-11 w-full min-w-0 truncate rounded-md border border-input bg-background px-2 text-sm"
                value={targetId}
                onChange={(event) => {
                  skip.reset();
                  setTargetId(event.target.value);
                }}
                disabled={skip.isPending}
              >
                {later.map((session) => (
                  <option key={session.id} value={session.id}>
                    {session.label}
                  </option>
                ))}
              </select>
            </label>
            {toSkip.length ? (
              <div
                className="rounded-lg border border-border bg-muted/30 p-3 text-sm"
                aria-live="polite"
              >
                <p className="font-medium">{countLabel(toSkip.length, "session")} to skip</p>
                <ul className="mt-1 max-h-36 list-disc space-y-1 overflow-y-auto pl-5 text-muted-foreground">
                  {toSkip.map((session) => (
                    <li key={session.id}>{session.label}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        )}
        {skip.error ? (
          <p role="alert" className="text-sm text-destructive">
            {skip.error.message}
          </p>
        ) : null}
        <DialogFooter className="gap-2 sm:space-x-0">
          <Button variant="outline" onClick={() => setOpen(false)} disabled={skip.isPending}>
            {changed ? "Close" : "Keep current session"}
          </Button>
          <Button
            disabled={!target || changed || skip.isPending}
            onClick={() => target && skip.mutate(target.id)}
          >
            {skip.isPending ? "Skipping…" : "Skip and continue"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
