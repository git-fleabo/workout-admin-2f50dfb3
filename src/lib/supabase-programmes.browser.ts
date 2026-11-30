import { programmeSessionScheduledDate, type ProgrammeDateOverride } from "./programme-reschedule";
import { listProgrammeDateOverridesClient } from "./supabase-programme-reschedule.browser";
import { reviewedPersonalLoad } from "./personal-strength-review";
import { baseStrengthStartIssues } from "./base-strength-personal";
import {
  supabasePublicDelete,
  supabasePublicInsert,
  supabasePublicRpc,
  supabasePublicSelect,
  supabasePublicUpdate,
} from "./supabase-public";
import { getProgrammeMethodSetup, JACKED_DUMBBELL_METHOD } from "./programme-methods";
import {
  buildProgrammeMovementPrescription,
  programmeIntensityPrescription,
} from "./programme-prescription";
import { getCurrentPerson } from "./supabase-people.browser";
import { listLibraryClient } from "./supabase-library.browser";
import { getTrackingModeValue } from "./movement-metrics";
import { todayISO } from "./date";
import { easierProgrammeMovements } from "./programme-return";
import {
  adjustmentForDecision,
  decideAdaptiveProgression,
  nextCycleTrainingMax,
  programmeWorkoutWindowDate,
  type AdaptiveDecision,
  type TechniqueRating,
} from "./adaptive-strength";
import type { PlannerLocation, WorkoutPlanDraft, WorkoutPlanMovement } from "./workout-plan";
import { listPersonalProgrammesClient } from "./supabase-personal-programmes.browser";
import type { PersonalProgramme, PersonalProgrammeSession } from "./personal-programme";
import {
  getActiveProgrammeStrengthVolumeReviewClient,
  type ActiveProgrammeStrengthVolumeReview,
} from "./supabase-programme-strength-review.browser";
import { strengthSetAdjustmentForWorkout } from "./strength-programme-review";

export type ProgrammeTemplateEntry = {
  id: string;
  exerciseId: string | null;
  name: string;
  slotKey: string | null;
  orderIndex: number;
  sets: string | null;
  reps: string | null;
  minSets: number | null;
  maxSets: number | null;
  minReps: number | null;
  maxReps: number | null;
  intensityPercent: number | null;
  intensityMinPercent: number | null;
  intensityMaxPercent: number | null;
  percentBase: string | null;
  roundingIncrement: number | null;
  isOptional: boolean;
  weight: string | null;
  duration: string | null;
  rpe: string | null;
  rpeCap: number | null;
  selectionRole: ProgrammeSelectionRole | null;
  rest: string | null;
  notes: string | null;
};

export type ProgrammeTemplateWorkout = {
  id: string;
  name: string;
  sequenceIndex: number;
  weekNumber: number | null;
  dayNumber: number | null;
  sessionNumber: number | null;
  description: string | null;
  entries: ProgrammeTemplateEntry[];
};

export type ProgrammeTemplate = {
  id: string;
  name: string;
  description: string | null;
  methodType: string | null;
  durationWeeks: number | null;
  sessionsPerWeek: number | null;
  defaultSetChoice: string | null;
  percentBase: string | null;
  roundingIncrement: number | null;
  workouts: ProgrammeTemplateWorkout[];
};

export type ProgrammeAssignmentStatus = "active" | "paused" | "complete" | "archived";

export type ProgrammeAssignmentExercise = {
  id: string;
  slotKey: string;
  exerciseId: string | null;
  exerciseName: string;
  focusArea: string | null;
  trainingMax: number | null;
  enabled: boolean;
  loadAdjustmentPercent: number;
  manualAdjustmentPercent: number;
  manualAdjustedAt: string | null;
  lastDecision: AdaptiveDecision | null;
};

export type ProgrammeSelectionRole = "power" | "accessory" | "pull";

export type ProgrammeExercisePoolItem = {
  id: string;
  role: ProgrammeSelectionRole;
  exerciseId: string;
  exerciseName: string;
  enabled: boolean;
};

export type ProgrammeAssignment = {
  scheduleOverrides?: Record<string, ProgrammeDateOverride>;
  reviewLockedWorkoutIds?: string[];
  personalProgramme?: PersonalProgramme;
  id: string;
  programId: string;
  personId: string;
  status: ProgrammeAssignmentStatus;
  currentWorkoutIndex: number;
  startedOn: string | null;
  completedOn: string | null;
  notes: string | null;
  createdAt: string;
  cycleNumber: number;
  previousAssignmentId: string | null;
  exercises: ProgrammeAssignmentExercise[];
  pools: ProgrammeExercisePoolItem[];
};

export type ProgrammeAssignmentInput = {
  programId: string;
  personId: string;
  status: "active" | "paused";
  startedOn: string;
  notes: string;
  exercises: Array<{
    slotKey: string;
    exerciseId: string;
    exerciseName: string;
    trainingMax: number | null;
    focusArea?: string;
    enabled?: boolean;
  }>;
  pools?: Array<{
    role: ProgrammeSelectionRole;
    exerciseId: string;
    exerciseName: string;
  }>;
};

export type ProgrammeSelectionOffer = {
  role: ProgrammeSelectionRole;
  label: string;
  required: boolean;
  options: ProgrammeExercisePoolItem[];
};

export type ProgrammeWorkoutOffer = {
  personalSession?: PersonalProgrammeSession;
  assignmentId: string;
  programWorkoutId: string;
  programmeName: string;
  workoutName: string;
  workoutNumber: number;
  totalWorkouts: number;
  scheduledDate: string | null;
  weekNumber: number | null;
  sessionNumber: number | null;
  methodType: string;
  basis: string;
  movements: WorkoutPlanMovement[];
  exerciseIds: string[];
  selections: ProgrammeSelectionOffer[];
};

export type ProgrammeScheduleSession = {
  isPersonal?: boolean;
  assignmentId: string;
  programWorkoutId: string;
  programmeName: string;
  workoutName: string;
  date: string;
  scheduledDate: string;
  isCatchUp: boolean;
  weekNumber: number | null;
  sessionNumber: number | null;
  workoutNumber: number;
  movementNames: string[];
  movements: WorkoutPlanMovement[];
  selectionNotes: string[];
  status: "completed" | "current" | "upcoming";
};

type ProgrammeRecord = {
  id: string;
  name: string;
  description: string | null;
  method_type: string | null;
  duration_weeks: number | null;
  sessions_per_week: number | null;
  default_set_choice: string | null;
  percent_base: string | null;
  rounding_increment: number | string | null;
};

type ProgrammeWorkoutRecord = {
  id: string;
  program_id: string;
  name: string;
  sequence_index: number;
  week_number: number | null;
  day_number: number | null;
  session_number: number | null;
  description: string | null;
};

type ProgrammeEntryRecord = {
  id: string;
  program_workout_id: string;
  exercise_id: string | null;
  name: string;
  slot_key: string | null;
  order_index: number;
  sets: string | null;
  reps: string | null;
  min_sets: number | null;
  max_sets: number | null;
  min_reps: number | null;
  max_reps: number | null;
  intensity_percent: number | string | null;
  intensity_min_percent: number | string | null;
  intensity_max_percent: number | string | null;
  percent_base: string | null;
  rounding_increment: number | string | null;
  is_optional: boolean | null;
  weight: string | null;
  duration: string | null;
  rpe: string | null;
  rpe_cap: number | string | null;
  selection_role: ProgrammeSelectionRole | null;
  rest: string | null;
  notes: string | null;
};

type ProgrammeAssignmentExerciseRecord = {
  id: string;
  slot_key: string;
  exercise_id: string | null;
  exercise_name: string;
  exercises: { focus_area: string | null } | null;
  training_max: number | string | null;
  is_enabled: boolean;
  load_adjustment_percent: number | string;
  manual_adjustment_percent: number | string;
  manual_adjusted_at: string | null;
  last_decision: AdaptiveDecision | null;
};

type ProgrammeExercisePoolRecord = {
  id: string;
  program_assignment_id: string;
  role: ProgrammeSelectionRole;
  exercise_id: string;
  exercise_name: string;
  is_enabled: boolean;
};

type ProgrammeAssignmentRecord = {
  id: string;
  program_id: string;
  person_id: string;
  assigned_by_person_id: string | null;
  status: ProgrammeAssignmentStatus;
  current_workout_index: number;
  started_on: string | null;
  completed_on: string | null;
  notes: string | null;
  created_at: string;
  cycle_number: number;
  previous_assignment_id: string | null;
  program_assignment_exercises?: ProgrammeAssignmentExerciseRecord[] | null;
  program_assignment_exercise_pools?: ProgrammeExercisePoolRecord[] | null;
};

type LinkedSuggestedWorkoutRecord = {
  id: string;
  program_assignment_id: string | null;
  program_workout_id: string | null;
};

function numberOrNull(value: number | string | null) {
  if (value == null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export async function listProgrammeTemplatesClient(): Promise<ProgrammeTemplate[]> {
  const [programmes, entries] = await Promise.all([
    supabasePublicSelect<ProgrammeRecord>("programs", {
      select:
        "id,name,description,method_type,duration_weeks,sessions_per_week,default_set_choice,percent_base,rounding_increment",
      is_template: "eq.true",
      order: "name.asc",
    }),
    supabasePublicSelect<ProgrammeEntryRecord>("program_workout_entries", {
      select:
        "id,program_workout_id,exercise_id,name,slot_key,order_index,sets,reps,min_sets,max_sets,min_reps,max_reps,intensity_percent,intensity_min_percent,intensity_max_percent,percent_base,rounding_increment,is_optional,weight,duration,rpe,rpe_cap,selection_role,rest,notes",
      order: "order_index.asc",
    }),
  ]);

  // Scope sequences to one programme so adding source structures cannot push
  // another programme's workouts beyond the API's default row limit.
  const workouts = (
    await Promise.all(
      programmes.map((programme) =>
        supabasePublicSelect<ProgrammeWorkoutRecord>("program_workouts", {
          select:
            "id,program_id,name,sequence_index,week_number,day_number,session_number,description",
          program_id: `eq.${programme.id}`,
          order: "sequence_index.asc,id.asc",
        }),
      ),
    )
  ).flat();

  const entriesByWorkout = new Map<string, ProgrammeTemplateEntry[]>();
  for (const entry of entries) {
    const list = entriesByWorkout.get(entry.program_workout_id) ?? [];
    list.push({
      id: entry.id,
      exerciseId: entry.exercise_id,
      name: entry.name,
      slotKey: entry.slot_key,
      orderIndex: entry.order_index,
      sets: entry.sets,
      reps: entry.reps,
      minSets: entry.min_sets,
      maxSets: entry.max_sets,
      minReps: entry.min_reps,
      maxReps: entry.max_reps,
      intensityPercent: numberOrNull(entry.intensity_percent),
      intensityMinPercent: numberOrNull(entry.intensity_min_percent),
      intensityMaxPercent: numberOrNull(entry.intensity_max_percent),
      percentBase: entry.percent_base,
      roundingIncrement: numberOrNull(entry.rounding_increment),
      isOptional: entry.is_optional ?? false,
      weight: entry.weight,
      duration: entry.duration,
      rpe: entry.rpe,
      rpeCap: numberOrNull(entry.rpe_cap),
      selectionRole: entry.selection_role,
      rest: entry.rest,
      notes: entry.notes,
    });
    entriesByWorkout.set(entry.program_workout_id, list);
  }

  const workoutsByProgramme = new Map<string, ProgrammeTemplateWorkout[]>();
  for (const workout of workouts) {
    const list = workoutsByProgramme.get(workout.program_id) ?? [];
    list.push({
      id: workout.id,
      name: workout.name,
      sequenceIndex: workout.sequence_index,
      weekNumber: workout.week_number,
      dayNumber: workout.day_number,
      sessionNumber: workout.session_number,
      description: workout.description,
      entries: (entriesByWorkout.get(workout.id) ?? []).sort(
        (left, right) => left.orderIndex - right.orderIndex,
      ),
    });
    workoutsByProgramme.set(workout.program_id, list);
  }

  return programmes.map((programme) => ({
    id: programme.id,
    name: programme.name,
    description: programme.description,
    methodType: programme.method_type,
    durationWeeks: programme.duration_weeks,
    sessionsPerWeek: programme.sessions_per_week,
    defaultSetChoice: programme.default_set_choice,
    percentBase: programme.percent_base,
    roundingIncrement: numberOrNull(programme.rounding_increment),
    // Progress is an offset into the ordered workouts. Source templates may
    // number their sequence from one (or leave gaps), so expose positions.
    workouts: (workoutsByProgramme.get(programme.id) ?? [])
      .sort(
        (left, right) =>
          left.sequenceIndex - right.sequenceIndex || left.id.localeCompare(right.id),
      )
      .map((workout, sequenceIndex) => ({ ...workout, sequenceIndex })),
  }));
}

function mapAssignment(row: ProgrammeAssignmentRecord): ProgrammeAssignment {
  return {
    id: row.id,
    programId: row.program_id,
    personId: row.person_id,
    status: row.status,
    currentWorkoutIndex: row.current_workout_index,
    startedOn: row.started_on,
    completedOn: row.completed_on,
    notes: row.notes,
    createdAt: row.created_at,
    cycleNumber: row.cycle_number,
    previousAssignmentId: row.previous_assignment_id,
    exercises: (row.program_assignment_exercises ?? [])
      .map((exercise) => ({
        id: exercise.id,
        slotKey: exercise.slot_key,
        exerciseId: exercise.exercise_id,
        exerciseName: exercise.exercise_name,
        focusArea: exercise.exercises?.focus_area ?? null,
        trainingMax: numberOrNull(exercise.training_max),
        enabled: exercise.is_enabled,
        loadAdjustmentPercent: numberOrNull(exercise.load_adjustment_percent) ?? 0,
        manualAdjustmentPercent: numberOrNull(exercise.manual_adjustment_percent) ?? 0,
        manualAdjustedAt: exercise.manual_adjusted_at,
        lastDecision: exercise.last_decision,
      }))
      .sort((left, right) => left.slotKey.localeCompare(right.slotKey)),
    pools: (row.program_assignment_exercise_pools ?? [])
      .map((pool) => ({
        id: pool.id,
        role: pool.role,
        exerciseId: pool.exercise_id,
        exerciseName: pool.exercise_name,
        enabled: pool.is_enabled,
      }))
      .sort((left, right) => left.exerciseName.localeCompare(right.exerciseName)),
  };
}

export async function listProgrammeAssignmentsClient(
  includeArchived = false,
): Promise<ProgrammeAssignment[]> {
  const rows = await supabasePublicSelect<ProgrammeAssignmentRecord>("program_assignments", {
    select:
      "id,program_id,person_id,assigned_by_person_id,status,current_workout_index,started_on,completed_on,notes,created_at,cycle_number,previous_assignment_id,program_assignment_exercises(id,slot_key,exercise_id,exercise_name,training_max,is_enabled,load_adjustment_percent,manual_adjustment_percent,manual_adjusted_at,last_decision,exercises(focus_area)),program_assignment_exercise_pools(id,role,exercise_id,exercise_name,is_enabled)",
    status: includeArchived ? undefined : "in.(active,paused,complete)",
    order: "created_at.desc",
  });
  const [personal, dates] = await Promise.all([
    listPersonalProgrammesClient(),
    listProgrammeDateOverridesClient(rows.map((row) => row.id)),
  ]);
  return rows.map((row) => ({
    ...mapAssignment(row),
    personalProgramme: personal.get(row.id),
    scheduleOverrides: dates.get(row.id),
  }));
}

export async function getMyProgrammeOverviewClient(selectedAssignmentId?: string) {
  const person = await getCurrentPerson();
  if (!person) throw new Error("Connect your training profile first.");
  const [assignments, templates] = await Promise.all([
    listProgrammeAssignmentsClient(true),
    listProgrammeTemplatesClient(),
  ]);
  const active = assignments.find(
    (assignment) => assignment.personId === person.id && assignment.status === "active",
  );
  const current =
    assignments.find(
      (assignment) =>
        assignment.id === selectedAssignmentId &&
        assignment.personId === person.id &&
        assignment.status === "paused" &&
        assignment.personalProgramme,
    ) ??
    active ??
    assignments.find(
      (assignment) =>
        assignment.personId === person.id &&
        assignment.status === "paused" &&
        assignment.personalProgramme,
    );
  const skippedPlans = current
    ? await supabasePublicSelect<{ program_workout_id: string | null }>("suggested_workouts", {
        select: "program_workout_id",
        person_id: `eq.${person.id}`,
        program_assignment_id: `eq.${current.id}`,
        status: "eq.skipped",
      })
    : [];
  const lockedPlans = current
    ? await supabasePublicSelect<{ program_workout_id: string | null }>("suggested_workouts", {
        select: "program_workout_id",
        program_assignment_id: `eq.${current.id}`,
        status: "in.(accepted,completed,skipped)",
      })
    : [];
  return {
    lockedWorkoutIds: lockedPlans.flatMap((plan) =>
      plan.program_workout_id ? [plan.program_workout_id] : [],
    ),
    assignments: assignments.filter((assignment) => assignment.personId === person.id),
    templates,
    skippedWorkoutIds: skippedPlans.flatMap((plan) =>
      plan.program_workout_id ? [plan.program_workout_id] : [],
    ),
  };
}

export async function chooseNextProgrammeSessionClient(
  assignmentId: string,
  targetWorkoutId: string,
) {
  return supabasePublicRpc<number>("choose_next_programme_session", {
    p_assignment_id: assignmentId,
    p_target_workout_id: targetWorkoutId,
  });
}

export function buildTemplateProgrammeTargets(
  workout: ProgrammeTemplateWorkout,
  template: ProgrammeTemplate,
  assignment: ProgrammeAssignment,
  activeVolumeReview: ActiveProgrammeStrengthVolumeReview | null,
) {
  const mappingBySlot = new Map(
    assignment.exercises.map((exercise) => [exercise.slotKey, exercise]),
  );
  const movements: WorkoutPlanMovement[] = [];
  const intensityLabels: (string | null)[] = [];
  const selectionNotes: string[] = [];
  const unresolved: ProgrammeTemplateEntry[] = [];

  for (const entry of workout.entries) {
    if (entry.selectionRole) {
      const options = assignment.pools
        .filter((pool) => pool.enabled && pool.role === entry.selectionRole)
        .map((pool) => pool.exerciseName);
      selectionNotes.push(
        `${entry.name}${entry.isOptional ? " (optional)" : ""}: ${
          options.length ? `choose from ${options.join(", ")}` : "no enabled options"
        }`,
      );
      continue;
    }
    const mapping = entry.slotKey ? mappingBySlot.get(entry.slotKey) : null;
    let exercise: Parameters<typeof buildProgrammeMovementPrescription>[0]["exercise"] | null =
      mapping?.enabled ? mapping : null;
    if (!entry.slotKey && template.methodType === JACKED_DUMBBELL_METHOD && !entry.isOptional) {
      exercise = {
        exerciseName: entry.name,
        focusArea: null,
        trainingMax: null,
        loadAdjustmentPercent: 0,
        manualAdjustmentPercent: 0,
        lastDecision: null,
      };
    }
    const movement = exercise
      ? buildProgrammeMovementPrescription({
          entry,
          exercise,
          methodType: template.methodType,
          defaultSetChoice: template.defaultSetChoice,
          setAdjustment: mapping
            ? strengthSetAdjustmentForWorkout(activeVolumeReview, mapping.id, workout.sequenceIndex)
            : 0,
        })
      : null;
    if (movement && exercise) {
      movements.push(movement);
      intensityLabels.push(programmeIntensityPrescription(entry, exercise).label);
    } else if (!entry.isOptional || exercise) unresolved.push(entry);
  }

  return { movements, intensityLabels, selectionNotes, unresolved };
}

export async function getUpcomingProgrammeScheduleClient(
  startDate: string,
  endDate: string,
  assignmentStatuses: ProgrammeAssignmentStatus[] = ["active"],
  options: { includeOverdueCurrent?: boolean } = {},
): Promise<ProgrammeScheduleSession[]> {
  const currentPerson = await getCurrentPerson();
  if (!currentPerson) throw new Error("Connect your training profile first.");
  const [templates, assignments] = await Promise.all([
    listProgrammeTemplatesClient(),
    listProgrammeAssignmentsClient(),
  ]);
  const templateById = new Map(templates.map((template) => [template.id, template]));
  const sessions: ProgrammeScheduleSession[] = [];

  for (const assignment of assignments) {
    if (
      assignment.personId !== currentPerson.id ||
      !assignmentStatuses.includes(assignment.status)
    ) {
      continue;
    }
    const template = templateById.get(assignment.programId);
    if (!template) continue;
    const activeVolumeReview =
      template.methodType === "adaptive_strength_12_week"
        ? await getActiveProgrammeStrengthVolumeReviewClient(assignment.id, currentPerson.id)
        : null;
    const mappingBySlot = new Map(
      assignment.exercises.map((exercise) => [exercise.slotKey, exercise]),
    );

    for (const workout of template.workouts) {
      const personalSession = assignment.personalProgramme?.sessions.find(
        (session) => session.workoutId === workout.id,
      );
      if (personalSession) {
        const windowDate = programmeWorkoutWindowDate({
          scheduledDate: programmeSessionScheduledDate(assignment, workout)!,
          startDate,
          endDate,
          isCurrent: workout.sequenceIndex === assignment.currentWorkoutIndex,
          includeOverdueCurrent: options.includeOverdueCurrent,
        });
        if (windowDate)
          sessions.push({
            isPersonal: true,
            assignmentId: assignment.id,
            programWorkoutId: workout.id,
            programmeName: assignment.personalProgramme!.name,
            workoutName: personalSession.name,
            date: windowDate.date,
            scheduledDate: programmeSessionScheduledDate(assignment, workout)!,
            isCatchUp: windowDate.isCatchUp,
            weekNumber: workout.weekNumber,
            sessionNumber: workout.sessionNumber,
            workoutNumber: workout.sequenceIndex + 1,
            movementNames: (personalSession.reviewedPlan ?? personalSession.plan).movements.map(
              (movement) => movement.exercise,
            ),
            movements: (personalSession.reviewedPlan ?? personalSession.plan).movements,
            selectionNotes: [],
            status:
              workout.sequenceIndex < assignment.currentWorkoutIndex
                ? "completed"
                : workout.sequenceIndex === assignment.currentWorkoutIndex
                  ? "current"
                  : "upcoming",
          });
        continue;
      }
      const scheduledDate = programmeSessionScheduledDate(assignment, workout);
      const windowDate = programmeWorkoutWindowDate({
        scheduledDate,
        startDate,
        endDate,
        isCurrent: workout.sequenceIndex === assignment.currentWorkoutIndex,
        includeOverdueCurrent: options.includeOverdueCurrent,
      });
      if (!windowDate || !scheduledDate) continue;
      const movementNames = workout.entries.flatMap((entry) => {
        if (entry.selectionRole) return [];
        const mapping = entry.slotKey ? mappingBySlot.get(entry.slotKey) : null;
        if (!mapping?.enabled) return entry.isOptional ? [] : [entry.name];
        return [mapping.exerciseName];
      });
      const { movements, selectionNotes } = buildTemplateProgrammeTargets(
        workout,
        template,
        assignment,
        activeVolumeReview,
      );
      sessions.push({
        assignmentId: assignment.id,
        programWorkoutId: workout.id,
        programmeName: template.name,
        workoutName: workout.name,
        date: windowDate.date,
        scheduledDate,
        isCatchUp: windowDate.isCatchUp,
        weekNumber: workout.weekNumber,
        sessionNumber: workout.sessionNumber,
        workoutNumber: workout.sequenceIndex + 1,
        movementNames,
        movements,
        selectionNotes,
        status:
          workout.sequenceIndex < assignment.currentWorkoutIndex
            ? "completed"
            : workout.sequenceIndex === assignment.currentWorkoutIndex
              ? "current"
              : "upcoming",
      });
    }
  }

  return sessions.sort(
    (left, right) =>
      left.date.localeCompare(right.date) || left.workoutNumber - right.workoutNumber,
  );
}

export async function createProgrammeAssignmentClient(input: ProgrammeAssignmentInput) {
  const currentPerson = await getCurrentPerson();
  if (!currentPerson) throw new Error("Connect your training profile first.");
  if (!input.exercises.length) {
    const template = (await listProgrammeTemplatesClient()).find(
      (candidate) => candidate.id === input.programId,
    );
    if (template?.methodType !== JACKED_DUMBBELL_METHOD) {
      throw new Error("Map the programme exercises first.");
    }
  }

  const existing = await supabasePublicSelect<Pick<ProgrammeAssignmentRecord, "id">>(
    "program_assignments",
    {
      select: "id",
      program_id: `eq.${input.programId}`,
      person_id: `eq.${input.personId}`,
      status: "in.(active,paused)",
      limit: 1,
    },
  );
  if (existing[0]) throw new Error("This person already has an active or paused assignment.");
  if (input.status === "active") {
    const active = (await listProgrammeAssignmentsClient()).some(
      (assignment) => assignment.personId === input.personId && assignment.status === "active",
    );
    if (active) throw new Error("End your current programme before starting another one.");
  }

  const inserted = await supabasePublicInsert<ProgrammeAssignmentRecord>("program_assignments", {
    program_id: input.programId,
    person_id: input.personId,
    assigned_by_person_id: currentPerson.id,
    status: input.status,
    current_workout_index: 0,
    started_on: input.startedOn || null,
    notes: input.notes.trim() || null,
  });
  const assignment = inserted[0];
  if (!assignment) throw new Error("The programme assignment was not created.");

  try {
    if (input.exercises.length) {
      await supabasePublicInsert<ProgrammeAssignmentExerciseRecord>(
        "program_assignment_exercises",
        input.exercises.map((exercise) => ({
          program_assignment_id: assignment.id,
          slot_key: exercise.slotKey,
          exercise_id: exercise.exerciseId,
          exercise_name: exercise.exerciseName,
          training_max: exercise.trainingMax,
          is_enabled: exercise.enabled ?? true,
        })),
      );
    }
    if (input.pools?.length) {
      await supabasePublicInsert<ProgrammeExercisePoolRecord>(
        "program_assignment_exercise_pools",
        input.pools.map((pool) => ({
          program_assignment_id: assignment.id,
          role: pool.role,
          exercise_id: pool.exerciseId,
          exercise_name: pool.exerciseName,
          is_enabled: true,
        })),
      );
    }
  } catch (error) {
    await supabasePublicDelete<ProgrammeAssignmentRecord>("program_assignments", {
      id: `eq.${assignment.id}`,
      person_id: `eq.${input.personId}`,
    }).catch(() => undefined);
    throw error;
  }

  return assignment.id;
}

export async function setProgrammeAssignmentStatusClient(
  id: string,
  status: "active" | "paused" | "archived",
) {
  const assignments = await listProgrammeAssignmentsClient();
  const source = assignments.find((assignment) => assignment.id === id);
  if (status === "active") {
    if (!source) throw new Error("The programme assignment could not be found.");
    if (
      assignments.some(
        (assignment) =>
          assignment.personId === source.personId &&
          assignment.id !== source.id &&
          assignment.status === "active",
      )
    ) {
      throw new Error("End your current programme before resuming this one.");
    }
  }
  const rows = await supabasePublicUpdate<ProgrammeAssignmentRecord>(
    "program_assignments",
    { id: `eq.${id}` },
    { status },
  );
  if (!rows[0]) throw new Error("The programme assignment was not updated.");
  if (status === "paused" || status === "archived") {
    await supabasePublicUpdate(
      "suggested_workouts",
      {
        program_assignment_id: `eq.${id}`,
        status:
          source?.personalProgramme && status === "paused" ? "eq.pending" : "in.(pending,accepted)",
      },
      { status: "archived" },
    );
  }
  return { ...mapAssignment(rows[0]), personalProgramme: source?.personalProgramme };
}

export async function changeProgrammeRunClient(assignmentId: string, action: "restart" | "end") {
  return supabasePublicRpc<string>("change_programme_run", {
    p_assignment_id: assignmentId,
    p_action: action,
    p_started_on: todayISO(),
  });
}

export async function getCurrentProgrammeWorkoutOffersClient(): Promise<ProgrammeWorkoutOffer[]> {
  const currentPerson = await getCurrentPerson();
  if (!currentPerson) throw new Error("Connect your training profile first.");
  const [templates, assignments, linkedWorkouts] = await Promise.all([
    listProgrammeTemplatesClient(),
    listProgrammeAssignmentsClient(),
    supabasePublicSelect<LinkedSuggestedWorkoutRecord>("suggested_workouts", {
      select: "id,program_assignment_id,program_workout_id",
      person_id: `eq.${currentPerson.id}`,
      program_assignment_id: "not.is.null",
      status: "in.(pending,accepted)",
    }),
  ]);
  const linkedKeys = new Set(
    linkedWorkouts.map((workout) =>
      [workout.program_assignment_id, workout.program_workout_id].join(":"),
    ),
  );
  const templateById = new Map(templates.map((template) => [template.id, template]));
  const offers: ProgrammeWorkoutOffer[] = [];

  for (const assignment of assignments) {
    if (assignment.personId !== currentPerson.id || assignment.status !== "active") continue;
    const template = templateById.get(assignment.programId);
    const workout = template?.workouts[assignment.currentWorkoutIndex];
    if (!template || !workout) continue;
    if (linkedKeys.has(`${assignment.id}:${workout.id}`)) continue;

    const personalSession = assignment.personalProgramme?.sessions.find(
      (session) => session.workoutId === workout.id,
    );
    if (personalSession) {
      offers.push({
        assignmentId: assignment.id,
        programWorkoutId: workout.id,
        programmeName: assignment.personalProgramme!.name,
        workoutName: personalSession.name,
        workoutNumber: assignment.currentWorkoutIndex + 1,
        totalWorkouts: template.workouts.length,
        scheduledDate: programmeSessionScheduledDate(assignment, workout)!,
        weekNumber: workout.weekNumber,
        sessionNumber: workout.sessionNumber,
        methodType: "personal_programme",
        basis: personalSession.reviewedPlan
          ? "Approved personal strength-week targets; your original prescriptions are retained."
          : "Targets from your personal programme. Progression follows each exercise's saved rule.",
        movements: (personalSession.reviewedPlan ?? personalSession.plan).movements,
        exerciseIds: personalSession.plan.movements.map((movement) => movement.exerciseId),
        selections: [],
        personalSession,
      });
      continue;
    }

    const method = getProgrammeMethodSetup(template.methodType);
    if (!method || !template.methodType) continue;
    const activeVolumeReview =
      template.methodType === "adaptive_strength_12_week"
        ? await getActiveProgrammeStrengthVolumeReviewClient(assignment.id, currentPerson.id)
        : null;

    const mappingBySlot = new Map(
      assignment.exercises.map((exercise) => [exercise.slotKey, exercise]),
    );
    const exerciseIds: string[] = [];
    const movements: WorkoutPlanMovement[] = [];
    const selections: ProgrammeSelectionOffer[] = [];
    let invalid = false;

    for (const entry of workout.entries) {
      if (entry.selectionRole) {
        selections.push({
          role: entry.selectionRole,
          label: entry.name,
          required: !entry.isOptional,
          options: assignment.pools.filter(
            (pool) => pool.enabled && pool.role === entry.selectionRole,
          ),
        });
        continue;
      }
      if (!entry.slotKey && template.methodType === JACKED_DUMBBELL_METHOD) {
        if (entry.isOptional) continue;
        if (!entry.exerciseId) {
          invalid = true;
          break;
        }
        const movement = buildProgrammeMovementPrescription({
          entry,
          exercise: {
            exerciseName: entry.name,
            focusArea: null,
            trainingMax: null,
            loadAdjustmentPercent: 0,
            manualAdjustmentPercent: 0,
            lastDecision: null,
          },
          methodType: template.methodType,
          defaultSetChoice: template.defaultSetChoice,
        });
        if (!movement) {
          invalid = true;
          break;
        }
        exerciseIds.push(entry.exerciseId);
        movements.push(movement);
        continue;
      }
      const mapping = entry.slotKey ? mappingBySlot.get(entry.slotKey) : null;
      if (!mapping?.exerciseId || !mapping.enabled) {
        if (entry.isOptional) continue;
        invalid = true;
        break;
      }
      const movement = buildProgrammeMovementPrescription({
        entry,
        exercise: mapping,
        methodType: template.methodType,
        defaultSetChoice: template.defaultSetChoice,
        setAdjustment: strengthSetAdjustmentForWorkout(
          activeVolumeReview,
          mapping.id,
          workout.sequenceIndex,
        ),
      });
      if (!movement) {
        invalid = true;
        break;
      }
      exerciseIds.push(mapping.exerciseId);
      movements.push(movement);
    }
    if (invalid || !movements.length) continue;

    const sequenceLabel = [
      workout.weekNumber ? `Week ${workout.weekNumber}` : null,
      workout.sessionNumber ? `Session ${workout.sessionNumber}` : workout.name,
    ]
      .filter(Boolean)
      .join(" · ");
    offers.push({
      assignmentId: assignment.id,
      programWorkoutId: workout.id,
      programmeName: template.name,
      workoutName: workout.name,
      workoutNumber: assignment.currentWorkoutIndex + 1,
      totalWorkouts: template.workouts.length,
      scheduledDate: programmeSessionScheduledDate(assignment, workout),
      weekNumber: workout.weekNumber,
      sessionNumber: workout.sessionNumber,
      methodType: template.methodType,
      basis:
        template.methodType === JACKED_DUMBBELL_METHOD
          ? `${sequenceLabel}. Choose the dumbbell load from the source programme's ignitor-set path, then add and record work sets until its box score is reached.`
          : `${sequenceLabel}. Loads are calculated from this assignment's training maxes and rounded in 2.5 kg upper-body or 5 kg lower-body steps.`,
      movements,
      exerciseIds,
      selections,
    });
  }

  return offers;
}

export async function startProgrammeWorkoutClient(
  assignmentId: string,
  trainingLocationId: string,
  selectedExerciseIds: Partial<Record<ProgrammeSelectionRole, string>> = {},
  easier = false,
): Promise<WorkoutPlanDraft> {
  const currentPerson = await getCurrentPerson();
  if (!currentPerson) throw new Error("Connect your training profile first.");
  const offer = (await getCurrentProgrammeWorkoutOffersClient()).find(
    (candidate) => candidate.assignmentId === assignmentId,
  );
  if (!offer) {
    throw new Error("This programme session is no longer available. Refresh Today to continue.");
  }
  if (offer.personalSession) {
    const issues = baseStrengthStartIssues(offer.personalSession.plan);
    if (issues.length)
      throw new Error(
        `${issues.join(" ")} Review this session in My Programme on Plan before starting.`,
      );
  }
  const library = await listLibraryClient(currentPerson.id);
  const libraryById = new Map(library.items.map((item) => [item.id, item]));
  const location = library.locations.find((candidate) => candidate.id === trainingLocationId);
  if (!location || (location.kind !== "home" && location.kind !== "gym")) {
    throw new Error("Choose an active Home or Gym training location first.");
  }
  const locationKind: PlannerLocation = location.kind;
  if (offer.methodType !== JACKED_DUMBBELL_METHOD) {
    for (const exerciseId of offer.exerciseIds) {
      const mappedExercise = libraryById.get(exerciseId);
      if (
        !mappedExercise?.active ||
        !mappedExercise.enabled ||
        !mappedExercise.availableLocationIds.includes(location.id)
      ) {
        throw new Error(
          `${mappedExercise?.name ?? "A mapped movement"} is not available at ${location.name}.`,
        );
      }
    }
  }
  if (offer.personalSession) {
    const suggestedWorkoutId = await supabasePublicRpc<string>("start_personal_programme_session", {
      p_assignment_id: assignmentId,
      p_workout_id: offer.programWorkoutId,
      p_revision: offer.personalSession.revision,
      p_location_id: location.id,
      p_easier: easier,
      ...(offer.personalSession.strengthReviewId
        ? { p_strength_review_id: offer.personalSession.strengthReviewId }
        : {}),
    });
    const movements = easier
      ? offer.movements.map((movement) => ({
          ...movement,
          setRows: movement.setRows
            .slice(0, Math.max(1, movement.setRows.length - 1))
            .map((set) => ({
              ...set,
              weight: reviewedPersonalLoad(set.weight, -10),
            })),
        }))
      : offer.movements;
    return {
      version: 1,
      personalProgramme: true,
      suggestedWorkoutId,
      title: `${offer.programmeName} · ${offer.workoutName}`,
      locationKind,
      trainingLocationId: location.id,
      basis: easier
        ? "Personal programme · easier return: one fewer set where possible and about 10% lighter."
        : offer.basis,
      movements,
      methodBlocks: [],
    };
  }
  const selectedMovements: Array<{
    role: ProgrammeSelectionRole;
    exerciseId: string;
    movement: WorkoutPlanMovement;
  }> = [];
  for (const selection of offer.selections) {
    const selectedId = selectedExerciseIds[selection.role];
    if (!selectedId) {
      if (selection.required) throw new Error(`Choose ${selection.label.toLowerCase()} first.`);
      continue;
    }
    if (!selection.options.some((option) => option.exerciseId === selectedId)) {
      throw new Error(`${selection.label} is not in this assignment's Library pool.`);
    }
    const libraryItem = libraryById.get(selectedId);
    if (!libraryItem?.active || !libraryItem.enabled) {
      throw new Error(`${selection.label} is no longer enabled in Library.`);
    }
    if (!libraryItem.availableLocationIds.includes(location.id)) {
      throw new Error(`${libraryItem.name} is not available at ${location.name}.`);
    }
    const firstNumber = (value: string, fallback: number) => {
      const parsed = Number(value.match(/\d+(?:\.\d+)?/)?.[0]);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
    };
    const sets = Math.min(5, firstNumber(libraryItem.suggestedSets, 3));
    const reps = firstNumber(
      libraryItem.suggestedReps,
      selection.role === "power" ? 3 : selection.role === "pull" ? 6 : 8,
    );
    selectedMovements.push({
      role: selection.role,
      exerciseId: selectedId,
      movement: {
        exercise: libraryItem.name,
        workoutType: libraryItem.workoutType || (selection.role === "power" ? "Power" : "Strength"),
        trackingMode: getTrackingModeValue({
          workoutType:
            libraryItem.workoutType || (selection.role === "power" ? "Power" : "Strength"),
          movement: libraryItem.name,
          defaultMetric: libraryItem.metric,
        }),
        targets: {
          durationMinutes: "",
          distance: "",
          distanceUnit: "",
          rounds: "",
          height: "",
          detail: "",
        },
        sourceDate: "",
        reason: `${selection.label}. Chosen from this assignment's existing Library pool; optional and autoregulated.`,
        setRows: Array.from({ length: sets }, () => ({
          reps: String(reps),
          weight: "",
          durationSeconds: "",
          rpe: "",
          completed: true,
        })),
      },
    });
  }
  const power = selectedMovements.filter((item) => item.role === "power");
  const afterMain = selectedMovements.filter((item) => item.role !== "power");
  const standardMovements = [
    ...power.map((item) => item.movement),
    ...offer.movements,
    ...afterMain.map((item) => item.movement),
  ];
  const selectedPlanMovements = easier
    ? easierProgrammeMovements(standardMovements)
    : standardMovements;
  const selectedPlanExerciseIds = [
    ...power.map((item) => item.exerciseId),
    ...offer.exerciseIds,
    ...afterMain.map((item) => item.exerciseId),
  ];
  const title = `${offer.programmeName} · ${offer.workoutName}`;
  const basis = easier
    ? `${offer.basis} Easier return option: one fewer set where possible and about 10% lighter loads. Edit freely before saving; your programme settings stay the same.`
    : offer.basis;
  const inserted = await supabasePublicInsert<{ id: string }>("suggested_workouts", {
    person_id: currentPerson.id,
    program_assignment_id: offer.assignmentId,
    program_workout_id: offer.programWorkoutId,
    training_location_id: location.id,
    suggested_for: new Date().toISOString().slice(0, 10),
    status: "accepted",
    title,
    basis,
  });
  const workout = inserted[0];
  if (!workout) throw new Error("The programme session was not started.");

  try {
    for (const [movementIndex, movement] of selectedPlanMovements.entries()) {
      const entries = await supabasePublicInsert<{ id: string }>("suggested_workout_entries", {
        suggested_workout_id: workout.id,
        exercise_id: selectedPlanExerciseIds[movementIndex],
        name: movement.exercise,
        workout_type: movement.workoutType,
        order_index: movementIndex,
        reason: movement.reason,
        tracking_mode: movement.trackingMode,
        target_metrics: {},
      });
      const entry = entries[0];
      if (!entry) throw new Error(`${movement.exercise} was not added to the programme session.`);
      await supabasePublicInsert(
        "suggested_workout_sets",
        movement.setRows.map((set, setIndex) => ({
          suggested_workout_entry_id: entry.id,
          set_number: setIndex + 1,
          reps: set.reps.trim() ? Number(set.reps) : null,
          weight: set.weight.trim() ? Number(set.weight) : null,
          duration_seconds: null,
          rpe: null,
          completed: true,
        })),
      );
    }
  } catch (error) {
    await supabasePublicDelete("suggested_workouts", { id: `eq.${workout.id}` }).catch(
      () => undefined,
    );
    throw error;
  }

  return {
    version: 1,
    suggestedWorkoutId: workout.id,
    title,
    locationKind,
    trainingLocationId: location.id,
    basis,
    movements: selectedPlanMovements,
    methodBlocks: [],
  };
}

type ProgrammeCompletionLink = {
  program_assignment_id: string | null;
  program_workout_id: string | null;
};

type ProgrammeCompletedEntry = {
  exercise_id: string | null;
  completed: boolean;
  entry_sets: Array<{ rpe: number | string | null }> | null;
  entry_metrics: Array<{
    metric_key: string;
    metric_value: number | string | null;
    metric_text: string | null;
  }> | null;
};

export async function applyProgrammeReviewClient(suggestedWorkoutId: string, sessionId: string) {
  const links = await supabasePublicSelect<ProgrammeCompletionLink>("suggested_workouts", {
    select: "program_assignment_id,program_workout_id",
    id: `eq.${suggestedWorkoutId}`,
    completed_session_id: `eq.${sessionId}`,
    limit: 1,
  });
  const link = links[0];
  if (!link?.program_assignment_id || !link.program_workout_id) return { reviewed: 0 };

  const [assignments, entries, prescriptions] = await Promise.all([
    listProgrammeAssignmentsClient(),
    supabasePublicSelect<ProgrammeCompletedEntry>("session_entries", {
      select:
        "exercise_id,completed,entry_sets(rpe),entry_metrics(metric_key,metric_value,metric_text)",
      session_id: `eq.${sessionId}`,
    }),
    supabasePublicSelect<ProgrammeEntryRecord>("program_workout_entries", {
      select:
        "id,program_workout_id,exercise_id,name,slot_key,order_index,sets,reps,min_sets,max_sets,min_reps,max_reps,intensity_percent,intensity_min_percent,intensity_max_percent,percent_base,rounding_increment,is_optional,weight,duration,rpe,rpe_cap,selection_role,rest,notes",
      program_workout_id: `eq.${link.program_workout_id}`,
    }),
  ]);
  const assignment = assignments.find((item) => item.id === link.program_assignment_id);
  if (!assignment || assignment.personalProgramme) return { reviewed: 0 };
  const prescriptionBySlot = new Map(
    prescriptions.filter((item) => item.slot_key).map((item) => [item.slot_key!, item]),
  );
  let reviewed = 0;

  for (const mapping of assignment.exercises) {
    if (!mapping.enabled || !mapping.exerciseId) continue;
    const prescription = prescriptionBySlot.get(mapping.slotKey);
    const completedEntry = entries.find((entry) => entry.exercise_id === mapping.exerciseId);
    if (!prescription || !completedEntry) continue;
    const setRpes = (completedEntry.entry_sets ?? [])
      .map((set) => numberOrNull(set.rpe))
      .filter((value): value is number => value != null);
    const metrics = completedEntry.entry_metrics ?? [];
    const pain = numberOrNull(
      metrics.find((metric) => metric.metric_key === "pain")?.metric_value ?? null,
    );
    const techniqueText = metrics.find((metric) => metric.metric_key === "technique")?.metric_text;
    const technique =
      techniqueText === "good" || techniqueText === "acceptable" || techniqueText === "poor"
        ? (techniqueText as TechniqueRating)
        : null;
    const decision = decideAdaptiveProgression({
      completed: completedEntry.completed,
      rpe: setRpes.length ? Math.max(...setRpes) : null,
      rpeCap: numberOrNull(prescription.rpe_cap),
      technique,
      pain,
    });
    const adjustment = adjustmentForDecision(decision);
    const reviewPayload = {
      program_assignment_id: assignment.id,
      program_workout_id: link.program_workout_id,
      program_assignment_exercise_id: mapping.id,
      session_id: sessionId,
      rpe: setRpes.length ? Math.max(...setRpes) : null,
      technique,
      pain,
      decision,
      applied_adjustment_percent: adjustment,
    };
    const existing = await supabasePublicSelect<{ id: string }>("program_workout_reviews", {
      select: "id",
      program_assignment_id: `eq.${assignment.id}`,
      program_workout_id: `eq.${link.program_workout_id}`,
      program_assignment_exercise_id: `eq.${mapping.id}`,
      limit: 1,
    });
    if (existing[0]) {
      await supabasePublicUpdate(
        "program_workout_reviews",
        { id: `eq.${existing[0].id}` },
        reviewPayload,
      );
    } else {
      await supabasePublicInsert("program_workout_reviews", reviewPayload);
    }
    await supabasePublicUpdate(
      "program_assignment_exercises",
      { id: `eq.${mapping.id}` },
      { load_adjustment_percent: adjustment, last_decision: decision },
    );
    reviewed += 1;
  }
  return { reviewed };
}

export async function setProgrammeExerciseEnabledClient(id: string, enabled: boolean) {
  const rows = await supabasePublicUpdate<ProgrammeAssignmentExerciseRecord>(
    "program_assignment_exercises",
    { id: `eq.${id}` },
    { is_enabled: enabled },
  );
  if (!rows[0]) throw new Error("The programme stream was not updated.");
  return rows[0];
}

export async function getActiveProgrammeRefreshClient(): Promise<ProgrammeAssignment | null> {
  const currentPerson = await getCurrentPerson();
  if (!currentPerson) throw new Error("Connect your training profile first.");
  const assignment = (await listProgrammeAssignmentsClient()).find(
    (candidate) => candidate.personId === currentPerson.id && candidate.status === "active",
  );
  if (!assignment) return null;
  if (!assignment.personalProgramme) return assignment;
  const locked = await supabasePublicSelect<{ program_workout_id: string | null }>(
    "suggested_workouts",
    {
      select: "program_workout_id",
      program_assignment_id: `eq.${assignment.id}`,
      person_id: `eq.${currentPerson.id}`,
      status: "in.(accepted,completed,skipped)",
    },
  );
  return {
    ...assignment,
    reviewLockedWorkoutIds: locked.flatMap((plan) =>
      plan.program_workout_id ? [plan.program_workout_id] : [],
    ),
  };
}

export async function getActiveProgrammeRefreshContextClient(): Promise<{
  assignment: ProgrammeAssignment;
  template: ProgrammeTemplate;
} | null> {
  const [assignment, templates] = await Promise.all([
    getActiveProgrammeRefreshClient(),
    listProgrammeTemplatesClient(),
  ]);
  if (!assignment) return null;
  const template = templates.find((candidate) => candidate.id === assignment.programId);
  return template ? { assignment, template } : null;
}

export async function updateProgrammeManualAdjustmentsClient(
  assignmentId: string,
  adjustments: Array<{ exerciseId: string; manualAdjustmentPercent: number }>,
) {
  if (!adjustments.length) throw new Error("Choose at least one programme adjustment.");
  const supported = new Set([-5, -2.5, 0, 2.5, 5]);
  if (adjustments.some((adjustment) => !supported.has(adjustment.manualAdjustmentPercent))) {
    throw new Error("Programme adjustments must use a supported 2.5-point step.");
  }
  return supabasePublicRpc<number>("apply_programme_manual_adjustments", {
    p_assignment_id: assignmentId,
    p_adjustments: adjustments.map((adjustment) => ({
      exercise_id: adjustment.exerciseId,
      manual_adjustment_percent: adjustment.manualAdjustmentPercent,
    })),
  });
}

export async function updateProgrammeExerciseSettingsClient(
  assignmentId: string,
  updates: Array<{
    exerciseId: string;
    trainingMax: number;
    manualAdjustmentPercent: number;
  }>,
) {
  if (!updates.length) throw new Error("Change at least one training max or load adjustment.");
  const supportedAdjustments = new Set([-5, -2.5, 0, 2.5, 5]);
  if (
    updates.some(
      (update) =>
        !Number.isFinite(update.trainingMax) ||
        update.trainingMax < 0.5 ||
        update.trainingMax > 1000,
    )
  ) {
    throw new Error("Training maxes must be between 0.5 and 1000 kg.");
  }
  if (updates.some((update) => !supportedAdjustments.has(update.manualAdjustmentPercent))) {
    throw new Error("Programme adjustments must use a supported 2.5-point step.");
  }
  return supabasePublicRpc<number>("apply_programme_exercise_updates", {
    p_assignment_id: assignmentId,
    p_updates: updates.map((update) => ({
      exercise_id: update.exerciseId,
      training_max: update.trainingMax,
      manual_adjustment_percent: update.manualAdjustmentPercent,
    })),
  });
}

export async function createNextProgrammeCycleClient(assignmentId: string) {
  const currentPerson = await getCurrentPerson();
  if (!currentPerson) throw new Error("Connect your training profile first.");
  const source = (await listProgrammeAssignmentsClient()).find(
    (assignment) => assignment.id === assignmentId,
  );
  if (!source || source.status !== "complete") {
    throw new Error("Complete the current 12-week cycle before creating the next one.");
  }
  if (source.personalProgramme) return changeProgrammeRunClient(source.id, "restart");
  const active = (await listProgrammeAssignmentsClient()).some(
    (assignment) => assignment.personId === source.personId && assignment.status === "active",
  );
  if (active) throw new Error("End your current programme before starting another one.");

  const inserted = await supabasePublicInsert<ProgrammeAssignmentRecord>("program_assignments", {
    program_id: source.programId,
    person_id: source.personId,
    assigned_by_person_id: currentPerson.id,
    status: "active",
    current_workout_index: 0,
    started_on: new Date().toISOString().slice(0, 10),
    notes: `Generated from cycle ${source.cycleNumber}. Training max increases remain editable.`,
    cycle_number: source.cycleNumber + 1,
    previous_assignment_id: source.id,
  });
  const next = inserted[0];
  if (!next) throw new Error("The next programme cycle was not created.");
  try {
    if (source.exercises.length) {
      await supabasePublicInsert(
        "program_assignment_exercises",
        source.exercises.map((exercise) => ({
          program_assignment_id: next.id,
          slot_key: exercise.slotKey,
          exercise_id: exercise.exerciseId,
          exercise_name: exercise.exerciseName,
          training_max: nextCycleTrainingMax(exercise.focusArea, exercise.trainingMax),
          is_enabled: exercise.enabled,
          load_adjustment_percent: 0,
          last_decision: null,
        })),
      );
    }
    if (source.pools.length) {
      await supabasePublicInsert(
        "program_assignment_exercise_pools",
        source.pools.map((pool) => ({
          program_assignment_id: next.id,
          role: pool.role,
          exercise_id: pool.exerciseId,
          exercise_name: pool.exerciseName,
          is_enabled: pool.enabled,
        })),
      );
    }
  } catch (error) {
    await supabasePublicDelete("program_assignments", { id: `eq.${next.id}` }).catch(
      () => undefined,
    );
    throw error;
  }
  return next.id;
}
