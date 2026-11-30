# Workout App Context

Last updated: 2026-11-30

This file is the handoff document for the train n track workout app. A new chat or bot should be able to read this file first and understand the current product direction, local repo, Supabase project, Lovable/GitHub workflow, schema, key files, and sensible next steps.

## 2026-11-30 Programme Target Percentages

- Plan / Today → View programme targets includes the intended percentage beside each applicable
  planned load. Base Strength source-controlled movements use their saved percentage and
  phase-specific estimated 1RM. DUP peak back-off sets use 90% of the selected top set; the top
  set retains its RPE prescription.
- Template-based strength programmes share the intensity calculation used to prescribe loads,
  including automatic/manual percentage adjustments and intensity caps. Labels show the intended
  percentage before rounding and its training max. Exercise filtering preserves each label.
- Personal reviewed plans continue to supply the displayed loads. Fixed/double progression,
  accessory loads and RPE-only prescriptions without percentage rules retain their existing
  targets without an inferred percentage. No schema or saved training records changed.
- Verification: 11 focused component tests, 16 prescription/personal-programme logic tests,
  TypeScript, focused ESLint, formatting and the production build passed.
- Release remains user-managed through GitHub push and Lovable sync/publish.

## 2026-10-29 Movesmethod Mobility Toolkit Import

- Movesmethod is now saved in Noam's live Mobility & Recovery account as four weekly routines
  of six sessions, plus a seven-template optional joint resource routine. All start paused and
  unscheduled. Use Paused & archived → Week 1 → Edit routine → Routine details and status to
  activate when wanted. Day/week progression remains manual.
- All 24 daily pages and seven joint pages were read from the signed-in Firefox course. The
  18 measured sessions retain 166 written prescriptions; six flows remain completion-only.
  Joint indices retain 34 demonstration references as choices, not invented circuits. Loads and
  results remain unknown. Source frequency, incomplete units and per-movement/per-side meanings
  are explicitly handled. The captured facts match fingerprint `45d0d061`.
- All five saved payloads match the validated source import. Existing workouts, assignments,
  toolkit records, Shoulder Blueprint routines and shared exercise records retain identical
  full-row fingerprints across twelve checked tables. No schema or shared Library changes.
- A small local logger fix hides the bookkeeping “1 set” target for reference-only quick
  practices, while retaining explicit quick targets. The programme data is live independently;
  this display fix still needs GitHub/Lovable publication and live verification.
- Fourteen focused logic tests, five component tests, TypeScript, focused ESLint, formatting and
  production build pass. Live list/editor checks did not start or log sessions. See
  `docs/movesmethod-import-2026-10-29.md` for record IDs, exact handling and release details.

## 2026-10-29 Shoulder Blueprint Recovery Import

- The PT Initiative's Shoulder Blueprint is now saved in Noam's live Mobility & Recovery data:
  three phase routines covering Days 1–30 and five optional prevention templates in a fourth
  routine. Phase 1 is active; Phases 2/3 and the bonus routines start paused. No app release is
  needed to use them. Choose the numbered day manually; the recovery system does not advance
  course days or phases automatically.
- The signed-in course's six weekly modules, usage instructions and bonus module were read
  directly. All 182 exercise prescriptions retain their order and lesson references. Fixed loads
  and uncertain hold durations remain blank; ranges, timing/step meanings and three source
  inconsistencies are explained in setup notes. Session minutes are explicit app estimates.
- All four saved routines match the validated import exactly. Existing 137 workout sessions,
  three strength assignments, four toolkit runs and two drills retain identical row fingerprints;
  no dedicated recovery session or training completion was fabricated. The shared Library,
  schema and permissions did not change.
- Ten focused import/recovery tests, TypeScript, focused ESLint and the production build pass. The published app's
  routine list and editor were checked without starting a workout or saving an editor change.
  See `docs/shoulder-blueprint-import-2026-10-29.md` for source links, record IDs and verification.
- `src/lib/shoulder-blueprint-source.ts` and `src/lib/shoulder-blueprint.ts` retain the reproducible
  source facts and import builder. They do not seed records automatically when the app runs.

## 2026-10-29 Visual Consistency Review

- Publication follow-up: commit `40c5c69` is live. The original fixes were checked in the signed-in
  published app at 320/390/1024/1440px as applicable: tabs, filters, Rotation sizing, Goals labels,
  Dashboard rest markers, exercise inspector heading/labels/close action, dates and build prefix.
  No browser console errors were captured. Browser sizing was reset afterwards.
- Two remaining issues were corrected locally: the Today programme card's implicit grid and
  unbroken large button forced a 336px document at 320px; and the Library inspector close button
  formed a separate row at 1024px. The programme card now shrinks and its main button can wrap;
  the inspector close action is anchored at the top right. These two follow-up fixes still need
  publication and a browser recheck. Their 26 targeted tests, TypeScript, focused ESLint,
  formatting and production build pass.
- Corrected the duplicate recovery shortcut on Today; wrapping filters and narrow Review tabs;
  Daily Rotation card sizing; Goals heading and singular quantities; and the repeated Settings
  build prefix. Exercise Library uses one desktop inspector heading, friendly tracking labels
  and the shared navy history surfaces, with its close action preserved.
- Dashboard now uses the existing rest-day query so only explicit markers read as rest. Empty
  and future days remain distinct, missing activity duration is labelled, and status hints sit
  below their values. Weekly Review comparison dates use the existing UK formatter.
- Preview server binding is still denied with `listen EPERM`. See
  `docs/visual-review-2026-10-29.md` for published results and the remaining follow-up checks.
- Validation: 290 component tests across 55 files, TypeScript, focused ESLint, formatting and
  the production build passed. The unrelated database reconstruction component test was
  excluded. No schema or live training records changed. Push and Lovable publication remain
  user-managed.

## 2026-10-25 Mobile Logger Sizing Fix

- Recent-workout cards use a bounded single-column grid on phones and allow long labels
  to shrink. The movement picker reserves a separate column for the favourite button,
  keeping both controls inside the card even with long exercise names.
- Session and movement headers wrap when space is tight; focused previous/next movement
  buttons can wrap their labels at narrow widths.
- Verification: 35 logging/accessibility component tests, TypeScript, focused ESLint,
  formatting and the production build pass. A local browser fixture using the real form
  and production CSS verified expanded recent workouts, repeating a workout, favouriting,
  movement search/selection and focused mode at 320/390/430/768/1440px with no document
  horizontal overflow. Picker/favourite alignment was checked at every width.
- This was synthetic local UI verification; no live training records or database schema
  changed. Commit/push and Lovable sync/publish remain separate from the live release.

## 2026-10-25 Rest-Day History Query Fix

- The shared pagination reader now uses `(person_id, rest_date)` for `training_rest_days`.
  Its default `id` selection/order caused PostgreSQL error 42703 when History, Today or Plan
  loaded rest days, even with no rest-day records present.
- A regression test reproduces the absent-column error before the fix and checks paginated,
  profile-filtered rest-day loading plus History timeline output after it. All 40 focused
  pagination, History, Today, weekly Plan and rest-day control tests pass.
- Live read-only inspection confirmed the columns and successfully ran the corrected ordered
  SELECT. No database schema or training data changed. Release remains user-managed through
  GitHub push and Lovable sync/publish; the published app has not been reverified.

## 2026-10-12 Programme Base Levels Editor

- Plan → My Programme now exposes a visible Base levels card with Edit base levels, above the
  saved-session disclosures. Base Strength personal runs can edit phase-specific estimated maxes
  for main lifts/variations and phase-specific supporting loads from one dialog.
- `src/lib/base-strength-levels.ts` groups only source-controlled future prescriptions by exercise,
  role and phase. Max edits recalculate each saved percentage with that movement's own increment;
  supporting-load edits change only set weights. Percentages, waves, reps, set counts, progression,
  exercises, session order and dates remain intact. Personal fixed/rep-range progression is excluded.
- Mixed saved values are shown explicitly and remain unchanged until the user enters a value.
  Pure RPE phases/top sets are left to the session editor. Bullmastiff unknown plus-set loads stay
  unresolved; changing their max clears any old approval and its dependent load for fresh review.
- Preview shows every affected future movement before Apply. The existing atomic
  `save_personal_programme_sessions` RPC receives the reviewed revisions; stale edits or newly
  started sessions roll back the entire batch. Successful saves refresh Today, Plan and reviews.
- Verification: 6 calculation tests, 35 focused component tests and 4 isolated PostgreSQL checks
  passed. Database checks cover stale-revision rollback, start-race rollback and successful saved
  plans while retaining source, completed history and programme progress. Phone-width synthetic
  browser review confirmed the control, fields, preserved wave percentages and visible actions.
  Typecheck, focused ESLint and the production build passed. No live data or schema changed;
  push through GitHub Desktop and sync/publish in Lovable to release the new control.

## 2026-10-12 Base Strength Start Target Review

- Read-only inspection confirmed the active Volume/Intensity session has Kettlebell Clean & Press
  accessory targets of 3 × 8 with blank loads. The live `guard_base_strength_start` correctly rejects
  these targets; Today previously offered Start without exposing the missing-load requirement.
- `baseStrengthStartIssues` mirrors the saved-target portion of that guard. Today shows the missing
  fields and a Review session targets link instead of Continue/Ease back in until they are filled.
  The start client rechecks the freshly loaded saved prescription before calling the RPC. Plus-set
  reps can remain open, rep-only exercises need no load, and main-lift/max review requirements remain.
- `/plan?programme=<assignment>&session=<workout>` opens the correct programme's saved targets and
  selects the session editor on phone or desktop. Started/skipped/past sessions remain read-only.
  The editor explains outstanding targets while still allowing drafts for future sessions.
- No migration, live data change, programme advancement or Lovable publication was performed.
  The current session still needs the user's chosen kettlebell load entered for each planned set.
- Verification: 6 source/readiness unit tests and 32 focused component tests passed, including phone
  editing/saving, Today recovery after saving, stale-target starts and locked-session protection.
  TypeScript, focused ESLint and the production build passed. Push through GitHub Desktop, then
  sync/publish through Lovable before treating this UI fix as released.

## 2026-10-06 Desktop Planning Workspaces

Plan, the personal programme editor and the Exercise Library now use denser desktop
workspaces at viewports of at least 1024px with a fine pointer. Phone and touch-first
layouts keep their existing card and dialog flows.

- Desktop Plan shows a Monday-to-Sunday calendar, previous/current/next week controls,
  a persistent day inspector and the existing workout builders. Week navigation changes
  the data range as well as the visible dates; programme sessions, saved plans and local
  adjustments are loaded for the selected week.
- The desktop personal programme editor has a week/session navigator, an inline session
  prescription editor and a context panel. Save and Revert are explicit. Switching away
  from unsaved edits requires an explicit discard, and started/completed/skipped sessions
  remain read-only. The desktop and mobile editors share the same validation, propagation
  preview and Supabase mutation.
- The desktop Exercise Library is a master-detail workspace with persistent filters and
  search, a compact result list, movement history/detail and an inline create/edit panel.
  The desktop panel and mobile dialog share the same form, validation and mutations.
- `src/hooks/use-desktop.ts` owns the desktop-workspace media query. Shared business logic
  and data mutations remain in their existing modules; the desktop layouts do not add a
  second write path.
- No database schema, migration or live training data changed in this iteration.
- Verification: production build, focused ESLint, 164 passing node tests with the private
  database lifecycle test skipped, and 45 passing component tests.

## 2026-10-04 Personal Programme Direction

The primary personal flow is now: choose an existing source model, make a personal version,
edit future sessions on Plan, activate it, then start the saved prescription from Today and
log the work actually performed. Source templates remain unchanged. This takes precedence
over older client/admin-first roadmap items below.

- Personal versions are scoped to an existing programme run, using `personal_programmes`
  and `personal_programme_sessions`. They start paused so the whole block can be reviewed.
- Edit exercise selections/order, set targets, rest, dates, location kind and progression.
  Copy changes to matching later slots only through an explicit preview; copying exact
  targets can replace the source model's periodisation. Session reordering swaps content
  within stable template workout IDs; dates remain attached to their sequence positions.
- Fixed session targets, rep-range progression and source programme rules are separate.
  Personal plans do not inherit generic five-rep progression or automatic max updates.
- Started prescriptions are saved independently in suggested-workout entries/sets.
  Completed/skipped/started sessions cannot be edited. Restart creates a new personal
  run and retains completed history and the archived original run.
- Migration `20261004132906_editable_personal_programmes.sql` was applied narrowly to the
  live project on 2026-10-04 after Noam approved the database update. Its local filename
  matches the version generated by the remote migration tool; the SQL is unchanged from
  the locally tested migration. RLS, grants, RPC guards and API visibility were verified.
  Counts and full-row fingerprints of 15 existing training/programme tables are unchanged;
  both new personal-programme tables remain empty. No live personal programme was created.
  Noam subsequently completed the GitHub and Lovable release. Do not blanket-push migrations:
  the remote ledger has historical divergence. See
  `docs/personal-programme-database-verification-2026-10-04.md` for release evidence.
- Test database lifecycle with `PERSONAL_PROGRAMME_PG_BIN=/path/to/postgres/bin npm run test:database`.
  The tests create and remove a private temporary cluster; they never use the live project.
  Without this variable database tests report skipped, not verified.

## 2026-10-04 Executable Weekly Planning

- `Plan → Your week at a glance` now combines programme dates with saved Yoga, Mobility,
  Climbing, Strength and Conditioning sessions. Saved sessions sync through Supabase and can be
  moved, removed or started from the week.
- A day can create a duration-led Yoga session directly, schedule one of the person's configured
  active mobility practices, or open the existing Climbing builder with that date selected. The
  general builder also has an explicit planned date.
- Today keeps scheduled non-programme sessions visible even while a programme is active. Each card
  shows its type and date and can start early. Existing programme priority and progress remain.
- A paused personal programme now explains the pre-start path. Every session exposes its saved
  targets, and future sessions retain Edit and sequence controls before activation.
- Migration `20261004142817_add_scheduled_training_plans.sql` is live. It adds `plan_kind` and an
  optional mobility-run foreign key to `suggested_workouts`, plus indexes and a security-invoker
  ownership/active-status guard. Existing workout and mobility counts and comparable fingerprints
  were unchanged. See `docs/scheduled-training-database-verification-2026-10-04.md`.

## Project Status

The admin/settings app is now the main workout app. The original tracker app is retired for current work and should be ignored unless explicitly requested for historical reference.

The app is operationally Supabase-backed. Historical Google Sheets provenance remains in the database, and some app queries/writes still use spreadsheet-shaped `source_sheet` / `source_row` fields, but no active route contacts Google Sheets or requires Google credentials. Current priority is still that the app works for Noam exactly as it does now. Future flexibility matters, but preserving real training history, progress, and stats is more important than speculative redesign.

Product direction:

- Personal training admin app first.
- Not a public self-serve app.
- Noam is the admin and can manage data for others.
- Friends first, possibly clients later.
- One master exercise library.
- Per-person exercise selection should be supported.
- Future custom apps may be separate simplified Lovable apps on top of the same Supabase database.
- Future custom apps could show simplified libraries, suggested workouts/programs, class/run logging, and simpler tracking.
- Programme-template support is being added inside this existing workout admin app and Supabase database; do not create a new app or database for it.
- The umbrella model for percentage-based strength methodologies is `Percentage Strength Blocks`.
- Seeded percentage strength templates are `Operator Style Strength Block` and `Fighter Style Strength Block`.
- Operator runs 3 sessions/week. Fighter runs 2 sessions/week and is better for clients who need more room for conditioning, sport, running, climbing, or other training.
- Programme UI is intentionally deferred until the schema and seed data are stable.

## 2026-08-17 Supabase Hardening And Schema Cleanup

- The linked train n track database no longer contains the 11 empty, unused `simple_strength_*`
  prototype tables. Their internal foreign-key dependencies were checked before removal, and no
  remaining tables or foreign keys reference them.
- The cleanup is tracked in
  `supabase/migrations/20260817105254_remove_unused_simple_strength_schema.sql`; historical
  migration records for the former prototype remain untouched.
- The generated Simple Strength table definitions were removed from `src/lib/database.types.ts`.
- Workout suggestion and method policies are explicitly `TO authenticated` in
  `supabase/migrations/20260817103920_add_explicit_authenticated_roles_to_workout_policies.sql`.
- `supabase/migrations/20260817104538_revoke_anon_workout_table_privileges.sql` revokes all table
  privileges from `anon` on suggested workouts, training methods, person training methods, and
  session method blocks. Live verification confirmed no effective anon privileges and preserved
  authenticated access.
- The linked migration ledger contains older remote versions whose SQL files are absent from this
  checkout. The two 2026-08-17 changes were applied narrowly and recorded remotely; resolve that
  divergence deliberately before using a blanket `supabase db push`.

## Local Repos And Folders

Main repo to work in:

- `/Users/noam/Documents/Codex/gym-sheet-flow/workout-admin/workout-admin-2f50dfb3`

Current branch:

- `main`

Git remote:

- `origin`: `https://github.com/git-fleabo/workout-admin-2f50dfb3.git`

Source of truth for the latest commit:

- Run `git log -1 --oneline` in the main repo.
- This file should be updated with each meaningful iteration, but the exact latest hash may move whenever this file itself is committed.

Other local folders that may exist but are not the current app:

- `/Users/noam/Documents/Codex/gym-sheet-flow/gym-sheet-flow`
- `/Users/noam/Documents/Codex/workout-tracker`
- `/Users/noam/Documents/Codex/workout-tracker/tracker-app`
- `/Users/noam/Documents/Codex/workout-tracker/settings-app`
- `/Users/noam/Documents/Codex/Workout Tracker/source`
- `/Users/noam/Documents/Codex/Workout Settings/source`

Use the main repo above unless Noam explicitly says otherwise.

## Workflow

Noam is using GitHub Desktop to push commits. Codex should make local changes, build/test, commit locally, then tell Noam to push via GitHub Desktop. Do not assume Codex can or should push unless Noam asks and the GitHub tooling is confirmed available.

Standard workflow:

1. Check local git status before changes.
2. Make narrowly scoped edits.
3. Apply any required Supabase data changes directly through the Supabase connector.
4. Update `workout_context.md` when a meaningful project decision or schema/library change is made.
5. Run a local build.
6. Commit locally with a clear message.
7. Tell Noam the commit hash and action: push via GitHub Desktop.
8. Ask Y/N whether to proceed after the action.

Working agreement with Noam:

- After completing each step, clearly state either the action Noam needs to take or a Y/N question asking whether to proceed.
- Keep responses non-technical where possible, but include exact file paths and commit hashes when useful.
- The user prefers GitHub Desktop for push/publish.

## Lovable

Lovable project id:

- `654d9e63-5a5b-4579-af55-ed2f97dd4f62`

Lovable local metadata:

- `.lovable/project.json`
- Template: `tanstack_start_ts_2026-05-29`

Lovable/GitHub behavior:

- Lovable builds from GitHub after Noam pushes commits.
- It is okay to push a new commit while Lovable is still building an older preview; Lovable should eventually build the newest pushed commit.
- The app displays a build/commit label so the Lovable preview can be checked against the expected commit.
- Lovable may require cache clearing to show the newest preview, but clearing cache uses Lovable tokens, so only do it when needed.
- Lovable does not allow setting arbitrary environment variables for this app, so the app must not depend on server-only env vars.
- Lovable may auto-commit repair changes when its build fails. Pull/merge those commits, inspect the diff, and preserve intentional app behavior such as the shared toast provider in `src/routes/__root.tsx`.

Known Lovable preview reference found in metadata:

- `id-preview-46daf711--f5b41aaa-913d-486f-9fcc-2d36e65fbf53.lovable.app` appears in generated Open Graph image metadata.

## Supabase

### Shared Training Database

This app uses the shared train n track Supabase database. Before database, auth, RLS, schema, migration, or cross-app data work, read:

- /Users/noam/Documents/Codex/SHARED_TRAINING_DATABASE_CONTEXT.md

Shared project ref/id: dvcdghmcqqfvlbzufpyy.

Supabase project:

- Name: `train n track`
- Project/ref/id: `dvcdghmcqqfvlbzufpyy`
- URL: `https://dvcdghmcqqfvlbzufpyy.supabase.co`
- Region: `eu-west-1`
- Database engine: Postgres 17
- Current known status: active/healthy

Frontend Supabase helper:

- `src/lib/supabase-public.ts`

Publishable key in frontend code:

- `sb_publishable_iqg20-V7vRrN97WXoG1miw_Jw8QR2uk`

Auth model:

- Supabase Auth email/password is used.
- App sign-up UI was removed.
- This should remain private/personal for now. Users should be created/approved administratively, not public self-signup.
- Keep Supabase public signups disabled in Supabase settings.
- Browser code uses the publishable key plus the signed-in user's access token.
- Never put a service role key in browser code or Lovable runtime.
- The auth gate verifies that the signed-in Supabase user is linked to a `people` row and has an `admin_people` row before rendering this admin app. If not approved, the session is cleared and the app stays locked.
- Password recovery links are handled by the app: if Supabase opens the app with `#access_token=...&type=recovery`, `SupabaseAuthGate` shows a new-password form, updates the password through Supabase Auth, clears the recovery URL, and returns to normal sign-in.
- Supabase Auth URL Configuration controls whether recovery links go to Lovable preview or the real/published app URL. Keep the correct real app URL as Site URL and include any preview URLs as allowed Redirect URLs while testing.

RLS/settings summary:

- All public tables listed below have RLS enabled.
- Most app data policies are for role `authenticated`.
- Master lookup/library tables generally allow authenticated SELECT.
- Reusable programme templates allow authenticated SELECT through template-only policies on `programs`, `program_workouts`, and `program_workout_entries`.
- Admin-style inserts/updates exist for `activity_types` and `exercises`.
- Managed-person policies exist for goals, sessions, logs, bodyweight, 1RM, and person exercise selections.
- `people_claim_unclaimed_noam` exists as a bootstrap policy for claiming the original Noam person row.

Important data files:

- `docs/data-quality-phase-1-report-2026-07-23.md`: current architecture, live dry-run data-quality findings, proposed additive schema, cleanup approval boundary, backup/rollback plan, affected files, and test plan. No live data was changed for this report.
- `docs/data-quality-dry-run-2026-07-23.sql`: read-only repeatable audit that enumerates every affected row ID and rolls back.
- `docs/product-roadmap.md`: product redesign roadmap organised around Plan, Train, Review, and Adjust; Phase 1 is the unified logger.
- `supabase/schema.sql`: local schema snapshot, may not always reflect every live data tweak.
- `supabase/migrations/20260713100036_add_training_locations.sql`: tracked Home/Gym training-location schema, session foreign key, RLS, grants, and initial location seed.
- `supabase/migrations/20260722222504_add_training_location_equipment.sql`: person-owned equipment catalogue, per-location assignments, RLS, grants, and a 31-item starter catalogue.
- `supabase/migrations/20260723064459_link_exercises_to_equipment.sql`: structured many-to-many exercise equipment requirements, managed-person RLS/grants, conservative legacy backfill, and eight missing catalogue items.
- `supabase/migrations/20260723123014_add_kettlebell_dumbbell_exercises.sql`: idempotent 15-kettlebell / 15-dumbbell catalogue expansion, active-person enablement, exact equipment links, and Barbell-only Deadlift cleanup.
- `supabase/migrations/20260727220740_normalize_yoga_climbing_activity_rows.sql`: applied guarded repair that preserves Yoga/Climbing RPE as an activity metric before removing a redundant no-dose set.
- `supabase/migrations/20260817103920_add_explicit_authenticated_roles_to_workout_policies.sql`:
  explicit authenticated roles for the suggestion and training-method policies.
- `supabase/migrations/20260817104538_revoke_anon_workout_table_privileges.sql`: removes all anon
  table privileges from authenticated-only suggestion and method tables.
- `supabase/migrations/20260817105254_remove_unused_simple_strength_schema.sql`: removes the
  empty, unused Simple Strength prototype tables from the linked schema.
- `supabase/migrations/20260714150600_add_daily_rotation.sql`: configurable daily-practice pool, persisted per-date assignments, completion state, RLS, grants, and indexes.
- `supabase/migrations/20260716072606_add_structured_goals.sql`: applied additive structured-goal fields for goal type, linked exercise, canonical measurement, numeric target/unit, starting value, and deadline.
- `supabase/approved_logging_library_updates.sql`: idempotent data update script for approved library/logging changes.
- `supabase/percentage_strength_blocks.sql`: idempotent seed script for reusable Percentage Strength Blocks, currently Operator Style Strength Block and Fighter Style Strength Block.
- `supabase/program_template_read_policies.sql`: idempotent RLS policy script allowing authenticated users to read reusable template rows from `programs`, `program_workouts`, and `program_workout_entries`.
- `supabase/migrations/20260928070648_link_jacked_library_movements.sql`: canonical Library links for
  every JACKED entry, distinct specialised variations and source aliases, plus removal of all
  corrective placeholders/sessions.
- `docs/supabase-schema-design.md`: original design direction.
- `docs/supabase-import-status.md`: import history, but some notes are stale because the app is now more migrated than this doc says.

### Data quality cleanup (completed 2026-07-24)

- The final pre-write baseline was 107 completed sessions, 132 entries, 146 sets, 19 unlinked entries, 64 one-row/multi-set candidates, and 20 completed parents without an activity.
- The tracked cleanup merged the 9 reviewed high-confidence groups (29 parent sessions into 9), leaving 87 completed sessions and all 132 movement entries.
- Exact aliases/canonical-name matches linked 18 historical entries. One `Yoga` entry remains intentionally unlinked because it could mean `Yoga Flow` or `Yoga Class`.
- Forty-nine rep-only historical totals were split into individual sets using the approved balanced non-increasing rule, preserving all 757 affected reps exactly. The remaining reviewed `Front Lever` record was corrected to 1/1/1. Thirteen duration-based aggregate rows remain.
- All completed parents now have an activity. Single-activity sessions inherit it; mixed sessions use the explicit `Mixed Training` category. Linked movement/activity mismatches are zero.
- Historic dumbbell and other uncertain loads remain `unknown`/`ambiguous`. New dumbbell logs require `Per dumbbell` or `Combined dumbbell weight`, and per-dumbbell volume records an implement count of two.
- Nine ambiguous same-day session groups remain separate and are listed in `DATA_CLEANUP_REPORT.md`.
- The cleanup created 708 private rollback snapshots and 274 public audit events. The rollback script was transactionally rehearsed.

Implementation status:

- Applied migration `20260724162356_data_quality_foundations.sql` adds reviewed aliases, immutable audit batches/events, explicit aggregate/load semantics, movement-level activity validation, a personal quick-log shortlist, namespaced movement/tissue tags, and the `SECURITY INVOKER` atomic `save_workout` RPC.
- Applied migrations `20260724162406_complete_data_quality_cleanup.sql`, `20260724162504_resolve_remaining_exact_exercises.sql`, `20260724162643_index_data_quality_foreign_keys.sql`, and `20260724163006_retire_native_sheet_labels.sql` are aligned exactly with the live migration ledger.
- Applied migrations `20260724172326_split_aggregate_rep_totals.sql` and `20260724172626_repair_aggregate_rep_split_snapshots.sql` materialise 49 rep-only totals as 142 individual sets, retain 49 complete private snapshots, and record 142 audit events. `supabase/aggregate_rep_split_rollback_20260724.sql` was transactionally rehearsed.
- Applied migration `20260724173738_apply_manual_load_corrections.sql` records Noam's reviewed meaning for all 19 previously ambiguous positive-load entries (44 set rows) and materialises Front Lever as 1/1/1. No ambiguous positive-load rows remain. It has 45 private snapshots, 47 audit events, and a rehearsed `supabase/manual_load_corrections_rollback_20260724.sql`.
- Applied migration `20260724175412_repair_corrected_workout_completion.sql` adds the missing managed `sessions` update policy required by the atomic `save_workout` RPC and repairs the corrected 2026-07-24 workout whose movements and sets were complete but whose parent session lacked its Strength activity and had `completed = false`. The logger now always saves Review and finish as completed and no longer exposes a contradictory completion toggle, keeping Logging, History, and Dashboard consistent.
- Applied migration `20260727164150_interactive_data_quality_repairs.sql` turns `/data-quality` into a guarded repair workspace. An authenticated approved admin can link an unlinked movement, enter missing duration/final RPE, classify load meaning, clear stale native spreadsheet labels, or remove a strictly empty set. Every action validates managed-person access, creates a private before-row snapshot, and records a public audit event atomically. Aggregate reconstruction, duplicate/alias changes, empty movement deletion, and same-day session merging remain review-only.
- Yoga and Climbing now have an explicit setless activity contract in the logger: duration and RPE are stored as entry metrics, a single-activity log also mirrors them onto its parent session, and the shared saver no longer manufactures an RPE-only fallback set. Dashboard, History, Timeline, Weekly Review, and recent-log reconstruction read the activity RPE metric.
- Applied migration `20260727220740_normalize_yoga_climbing_activity_rows.sql` adds a guarded audited repair for existing redundant Yoga/Climbing sets. A live read-only audit on 2026-07-27 found five Climbing and two Yoga sets that satisfy the repair preconditions. One Climbing and two Yoga entries with no child data lack complete session-level time/RPE and correctly remain review issues. The function/grant audit confirmed authenticated-only wrapper access, anonymous denial, and an empty definer search path; no workout rows were changed while applying it. Post-migration advisors reported no new migration-specific issue; the existing `person_app_profiles` no-policy notice, leaked-password-protection notice, and unused-index information remain unrelated.
- Applied migrations `20260817103920_add_explicit_authenticated_roles_to_workout_policies.sql`,
  `20260817104538_revoke_anon_workout_table_privileges.sql`, and
  `20260817105254_remove_unused_simple_strength_schema.sql` complete the August hardening pass.
  Live checks confirmed authenticated access remains available for suggested workouts and method
  blocks, anon has no effective privileges on those tables, and the former Simple Strength tables
  and dependencies are gone. The linked migration ledger still has older remote-only entries, so
  these migrations were applied narrowly rather than through blanket `supabase db push`.
- `supabase db push --linked --dry-run` could not validate the local migration set because the linked ledger contains older versions absent from this checkout. The new migration was instead applied and verified through the linked Supabase migration API; do not repair the older migration-history drift without resolving it deliberately.
- Manage links to the live `/data-quality` audit and repair workspace. The Library exposes a personal Quick toggle, and the workout picker presents that shortlist separately.
- Active workout saving is wired to the atomic RPC and writes native rows without `source_sheet` / `source_row`. Exercise and goal creation also stopped allocating spreadsheet rows.
- Progress, Dashboard PRs, and volume calculations now exclude aggregate/unknown rows from invented set-level records and estimated 1RM, with a 12-rep ceiling.
- The unused single-entry `WorkoutForm` and its legacy direct-save helpers were retired. `.env.example` no longer contains Google Sheets variables, and `docs/supabase-import-status.md` is explicitly historical.
- Historical cleanup is live. `supabase/data_quality_rollback_20260724.sql` restores the private snapshot if an emergency reversal is ever approved.

## Current Supabase Row Counts

Live row counts checked on 2026-06-19:

- `activity_types`: 15
- `app_profiles`: 3
- `bodyweight_logs`: 3
- `entry_metrics`: 39
- `entry_sets`: 47
- `exercises`: 72
- `goal_checkins`: 0
- `goals`: 5
- `one_rm_tests`: 1
- `people`: 1
- `person_exercises`: 47
- `program_assignment_exercises`: 0
- `program_assignments`: 0
- `program_workout_entries`: 102
- `program_workouts`: 30
- `programs`: 2
- `session_entries`: 56
- `sessions`: 56
- `suggested_workouts`: 0

Selected live counts rechecked on 2026-07-13 after the workout-logging iteration:

- `sessions`: 95
- `session_entries`: 106
- `entry_sets`: 90
- `training_locations`: 2 (`Home`, `Gym`)

Selected live counts rechecked on 2026-07-23 after exercise-equipment linking and the kettlebell /
dumbbell expansion:

- `equipment_items`: 40 active items, including one previously added custom item
- `training_location_equipment`: 30 assignments across Home and The Font
- `exercises`: 234 active movements
- `exercise_equipment_items`: 208 structured requirements across 191 active exercises

## Database Schema

All tables are in schema `public` and currently have RLS enabled.

### `people`

Purpose: one row per person whose training can be managed or tracked. Noam is just another person.

Rows: 1

Key columns:

- `id uuid primary key`
- `auth_user_id uuid unique nullable`
- `display_name text`
- `email text nullable`
- `status text`, one of `active`, `inactive`, `archived`
- `notes text nullable`
- timestamps

Relationships:

- Parent for goals, logs, bodyweight, 1RM, program assignments, app profiles, and admin relationships.

RLS:

- `people_select_accessible`
- `people_claim_unclaimed_noam`

### `admin_people`

Purpose: maps an admin/coach person to a managed person. Supports Noam managing other people later.

Rows: 1

Key columns:

- `id uuid primary key`
- `admin_person_id uuid -> people.id`
- `managed_person_id uuid -> people.id`
- `role text`, one of `admin`, `coach`
- `created_at`

RLS:

- `admin_people_select_for_admin`

### `app_profiles`

Purpose: defines app variants/features for full admin or simplified future apps.

Rows: 3

Current profiles:

- `full-training-admin`: Full dashboard, logging, library, goals, PRs, climbing, strength tests, bodyweight.
- `runs-and-classes`: Simplified future profile for runs/classes/history.
- `simple-workout-logger`: Simplified future profile for suggested workouts/log/history.

Key columns:

- `id uuid primary key`
- `name text`
- `slug text unique`
- `description text nullable`
- `config jsonb`
- timestamps

RLS:

- `app_profiles_select_authenticated`

### `person_app_profiles`

Purpose: assigns app profiles to people; currently Noam has the full admin profile.

Rows: 1

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `app_profile_id uuid -> app_profiles.id`
- `is_default boolean`
- `created_at`

### `activity_types`

Purpose: master activity categories used by sessions and exercises.

Rows: 15

Current activity types:

- `Strength` / `strength` / sort `10`
- `Cardio` / `cardio` / sort `20`
- `Yoga` / `yoga` / sort `30`
- `Stretching` / `stretching` / sort `40` (legacy category, no longer active in app options when empty)
- `Mobility/Flexibility` / `mobility-flexibility` / sort `45`
- `Sport` / `sport` / sort `60` (hidden from active app options for now)
- `Skills/Calisthenics` / `skills-calisthenics` / sort `70`
- `Grip` / `grip` / sort `80`
- `Climbing` / `climbing` / sort `90`
- `Bouldering` / `bouldering` / sort `95` (legacy/hidden)
- `Conditioning` / `conditioning` / sort `100`
- `Power` / `power` / sort `110` (legacy/hidden from logging options when empty; active power movements live under `Conditioning`)
- `Run` / `run` / sort `120` (legacy/hidden from logging options when empty; active run movements live under `Cardio`)
- `Class` / `class` / sort `130`
- `Other` / `other` / sort `999`

Key columns:

- `id uuid primary key`
- `name text unique`
- `slug text unique`
- `sort_order integer`
- `created_at`

RLS:

- Authenticated SELECT.
- Authenticated admin-style INSERT/UPDATE policies.

### `exercises`

Purpose: master exercise/movement library. One library supports Noam now and future custom apps later.

Rows: 204 active in the live library as of 2026-07-23

Key columns:

- `id uuid primary key`
- `activity_type_id uuid -> activity_types.id nullable`
- `name text`
- `focus_area text nullable`
- `equipment text nullable`, retained as a legacy display snapshot while structured requirements live in `exercise_equipment_items`
- `default_metric text nullable`
- `suggested_sets text nullable`
- `suggested_reps text nullable`
- `position_measurement_guide text nullable` (`foam_cork_blocks` when the optional logger aid is enabled)
- `position_measurement_label text nullable`
- `position_measurement_direction text nullable` (`lower`, `higher`, or `neutral`)
- `circuit_suitability text` (`preferred`, `available`, or `excluded`)
- `circuit_pattern text`
- `circuit_difficulty text` and `circuit_impact text`
- `circuit_dose_mode text`, `circuit_dose_min numeric`, `circuit_dose_max numeric`
- `circuit_dose_per_side boolean`
- `notes text nullable`
- `is_active boolean`
- `source_sheet text nullable`
- `source_row integer nullable`
- timestamps

Important active library decisions:

- `default_metric` now stores one of eleven stable tracking keys rather than free text: `weight_reps`, `reps_only`, `hold`, `grip_hold`, `distance_time`, `duration`, `conditioning`, `carry`, `mobility_position`, `power`, or `climbing`. The Library editor exposes these as labelled dropdown choices and changes its contextual defaults accordingly.
- Short-height measurement is optional exercise metadata, not a twelfth tracking mode. Library can enable the foam/cork block guide, give the measurement an exercise-specific label, and state whether lower, higher, or neutral values represent progress. The logger stores the selected numeric value as `entry_metrics.position_measurement` and the physical stack as `entry_metrics.position_measurement_setup`; Power `height` remains reserved for jump-style performance.
- Settings contains the canonical foam/cork block-height reference. The same options appear only for opted-in exercises in Log, with custom centimetres available when a setup is not in the guide. Progress, Dashboard and Timeline display the neutral position measurement independently from the movement's main profile.
- The unified logger treats the selected tracking mode as authoritative. It exposes mode-specific fields for standard sets, reps with progression/assistance, holds, loaded grip, distance/time with units, duration-only work, conditioning, carries, mobility positions, power/jumps, and climbing. Non-strength metrics now survive recent-workout repeat/correction round trips.
- Unified climbing entries use whole `duration_minutes` as their canonical time metric. The form labels the unit explicitly, gives the `1h 15m = 75` conversion example, rejects missing/non-integer values and values above 720 minutes, and requires a positive problems/routes count when that tracking mode is selected. Persistence repeats the validation so drafts or other callers cannot bypass it. Legacy `hours` rows remain read-compatible but new saves do not dual-write hours.
- Hold and loaded-grip movements use the individual-set editor: every attempt stores its own `entry_sets.duration_seconds`, optional load, RPE, progression, and assistance/load-type metadata. The multi-movement save payload must preserve these set rows (not collapse them into the aggregate fallback). Recent-workout copies preserve separate hold rows, while older single-row records with an aggregate set count remain readable as repeated equal-duration attempts.
- Mobility/flexibility `feel` is an integer 1-5: 1 means restricted, 3 normal, and 5 free and comfortable. Pain is not part of the score and should stop the movement. The logger enforces the numeric range, and Progress repeats the same interpretation.
- Workout review, History timeline, session detail, and Progress exact history describe duration-based work as attempts, calculate total and best hold time correctly for both individual and legacy aggregate rows, and retain assistance such as a Front Lever counterweight.
- The workout review summary parses hold inputs with the same numeric-prefix rule as persistence, so a value such as `7.5s` is counted rather than silently discarded by strict JavaScript number conversion. Hold inputs are numeric going forward, and review shows the per-attempt addition before the total.
- Progress resolves the exercise tracking profile before choosing its analysis. Hold/isometric and loaded-grip exercises show best-set seconds, accumulated weekly hold seconds, and exact duration-per-set history instead of estimated 1RM and load-volume charts. Strength exercises retain their existing load, estimated-strength, and kg-volume view.
- Progress now has a complete profile-to-analysis map. Reps-only movements show best-set and weekly reps with RPE; distance/time work shows pace and normalized distance; duration and conditioning show time, rounds, and density; carries show load/distance trade-offs; mobility positions show distance, hold, and feel without assuming which direction is better; power shows height, jump volume, and effort; climbing shows minutes, problems/routes, RPE, and the latest grade as a label rather than forcing unlike grading systems onto one numeric scale.
- `getExerciseHistoryClient` is the shared aggregation boundary for these views. It reads nested `entry_sets` and `entry_metrics`, normalizes m/yd/km to kilometres for comparable distance charts, accepts legacy climbing `hours`, preserves raw mobility units for display, and keeps all profile-specific charts on one session-point model.

- `Pull-Up / Lat Pulldown` was split into `Pull-Up`, `Lat Pulldown`, and `Chin-Up`.
- `Ropes/Belay` replaced `Indoor Ropes`.
- Climbing active movements: `Bouldering Session`, `Ropes/Belay`, `Kilter`, `Mix`.
- Mobility/Flexibility active positions include `Side Split`, `Pancake`, `Pike`, `Bridge`, `Shoulder Flexion`, plus existing mobility/stretch items moved from `Stretching`.
- Cardio movements: `Jog`, `Run`, `Bike`, `Row`, `Sprint`; old combined `Run / Bike / Row` is inactive.
- Calisthenics muscle-up tracking is split into `Bar Muscle-Up` and `Ring Muscle-Up`; previous `Muscle-Up` logs/tests were renamed to `Ring Muscle-Up`.
- Skills/Calisthenics active movements include `Handstand Pushups`, `Pistol Squat`, `Pushups`, and `1-Arm Pushups`.
- Conditioning includes power-style movements such as `Box Jumps`.
- Class movements: `Yoga Class`, `Pilates Class`, `Strength Class`, `Conditioning Class`.
- `Other Session` exists as a catch-all.
- Retired/hidden active library items include `Rice Bucket`, old `Indoor Climbing Session`, duplicate Strength `Farmer Carry`, and old Bouldering type movements.

RLS:

- Authenticated SELECT.
- Authenticated admin-style INSERT/UPDATE policies.

### `exercise_tags`

Purpose: future tagging system for master exercises.

Rows: 1

Key columns:

- `id uuid primary key`
- `name text unique`
- `slug text unique`

RLS:

- Authenticated SELECT.

### `exercise_tag_links`

Purpose: many-to-many join between exercises and tags.

Rows: 18

Key columns:

- `exercise_id uuid -> exercises.id`
- `tag_id uuid -> exercise_tags.id`
- composite primary key: `exercise_id`, `tag_id`

RLS:

- Authenticated SELECT.

### `person_exercises`

Purpose: per-person enable/disable/customization of master library exercises.

Rows: 55 (checked 2026-07-13)

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `exercise_id uuid -> exercises.id`
- `is_enabled boolean`
- `location_scope text`, one of `home`, `gym`, `both`; default `both`
- `custom_name text nullable`
- `notes text nullable`
- timestamps

RLS:

- Managed-person SELECT/INSERT/UPDATE/DELETE policies.

### `sessions`

Purpose: top-level training session/log row. Workout, climbing, class, run, body of activity data starts here.

Rows: 95

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `activity_type_id uuid -> activity_types.id nullable`
- `session_date date`
- `title text nullable`
- `source text`, default `manual`
- `completed boolean`
- `duration_minutes numeric nullable`
- `intensity text nullable`
- `rpe numeric nullable`
- `notes text nullable`
- `training_location_id uuid -> training_locations.id nullable`
- `source_sheet text nullable`
- `source_row integer nullable`
- timestamps

RLS:

- Managed-person SELECT/INSERT/DELETE policies.

### `training_locations`

Purpose: explicit training context for logging and future history-based workout suggestions.

Rows: 2

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `name text`, currently `Home` or `Gym`
- `kind text`, one of `home`, `gym`, `other`
- `is_active boolean`

RLS:

- Managed-person SELECT/INSERT/UPDATE/DELETE policies use `app_private.person_is_accessible(person_id)`.

### `equipment_items`

Purpose: one reusable, person-owned equipment catalogue for all training locations and future
location-aware planning.

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `name text`, unique per person case-insensitively
- `category text`, one of `free_weights`, `fixed_equipment`, `cardio`, `functional`, `accessory`
- `circuit_group text`, mapped to the Circuit Builder's broad equipment groups
- `sort_order integer`
- `is_active boolean`

RLS:

- Managed-person SELECT/INSERT/UPDATE/DELETE policies use `app_private.person_is_accessible(person_id)`.

### `training_location_equipment`

Purpose: many-to-many equipment availability for each training location.

Key columns:

- `location_id uuid -> training_locations.id`
- `equipment_item_id uuid -> equipment_items.id`
- composite primary key across both columns

RLS:

- Managed-person SELECT/INSERT/DELETE policies verify accessible, same-person location and equipment rows.

### `exercise_equipment_items`

Purpose: structured, multi-select equipment requirements for master-library exercises.

Key columns:

- `exercise_id uuid -> exercises.id`
- `equipment_item_id uuid -> equipment_items.id`
- composite primary key across both columns

Availability contract:

- Every linked equipment item must be assigned to the selected training location.
- No links means the exercise needs no equipment and remains available at any otherwise allowed location.
- `person_exercises.location_scope` is still applied as an additional Home/Gym/Both restriction.
- Links use the selected person's equipment catalogue, so shared master exercises can resolve differently for different people.

RLS:

- Managed-person SELECT and admin INSERT/DELETE policies verify that the equipment item belongs to an accessible person.

### `session_entries`

Purpose: item/movement entries within a session. Most current logs use one entry per session, but schema supports multiple entries.

Rows: 106

Key columns:

- `id uuid primary key`
- `session_id uuid -> sessions.id`
- `exercise_id uuid -> exercises.id nullable`
- `activity_type_id uuid -> activity_types.id nullable`
- `entry_kind text nullable`
- `name text`
- `progression_level text nullable`
- `order_index integer`
- `completed boolean`
- `notes text nullable`
- `source_sheet text nullable`
- `source_row integer nullable`
- timestamps

RLS:

- Managed-person SELECT/INSERT policies.

### `entry_sets`

Purpose: structured numeric set data for entries. Also stores one aggregate row for simple/manual logs where appropriate.

Rows: 90

Key columns:

- `id uuid primary key`
- `session_entry_id uuid -> session_entries.id`
- `set_number integer nullable`
- `reps numeric nullable`
- `weight numeric nullable`
- `duration_seconds numeric nullable`
- `distance numeric nullable`
- `distance_unit text nullable`
- `rpe numeric nullable`
- `rest_seconds integer nullable`
- `rest_time text nullable`
- `assistance_type text nullable`
- `assistance_detail text nullable`
- `quality text nullable`
- `completed boolean`
- `notes text nullable`
- `created_at`

RLS:

- Managed-person SELECT/INSERT policies.

### `entry_metrics`

Purpose: flexible key/value metrics for data that does not fit cleanly in set columns.

Rows: 35

Key columns:

- `id uuid primary key`
- `session_entry_id uuid -> session_entries.id`
- `metric_key text`
- `metric_value numeric nullable`
- `metric_text text nullable`
- `metric_unit text nullable`
- `created_at`

Used for:

- climbing metrics such as canonical `duration_minutes`, `tracking_mode`, `boulders`, `grade`, and Kilter-only `gradient`; legacy rows may use `hours`
- legacy skill metrics such as `legacy_pr` and `legacy_assistance`
- flexible logging metrics such as `rounds`, `feel`, `height`, `detail`

RLS:

- Managed-person SELECT/INSERT policies.

### `one_rm_tests`

Purpose: strength test/estimated 1RM data.

Rows: 1

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `test_date date`
- `exercise_id uuid -> exercises.id nullable`
- `exercise_name text`
- `source text nullable`
- `load_type text nullable`
- `bodyweight_used boolean`
- `bodyweight_contribution text nullable`
- `external_weight numeric nullable`
- `reps numeric nullable`
- `rpe numeric nullable`
- `formula text nullable`
- `estimated_total numeric nullable`
- `estimated_external numeric nullable`
- `is_pr boolean`
- `notes text nullable`
- source trace columns
- timestamps

RLS:

- Managed-person SELECT/INSERT/DELETE policies.

### `bodyweight_logs`

Purpose: bodyweight history.

Rows: 3

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `logged_date date`
- `bodyweight numeric`
- `notes text nullable`
- source trace columns
- `created_at`

RLS:

- Managed-person SELECT/INSERT/DELETE policies.

### `goals`

Purpose: stored goals. Dashboard currently stays focused on weekly workouts and active minutes, while the Goals tab handles custom checklist-style goals.

Rows: 5

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `goal text`
- `goal_type text`, one of `legacy`, `consistency`, `performance`, `duration`, `milestone`
- `exercise_id uuid -> exercises.id nullable`
- `tracking_mode text nullable`
- `goal_metric text nullable`, a stable measurement key such as `sessions`, `max_weight`, `hold_seconds`, or `distance_km`
- `target_value numeric nullable`
- `target_unit text nullable`
- `starting_value numeric nullable`
- `deadline date nullable`
- `metric text nullable`
- `target text nullable`
- `period text nullable`
- `notes text nullable`
- `status text`, one of `active`, `paused`, `complete`, `archived`
- source trace columns
- timestamps

RLS:

- Managed-person SELECT/INSERT/UPDATE/DELETE policies.

### `goal_checkins`

Purpose: lightweight check-off history for goals.

Rows: 54

Key columns:

- `id uuid primary key`
- `goal_id uuid -> goals.id`
- `person_id uuid -> people.id`
- `checked_date date`
- `note text nullable`
- `created_at`

RLS:

- Managed-person SELECT/INSERT/DELETE policies.

### `programs`

Purpose: program templates or custom programs. Extended to support Percentage Strength Blocks such as Operator Style Strength Block and Fighter Style Strength Block.

Rows: 2

Key columns:

- `id uuid primary key`
- `name text`
- `description text nullable`
- `created_by_person_id uuid -> people.id nullable`
- `is_template boolean`
- `method_type text nullable`
- `duration_weeks integer nullable`
- `sessions_per_week integer nullable`
- `default_set_choice text nullable`
- `percent_base text nullable`
- `rounding_increment numeric nullable`
- timestamps

### `program_workouts`

Purpose: workouts within a program template. Percentage Strength Blocks use week/session/day numbering on top of sequence order.

Rows: 30

Key columns:

- `id uuid primary key`
- `program_id uuid -> programs.id`
- `name text`
- `sequence_index integer`
- `week_number integer nullable`
- `day_number integer nullable`
- `session_number integer nullable`
- `description text nullable`
- timestamps

### `program_workout_entries`

Purpose: prescribed exercises/steps within a program workout.

Rows: 102

Key columns:

- `id uuid primary key`
- `program_workout_id uuid -> program_workouts.id`
- `exercise_id uuid -> exercises.id nullable`
- `name text`
- `slot_key text nullable`
- `order_index integer`
- `min_sets integer nullable`
- `max_sets integer nullable`
- `min_reps integer nullable`
- `max_reps integer nullable`
- `intensity_percent numeric nullable`
- `percent_base text nullable`
- `rounding_increment numeric nullable`
- `is_optional boolean`, default `false`
- `sets`, `reps`, `weight`, `duration`, `rpe`, `rest` as text nullable
- `progression_level`, `assistance_type`, `assistance_detail`, `notes` nullable
- timestamps

### `program_assignments`

Purpose: assign a program to a person, with progress state.

Rows: 0

Key columns:

- `id uuid primary key`
- `program_id uuid -> programs.id`
- `person_id uuid -> people.id`
- `assigned_by_person_id uuid -> people.id nullable`
- `status text`, one of `active`, `paused`, `complete`, `archived`
- `current_workout_index integer`
- `started_on date nullable`
- `completed_on date nullable`
- `notes text nullable`
- timestamps

### `program_assignment_exercises`

Purpose: per-assignment mapping from programme template slots to the actual selected exercises and training maxes for a managed person.

Rows: 0

Key columns:

- `id uuid primary key`
- `program_assignment_id uuid -> program_assignments.id`
- `slot_key text`
- `exercise_id uuid -> exercises.id nullable`
- `exercise_name text`
- `training_max numeric nullable`
- `one_rm_test_id uuid -> one_rm_tests.id nullable`
- `notes text nullable`
- timestamps

RLS:

- Managed-person SELECT/INSERT/UPDATE/DELETE policies via the parent `program_assignments.person_id`.

### `suggested_workouts`, `suggested_workout_entries`, and `suggested_workout_sets`

Purpose: persistent, editable next-workout plans that can move from suggestion to a completed session.

Rows: 0

Key columns:

- `id uuid primary key`
- `person_id uuid -> people.id`
- `program_assignment_id uuid -> program_assignments.id nullable`
- `program_workout_id uuid -> program_workouts.id nullable`
- `training_location_id uuid -> training_locations.id nullable`
- `suggested_for date nullable`
- `status text`, one of `pending`, `accepted`, `completed`, `skipped`, `archived`
- `title text`
- `readiness text`, one of `normal`, `fresh`, `tired`
- `basis text nullable`
- `completed_session_id uuid -> sessions.id nullable`
- `notes text nullable`
- timestamps

`suggested_workout_entries` stores ordered movement names, workout types, source dates, plain-language
progression reasons, a canonical `tracking_mode`, and a structured `target_metrics` object for
movement-level duration, distance/unit, rounds, height, and detail. `suggested_workout_sets` stores
ordered reps, weight, per-set `duration_seconds`, RPE, and completion targets for each entry. Existing
plans without the newer fields remain readable through tracking-mode inference and empty-target
defaults.

`suggested_workout_method_blocks` stores an ordered exercise-group or timed/density method snapshot for
a plan, including rounds, rest, duration, intervals, and structured configuration.
`suggested_workout_method_block_entries` links each block to its planned movements in sequence. The
method rows stay separate from the ordinary set targets so planned volume remains attributable to the
underlying exercises.

RLS:

- Authenticated SELECT/INSERT/UPDATE/DELETE policies use `app_private.person_is_accessible` directly on the plan and through the parent plan for entry/set rows.
- Planned method blocks and memberships allow authenticated SELECT/INSERT only. Their policies require
  an accessible parent plan, a method definition with the matching family/person, and member entries
  belonging to that same plan.
- A rollback-only authenticated test inserted and read one plan, entry, and set successfully after the 2026-07-13 migration.
- A live authenticated-role smoke test inserted and read a Superset with two ordered planned movements,
  confirmed update/delete are not granted, then deleted the parent plan and confirmed cascade cleanup.

Programme-template decision:

- The umbrella model is `Percentage Strength Blocks`.
- Seeded templates are `Operator Style Strength Block` and `Fighter Style Strength Block`.
- Operator is 3 sessions/week.
- Fighter is 2 sessions/week and better for clients who need more room for conditioning, sport, running, climbing, or other training.
- This extends the existing `programs`, `program_workouts`, `program_workout_entries`, and `program_assignments` model, with a new `program_assignment_exercises` table for slot-to-exercise mappings.
- No new app or database is being created.
- Programme assignment setup and opt-in session generation now use these tables. Merely assigning or
  ignoring a programme has no effect on Today, Plan, Log, or existing saved workouts.
- A live 2026-07-16 audit confirmed both seeded templates and their 30 workouts / 102 entries are
  present. Template read policies are active, and `program_assignment_exercises` has managed-person
  CRUD policies. Managed-person SELECT/INSERT/UPDATE/DELETE policies were added to
  `program_assignments` on 2026-07-16, resolving the live `rls_enabled_no_policy` advisor warning for
  that table. Insert/update additionally require the selected programme to be a protected template.

Adaptive 12-week strength engine (implemented locally 2026-07-28):

- `Adaptive Strength 12-Week Block` is a protected, reusable 12-week / 36-session template using the
  existing programme assignment, Today offer, suggested-workout, unified logger, and canonical
  completed-session paths. It does not create a parallel workout log.
- Weekly cadence is Monday Bench Press + High Bar Squat, Wednesday Deadlift + Seated Dumbbell Press,
  and Friday speed Bench Press plus a disabled Weighted Pull-Up stream. The disabled stream is
  preserved in assignment state and can only be re-enabled explicitly; no rehabilitation movement is
  medically prescribed.
- Initial Training Max defaults are Bench Press 75 kg, High Bar Squat 65 kg, Deadlift 87.5 kg, Seated
  Dumbbell Press 20 kg per hand, and disabled Weighted Pull-Up +30 kg. Setup resolves the exact enabled
  Library exercise names and leaves existing Library add/edit flows unchanged.
- Workouts use lower/upper percentage ranges plus RPE caps. Bench reaches the heaviest ranges and may
  reach RPE 8.5; squat and deadlift remain conservative, never require the top of the range, and are
  explicitly cued against grinding. Week 12 reduces volume/intensity for deload and review.
- Assignment-owned `power`, `accessory`, and `pull` pools reference existing enabled Library rows.
  Today asks the user to choose or skip the relevant optional role before starting. The selected
  Library movement remains editable in the normal logger.
- Strength movements can now save optional `technique` (`good`, `acceptable`, `poor`) and `pain`
  (0-10) entry metrics alongside the existing set RPE. After a linked programme workout completes,
  the engine stores a per-lift review and sets the next adjustment: progress = planned lower end,
  repeat = -2.5 percentage points, regress = -5 percentage points. Missing review evidence holds
  rather than assuming readiness; poor technique, incomplete work, or pain 4+ regresses.
- `program_assignment_exercises` now stores enabled state, the next load adjustment, and the last
  decision. `program_workout_reviews` stores the evidence/outcome without rewriting completed sets.
  `program_assignment_exercise_pools` stores role-to-Library choices. Both new tables use managed-person
  RLS and authenticated CRUD grants.
- Completed assignments can generate a subsequent cycle while preserving exercise/pool choices.
  Training Maxes increase by 2.5 kg for Bench/Squat/Deadlift, 1 kg per hand for Seated Dumbbell Press,
  and do not increase Weighted Pull-Up automatically. The new assignment links back to the prior cycle.
- Applied migration: `supabase/migrations/20260728214855_adaptive_strength_programme_engine.sql`.
  The linked ledger records `adaptive_strength_programme_engine`; live verification found 36 workouts,
  144 entries, deadlift capped at 77.5%, squat capped at 82.5%, and heavy bench capped at 92.5%.
  Both new tables have RLS, managed-person policies, and authenticated CRUD grants. Post-migration
  advisors reported no new security issue; the existing `person_app_profiles` no-policy notice and
  leaked-password-protection warning remain unrelated. New indexes are initially reported unused,
  which is expected before assignments/reviews exist.
- Programme offers are schedule-gated: an active future assignment remains listed in Settings, while
  its next workout appears on Today only when the assignment start date plus the template's week/day
  offset is due in the user's local date. This preserves the intended Monday/Wednesday/Friday cadence
  and prevents Wednesday's session appearing immediately after Monday is completed.
- Main-lift offers calculate rest from the effective working percentage and carry it into Today and
  the unified logger: 120–150s below 70%, 150–180s from 70%, 180–210s from 80%, and 210–240s from
  87.5%. This is guidance, remains editable, and is stored through the logger's existing `rest_time`.
- Programme execution selects a specific active training location rather than only `home` or `gym`.
  Today remembers the normal logger's last named location, prefers it when every mapped main lift is
  available, and otherwise falls back to an available Gym then Home location. Starting the workout
  writes that exact `training_location_id`, and the logger restores the same location.
- Exact programme-location eligibility reuses the Library availability contract. Every main lift must
  be available at the chosen location, and optional power/accessory/pull pool choices are filtered
  live using `exercise_equipment_items` plus `training_location_equipment`. Changing location clears
  any stale optional selections so unavailable equipment cannot leak into the programme draft.

## App Behavior And Screens

### Navigation And Settings

The primary navigation is intentionally limited to four everyday destinations: Today, Log, Plan, and
Review. Review opens the existing Dashboard as its Overview and adds a compact section navigation for
Overview, Progress, and History; Weekly Review remains an Overview action and is treated as part of
the same Review section. Review stays visibly selected throughout those routes.

Settings sits beside Sign Out in the app header instead of occupying another primary-navigation
slot. The existing `/manage` URL remains stable, but the page title and interface now say Settings.
Settings links to Exercise Library, Training Methods, Programme Templates, Daily Rotation, Goals, and
Training Locations, and stays visibly selected throughout those routes. The landing page also
reserves clearly non-interactive planned homes for Preferences and People & Access; these
placeholders do not imply that the features are implemented.

Daily actions remain close to the training flow: Today still shows and completes the selected daily
practice, while Settings owns its rotation configuration. Goals are configured in Settings, but
future quick check-ins can still surface in Today or review views.

`/locations` manages person-owned `training_locations` rows and the reusable `equipment_items`
catalogue. It can add places, rename them, and archive or restore them. Each location has a searchable,
grouped equipment picker with select-all and clear controls; its card summarises the assigned kit.
The catalogue supports search, add, edit, archive, and restore, while circuit-matching groups keep the
data ready for location-aware exercise and Circuit Builder eligibility. Library exercises select one
or more items from this catalogue rather than storing freeform equipment. All selected items are
required at a location; bodyweight/no-equipment exercises use an empty selection and remain available
everywhere their Home/Gym/Both scope permits.
Archiving is non-destructive: inactive locations disappear from new workout selection while completed
sessions retain their location relationship and name. `Home` and `Gym` remain the two core planning
contexts, so the UI protects the last active location of each kind from archival and keeps an existing
core location's kind stable. `Other` locations are available in the unified logger without applying
Home/Gym exercise filtering. Both equipment tables use managed-person RLS; assignment policies also
require the location and item to belong to the same person.

`/programmes` reads the protected template rows from `programs`, `program_workouts`, and
`program_workout_entries`, lets the user compare Operator, Fighter, and Adaptive Strength cadence, and exposes an
expandable week-by-week prescription. Its assignment wizard selects a managed person, start date and
initial status, then maps every programme slot to a distinct enabled Library movement with its training
max. Active and paused assignments appear above the template browser and can be paused, resumed, or
archived. Templates remain read only. Pausing or archiving also archives any uncompleted linked
programme suggestion so it no longer appears as Ready.

The protected `JACKED Dumbbell Programme` is a direct 12-week template with 58 training/challenge
sessions and 288 movement entries. Corrective placeholders and the eight dedicated corrective
sessions are intentionally excluded. Every remaining entry stores a canonical Library `exercise_id`
and displays the Library name/casing; specialised movements remain distinct, including separate
Tripod Row and alternating Gorilla Row variations. Optional pull-up-bar substitutions are also linked
to their actual Library movements. JACKED sessions may start at any active Home or Gym location
because the source path itself governs equipment substitutions, while completed logs still retain the
canonical exercise relationship.

Programme methodologies are dispatched through `programs.method_type`. Shared programme structure,
assignment lifecycle, and slot mappings remain methodology-neutral; `src/lib/programme-methods.ts`
currently registers Percentage Strength and Adaptive 12-week Strength assignment fields while sharing
the percentage prescription builder. It calculates
working weights from the assignment training max and template intensity, rounds to the configured
increment, and uses the template's minimum/maximum set choice. A future methodology should add a
registry entry and its method-specific setup/prescription renderer, using additive configuration only
when the existing generic set, rep, load, duration, RPE, rest, and notes fields are insufficient.

### Dashboard

The dashboard reads from Supabase and shows weekly training, climbing, strength, monthly summaries, recent PRs, and long-term trend data.

Workout counts should count distinct workout days, not individual exercise rows. Logging multiple exercises on the same day should still count as one workout in summary stats.

Dashboard workout counts/details should include any completed non-climbing session with completed entries, regardless of `source_sheet`. This keeps manually sent Strength Block Builder sessions visible in the dashboard when they already appear in History.

The Dashboard climbing summary uses a trailing 30-day window for sessions, hours, and recorded problems/routes so it does not appear empty immediately after a calendar-month rollover. Its latest grade is the most recent non-empty recorded grade and remains independent of the latest climb, since time-only climbs may omit grade.

Clicking a day in the Dashboard `This Week` calendar opens a compact activity review whose fields follow each movement's Library tracking profile and recorded metrics. Weighted work shows sets, total reps, top load, and volume; reps-only work omits load; holds show attempts and hold times; duration, distance/time, conditioning, carries, mobility, power, and climbing each use their own relevant labels. The day total counts a session-level duration once rather than repeating it for every movement, and falls back to recorded entry durations when the session has no total.

The dashboard should remain focused. Weekly workout and weekly active-minute goals should stay visible. Do not reintroduce a bulky active-goals panel without a fresh decision.

The dashboard has a manual refresh button. Use this to force a fresh Supabase read without needing a browser hard refresh.

Dashboard links to a dedicated `/weekly-review` route without adding another permanent navigation
tab. The review treats Monday through Sunday as a week and, for the current week, compares only the
same elapsed days from the previous week. It summarizes completed sessions, active days, minutes,
exact segment-aware strength kg-volume, plan/programme adherence, activity and location mix, PRs, RPE
coverage, and cautiously worded recovery signals. It always produces three evidence-labelled next
actions. Historical weeks use the full seven-day span. The feature is read only and uses existing
sessions, entry sets and set segments, suggested workouts, programme links, locations, and PR data;
it does not introduce a new score, schema, or persistence model.

Dashboard presentation now uses three semantic accent families: primary lime for general training
and trends, amber for climbing/minutes/PR context, and rose for strength. Weekly workout and minute
goals use compact progress rings, the weekly snapshot uses a thicker labelled gradient bar, calendar
days use credited/climbing/rest dots with future days faded, monthly workout counts include relative
mini bars, and recent PR values render as compact pills.

### Log

The log screen supports:

- workout entries
- climbing entries from the dedicated `Climb` mode
- 1RM tests
- bodyweight logs

Climbing now has a dedicated `Climb` mode alongside Workout, 1RM, and PRs. It deliberately bypasses
the workout composer: there is no set editor, movement ordering, advanced-method section, completion
toggle, or review dialog. The compact form first selects an active training location that has the
canonical `Climbing wall` equipment item assigned, then offers four direct choices
(`Bouldering`, `Ropes`, `Kilter`, and `Mix`), friendly hours/minutes inputs, an optional
movement-aware problems/routes count, optional max grade and RPE, Kilter-only gradient, and collapsed
date/notes. A blank count saves `Time only`; entering a count saves `Problems / routes`. The screen
still writes through `addWorkoutSessionClient`, so it keeps canonical `duration_minutes` and the same
session/entry/metric contract consumed by Dashboard, History, Progress, and Goals. Climbing movements
whose requirements are not assigned to the selected location are disabled. Climb-only recent sessions
are excluded from the Workout composer so they cannot accidentally pick up workout sets or advanced
methods.

1RM logging uses Epley as the fixed/default estimate formula. The formula selector is intentionally hidden from the UI, but new rows still save `formula = 'Epley'` in `one_rm_tests`.

Legacy quick-log aggregate `Reps` mean total reps across all sets. Calculations that need reps per set use `ceil(total reps / sets)` for those historical single-row entries. New unified-logger entries store each set separately, so estimated 1RM, total reps, and mixed-load volume use the exact set rows.

Recent workout summaries on the log screen should display sets and reps as separate labels, for example `3 sets · 12 total reps`, because reps are total reps across all sets rather than reps per set.

The PR tab groups calisthenics/skill PRs by normalized skill name. For each skill, it should show at most one best hold and one best reps item, with progression and assistance details inside the same skill card rather than repeated cards such as multiple `Front Lever` or `Pistol Squat` rows caused by progression, assistance, casing, spacing, or punctuation differences.

Live Supabase library and logs were standardized on `Pistol Squat` instead of `Pistol Squats`.

Successful logs should show confirmation messages. Delete confirmations should use app dialogs, not browser-native popups.

After a workout/climb is saved, the Log form clears all fields back to a fresh blank state.

Before saving a workout or climb, the app checks for an existing same-date, same-movement entry in Supabase. If one exists, it shows an app dialog asking whether to save another anyway.

The Log tab now has one workout-session composer rather than separate `Quick log` and `Full workout` modes. It starts with one blank movement, so a one-movement entry is simply a workout with one movement. It begins with Home/Gym context, keeps session date/name/duration/intensity/RPE/notes inside an optional collapsed section, and uses a searchable movement picker without a separate type selection.

Meaningful workout edits are autosaved immediately to a versioned local browser draft scoped to the signed-in account. Refreshing, navigating away, or reopening the app restores the unfinished form, including its movements, sets, session details, location, and any link to a saved suggested workout. A newly started plan intentionally replaces an older local draft. The form shows the last autosave time and a prominent `Cancel workout` action beside the finish workflow; Today also offers `Cancel draft` next to Resume. Both routes use the same confirmation copy and clear only the local unfinished draft, never a completed workout. A successful Supabase session insert clears the local draft immediately; drafts themselves do not create partial database rows.

For standard set/reps movements, the unified logger records one `entry_sets` row per real set with its own weight, reps, and RPE. Selecting a movement now starts with a clean set and shows the most recent matching workout immediately above the editor, preferring history from the selected Home/Gym context when available. `Copy previous workout` copies that full set pattern, `Repeat last set` adds the current load/reps with blank RPE, and `Add blank set` adds an empty row. Weight and reps use larger mobile touch targets, while optional movement notes are collapsed. Legacy single-row aggregate entries remain readable and analytics distinguish them from newer multi-row set data.

Movement selection is grouped into account-scoped Quick log pins, local favourites, recent movements
for the chosen Home/Gym context, and the remaining filtered library. Logger search matches movement
names only; type, equipment, and notes do not influence results. When a name search matches an enabled
movement whose required equipment is not assigned to the selected location, the picker shows it in a
disabled `Not available at …` group rather than silently hiding it. The star beside a selected
movement toggles its favourite status. Movement cards can be moved up or down and the reordered entry
array is preserved by draft autosave. `Repeat a recent workout` groups existing recent entries by
session, prefers the chosen location, and loads the full movement order and targets into today's
draft; replacing a meaningful draft requires confirmation. These features reuse existing Supabase
history and do not add schema or RLS changes.

Finishing a workout is now a two-step action. `Review and finish` opens a summary of location, movement count, recorded sets, and each movement's work before the final Supabase write. A successfully completed workout stores an account-scoped local same-day pointer plus its form snapshot, so the Log screen can show `Today's workout is saved` after navigation or refresh and reopen it for correction. Corrections create the replacement session first, remove the original only after the replacement succeeds, and relink any completed suggested workout; if replacement or original deletion fails, the original remains intact. Correction state is also included in draft autosave so a refresh cannot accidentally turn an edit into a duplicate new session.

Training-location selection is saved on `sessions.training_location_id` and remembered locally for the next workout entry. History details show the saved location. The workout movement picker filters enabled exercises by both the selected person's `person_exercises.location_scope` and whether every structured equipment requirement is assigned to the exact selected location. Recent-workout templates are filtered through the same availability contract.

The live `Half-Kneeling Landmine Press` row added on 2026-07-27 is active and enabled for Noam with
Gym scope. It was initially unavailable because its required `Landmine` item was not assigned to any
active location; Landmine was assigned to The Font at 09:01 UTC and the live recheck then confirmed
the movement was eligible there. Training-location and equipment mutations invalidate both location
and Library queries so the logger reflects availability changes immediately on return.

### Today

The app now starts at `/`, which is a compact Today launch screen rather than redirecting straight to Log. Today prioritises an account-scoped unfinished draft, then shows saved Next Workouts, the latest completed Home and Gym sessions, an empty-workout action, and a link to Progress. Starting a saved plan accepts it and hands the editable targets to the unified logger. Repeating a recent session uses a short-lived local session ID so the logger can rebuild the full existing session template without flattening non-standard exercise fields. If a draft exists, Today protects it and asks the user to resume or discard it before starting another workout. A same-day completed snapshot links back to the existing review/edit flow in Log.

When no saved Next Workout exists, Today builds a normal-readiness Home or Gym recommendation with the same transparent history and progression rules as Plan. It filters movements by their Library location availability, uses explicit location history where available, explains any locationless-history fallback, shows the source pattern and each movement's proposed target/reason, and lets the user either start immediately or carry the selected location into Plan for readiness, basis, movement, and set editing. Starting immediately saves the recommendation as an accepted suggested workout before loading the unified logger, so normal completion linking remains intact.

Today also has a separate `Daily practice` card for small movements that should rotate independently of the main workout. `/rotation` manages the pool. Each item has a name, free-text daily target, cue, relative selection weight from 1–5, eligible weekdays, minimum repeat gap from 0–30 days, and active/paused state. The app makes a deterministic weighted pick from eligible items and persists one assignment per person/date, so refreshing does not change the movement. If every item is inside its repeat gap, it falls back to the eligible weekday pool rather than leaving the day empty. The Today card can mark the assignment done or undo it; completion does not create a workout session or affect training history.

An active programme adds a separate `Programme session` card to Today. This card is explicitly
optional and does not replace or suppress saved Next Workouts, recommendations, recent-workout repeat,
or empty logging. It previews the exact rounded sets/reps/load and only creates an accepted
`suggested_workout` after `Start programme session` is pressed. Home/Gym choices are limited to a
location shared by every mapped Library movement. Programme suggestions are deduplicated independently
from normal location-based plans, and creating a programme suggestion never archives another plan.
Programme setup only offers enabled Strength movements. Main Lift 1 is required for both Percentage
Strength templates; every later lift is optional, so an assignment can generate single-lift sessions.
Mapped optional lifts remain part of the prescription, while omitted optional lifts are skipped.
The unified logger remains fully editable. On successful completion,
`complete_suggested_workout(uuid, uuid)` atomically links the completed session and advances
`program_assignments.current_workout_index`; the final session marks the assignment complete. The RPC
is security-invoker, uses existing managed-person RLS, validates that the completed session belongs to
the same person, rejects an out-of-order template workout, and is idempotent for the same session.
Adaptive assignments then derive a non-destructive per-lift review from completed reps, maximum set
RPE, optional technique, and optional pain. Review failure never rolls back an already-saved workout;
it leaves the next prescription held at the conservative end until evidence is available.

### Daily rotation

`daily_rotation_items` stores the person-owned configurable pool. `daily_rotation_assignments` stores the selected item and optional completion timestamp for a date, with a unique `(person_id, assigned_date)` constraint. Both tables have RLS enabled, authenticated CRUD grants, and managed-person policies for all four operations. Assignment insert/update policies also require the referenced item to belong to the same person. The live migration and policy/grant audit were completed on 2026-07-14. Supabase security advisors reported no new daily-rotation issue; unrelated existing advisor notices remain.

Climbing:

- Type: `Climbing`
- Movements: `Bouldering Session`, `Ropes/Belay`, `Kilter`, `Mix`
- Field label: `Boulders/Routes`
- Intensity is included
- Gradient appears and saves only for `Kilter`; stale gradient values are cleared when a different climbing movement is selected or repeated
- Climbing saves normalise metric rows before inserting `entry_metrics` because Supabase/PostgREST batch inserts require consistent object keys. Blank optional metrics are filtered out. If a detail insert fails after the session is created, the app deletes the partially created session so future duplicate checks are not blocked by half-saved data.
- Normal workout saves should use the same cleanup behavior after creating the session: if entry, set, or metric inserts fail, delete the partially created session.
- The Log screen movement picker respects both `person_exercises.is_enabled` and `person_exercises.location_scope` for the current person and filters immediately after Home or Gym is selected.

Flexible metric profiles:

- Weighted/reps movements use sets/reps/weight as appropriate.
- Carries use rounds/distance/time/load.
- Static holds and grip hangs use attempts/hold/feel/progression or grip style.
- Mobility/Flexibility positions use Distance (cm), Hold (sec), Feel (1-5).
- Time-based Run/Class/Other movements use minutes/distance/feel, with Class also showing Intensity.
- Conditioning includes former power movements and uses movement-appropriate fields.

Recent workout summaries should show logged weight with `kg` so a bare number is not ambiguous.

Dashboard same-week workout detail should display entered set count from `entry_sets.set_number`, not the number of aggregate `entry_sets` rows.

### Library

The per-movement `Quick log` switch pins an enabled movement to the first `Quick logging` group in
the workout movement picker. It does not bypass location/equipment availability, change logging
fields, or create a workout.

Every Settings subsection now includes a consistent back link to the Settings hub. Data Quality runs
its live audit whenever the screen is opened, retains the last result while refreshing, and also has
an explicit `Refresh audit` action. It does not run on a background interval or schedule. Rows with a
narrow, validated repair show a Repair action; higher-risk categories remain review-only. Repairs
are applied immediately through `public.apply_data_quality_fix`, with private rollback snapshots and
public audit events saved in the same transaction. Setless Yoga/Climbing entries with complete
positive duration are valid even when RPE is omitted; redundant no-dose sets are shown as
high-confidence audited repairs when their RPE can be preserved. The missing-metadata audit is
movement-profile aware: it only requires duration for time-led, duration-only, and climbing entries,
while overall duration and final RPE remain optional for strength, skills, mixed, and other workouts.
In a multi-entry workout, the overall session duration is not treated as every entry's duration.

The library reads from Supabase. It supports:

- master movement list
- add/edit/hide movements
- a type-first new movement dialog with fields/defaults that adapt to the selected type and mirror the logging screen profiles
- per-person enable/disable selections
- per-person Home, Gym, or Both availability, editable inline on each movement
- an All/Home/Gym library filter that includes Both movements in either location view
- a searchable, non-freeform equipment multi-select backed by the selected person's location equipment catalogue
- computed location availability that requires every selected equipment item to exist at a location
- exercise history/details
- a `Show inactive` toggle for admin review of hidden/retired movements
- a circuit-status filter plus structured circuit metadata on every movement: Preferred/Available/
  Excluded suitability, primary pattern, difficulty, impact, default dose unit/range, and per-side dose

History tiles in the library were made visually distinct from exercise tiles.

Filtered Library views show their movement count. Movement cards use colour-coded type and focus
chips, while edit/delete controls stay visible on touch layouts and become hover/focus actions on
larger screens so the always-used location, enable, and history controls remain accessible.

Circuit metadata is stored directly on `exercises` so Library edits remain atomic with the movement
record and stable exercise identity. The 2026-07-22 migration seeds all existing rows conservatively:
aggregate sessions, classes, climbing sessions, and already-composed workouts are excluded; common
atomic circuit movements are preferred; all remaining atomic movements are available. The future
generator must filter by per-person enabled/location scope first, then use these structured fields for
balance and dosing instead of relying on free-text focus values or movement-name guesses. Equipment
eligibility comes from `exercise_equipment_items` and exact per-location assignments; the legacy
`exercises.equipment` string is display-only.

### Goals

Goals read/write Supabase. The Goals tab has a lightweight checklist flow:

- active, paused, completed, and archived status views
- current-week/month/quarter/year check-in counts and progress for consistency/general goals
- period grouping labelled This week, This month, This quarter, This year, and Long-term
- structured goal creation for consistency, performance, duration, and milestone goals
- exercise links whose measurement defaults follow the Library movement tracking profile
- direct links from exercise goals into the matching exercise on Progress
- automatic current-period progress for completed sessions, active days, and active minutes
- automatic exercise-history progress for top load, estimated 1RM, reps, hold time, duration,
  distance, rounds, height, and completed climbing problems
- best-performance dates and automatic/manual source labels on each progress card
- starting-value-aware progress bars for performance and duration goals
- an explicit Mark complete action when measured progress reaches the target; goal status is never
  changed silently
- mark active goals off for today
- show recent check-ins
- remove mistaken check-ins
- archive or pause goals without deleting them permanently

Goal cards use their existing real Supabase-backed progress bars. Their icon treatment is also
period-aware: weekly goals use primary lime, monthly goals amber, quarter/year goals violet, and
long-term/static goals stay muted. Period headings remain human-readable and capitalized.

Check-ins are stored in `goal_checkins`.

Existing imported goals remain `goal_type = 'legacy'` and retain their original free-text
target/metric fields and manual check-in behavior. New structured goals also mirror their numeric
target and unit into the legacy `target` and `metric` columns so Dashboard weekly-workout/minute goal
parsing remains compatible.

Automatic consistency progress reads completed sessions that contain at least one completed entry.
Session minutes prefer the saved session duration, then entry duration metrics, then timed-set
seconds. Exercise goals reuse the same enriched exercise history as Progress and evaluate the best
matching single-session result inside the goal's current week/month/quarter/year, or across all
history for long-term goals. A configured starting value changes the progress-bar baseline but does
not replace the measured current value. Reaching a target exposes Mark complete but does not
silently update the goal lifecycle.

Migration `20260716072606_add_structured_goals` was applied to the shared train n track project on
2026-07-16 through a linked single-file SQL execution because the checkout's older migration history
does not align one-to-one with the live history. The exact migration version was then recorded as
applied. Verification confirmed all eight columns, four constraints, the partial exercise index,
five preserved active legacy goals, enabled RLS, and authenticated table grants. Database advisors
reported no new schema issue; the existing leaked-password-protection Auth warning remains.

### Progress

The top-level Progress workspace is designed to be especially useful on larger screens while retaining a stacked mobile layout. It includes:

- a searchable exercise selector that starts with Bench Press when available
- exercise choices limited to movements that occur in the signed-in profile's completed Workout Log history; stable exercise IDs are preferred and normalized names retain legacy name-only entries
- exercise choices filtered by the selected All/Home/Gym view using per-person location availability
- 4, 8, 12, and 26-week plus all-time periods
- All, Home, and Gym location filters
- session count, top working weight, best estimated 1RM, and average weekly volume summaries
- comparisons against the previous equivalent period
- separate aligned performance and weekly-volume charts so unlike units are not mixed on one axis
- a cautious recovery/progression signal based on performance and volume changes
- exact recent set history, with older single-row aggregate logs explicitly labelled as totals
- a mobile-first next-decision card before the charts, with exact supporting evidence
- planned-versus-actual cards for completed suggested workouts linked through `completed_session_id`
- full-workout drill-down from chart points, exact-history rows, and linked plan comparisons

Exercise history now groups by session rather than only by date and retains each set's weight, reps, RPE, completion state, and saved training location. This enriched history remains shared with the Library exercise detail view.

The Progress decision layer is deliberately cautious and follows Noam's five-rep progression preference. Latest working sets below 5 reps recommend keeping the load and building reps. Sets at 5+ recommend progressing only when every comparable working set also has RPE 8 or below; high effort or missing RPE recommends holding the load. Lower period performance combined with at least 10% more weekly volume, or repeated RPE 9+ sessions alongside a recent performance decline, recommends considering lighter work. Non-weighted or sparse histories remain baseline/continue messages rather than receiving invented load advice. Every result shows the latest set evidence, latest effort evidence, and available period comparison.

Plan-versus-actual comparisons read only completed `suggested_workouts` with a non-null `completed_session_id`, then pair the selected exercise's `suggested_workout_sets` with the linked session's real `entry_sets`. They classify prescribed work as `met`, `exceeded`, `partial`, or `missed`, show the exact planned and actual sets, and calculate weighted-volume variance when both sides have load and reps. Exercise ID is preferred when present, with normalized name matching retained because current suggested entries can be name-only. The Progress period and Home/Gym controls also filter these comparisons. As of 2026-07-13 there are no completed linked suggestions yet, so the authenticated app correctly shows an explanatory empty state until the first recommendation is started and finished.

Selecting a performance-chart point, exact-history row, or linked plan comparison opens the same responsive session-detail dialog. The detail query is scoped to the signed-in person's `person_id` before returning session metadata, every movement, exact sets, saved metrics, and notes. This keeps the user in the Progress decision workspace while exposing the original evidence. The authenticated local preview was verified against the 13 July Bench Press session, including its Deadlift and Stretch Session entries.

### Plan

The top-level Plan workspace builds an editable next-workout draft either from recent completed
Workout Log history or from the movement Library's Circuit Builder:

- A `Next 7 days` overview sits above the workout builder. On mobile it is a horizontally scrollable day strip; on larger screens all seven days align in one row.
- Expected Home and Gym weekdays come only from distinct, explicitly location-labelled training days in the previous eight weeks. The UI shows the number of source days and low/medium/high confidence; it does not assign a Home cadence when no Home-labelled history exists.
- Separate Home and Gym cards show the next learned repeat or alternating rotation and its movement list. Their action scrolls directly to the existing editable workout builder with the chosen location selected.
- The weekly cards reuse the normal next-workout suggestion, so `Due to progress` appears only when the same five-rep plus comfortable-RPE rule would increase load. `Watch fatigue` appears only after at least two of the latest three matching exercise logs record RPE 9+.
- Authenticated preview verification on 2026-07-13 showed the completed Gym workout on Today, one expected Gym day with low confidence from one labelled source day, no invented Home cadence, and working Home/Gym card actions that switch the editable builder's location.
- A separate profile-scoped session read classifies non-strength load as Climbing, Running, Class, Sport/conditioning, or Recovery/mobility. Mixed sessions containing strength work are not misclassified as recovery merely because they also contain stretching or mobility.
- Other-load patterns use distinct dates from the previous eight weeks. At least two source days are required before an activity is automatically placed into the coming week; a one-off remains visible as `not scheduled`.
- Each day has an `Adjust` dialog for Home, Gym, climbing, running, class, sport/conditioning, and recovery. Adjustments are saved in local storage using the signed-in auth user ID plus seven-day start date, and `Use inferred day` removes the override. Completed items remain separate and cannot be rewritten by planning.
- Authenticated verification found Climbing and Recovery at two inferred days per week with high confidence, while the single Class and Sport/conditioning records stayed unscheduled. A Friday Run + Class adjustment survived reload and was then reset to the inferred open day.
- A `Recovery decision` card combines the last 14 days of strength and other training load with the preceding 14 days, counts distinct RPE 9+ days, detects a latest high-effort estimated-performance drop of at least 5% against the prior two comparable exercise dates, and checks the editable coming week for a load spike. It always shows the exact evidence rather than hiding the rules behind a score.
- A single warning can set only the next workout to `Tired`. Stronger repeated-hard-week evidence can apply a full account/week-local deload mode, which keeps the planned training days but gives every strength suggestion one fewer set and about 10% less load until the user returns to normal.
- The authenticated local preview showed `No deload signal yet`: 15.3 recent load points versus 14 previously, no RPE 9+ days, no exercise-level decline, and only 8% RPE coverage. Its `Use lighter next workout` action correctly selected the Tired targets without changing workout history.
- Home and Gym are analysed separately when explicit location history exists.
- Movements excluded from the selected location by Home/Gym/Both scope or missing required equipment are also excluded from suggestions.
- If the selected location has no labelled history yet, the app clearly falls back to older locationless logs instead of pretending those sessions are known to be Home or Gym.
- Legacy separate movement sessions are grouped back into training days so older history can still form a workout pattern.
- If the last three matching training days clearly resemble an A/B/A rotation, the planner suggests the B pattern next; otherwise it repeats the most recent matching training day.
- `Based on` keeps that automatic recommendation as the default but also lets the user choose one of the six most recent matching Home/Gym training days. The choices show their date and movements, scroll horizontally on mobile, and form a compact grid on larger screens.
- Choosing a historical day rebuilds the suggestion from that day while retaining the same readiness and progression rules; switching Home/Gym resets the choice to Recommended.
- `Normal`, `Fresh`, and `Tired` readiness options recalculate every movement.
- The builder can switch between `From history` and `Circuit Builder` without creating a separate
  workout type or persistence flow.
- Circuit Builder asks for 10-45 minutes, Home/Gym, readiness, balanced/upper/lower/core/
  conditioning/mobility focus, gentle/moderate/hard intensity, mixed/rep-led/time-led format,
  available equipment, high-impact/advanced exclusions, and named movements to avoid.
- Circuit generation is deterministic for the same brief and Library state. It filters per-person
  enabled movements by Library location first, then applies structured suitability, dose mode,
  difficulty, impact, structured equipment groups, and exclusions. Selection and dose do not infer
  suitability or equipment from movement names.
- The generator favours preferred movements and the requested focus while penalising repeated
  movement patterns. It calculates a movement count, per-movement dose, rounds, rest between
  movements, rest between rounds, and an estimated total duration, with warnings when the available
  catalogue cannot closely fill the requested time.
- Every generated movement shows its reps, seconds, metres, or rounds and a visible selection reason.
  Tired readiness forces gentle filtering/doses; non-hard circuits exclude high-impact movements by
  default.
- The generated preview is fully editable before persistence. Each movement can be locked against
  replacement/removal, swapped from a ranked list that still obeys the current brief, or moved earlier
  and later with touch-friendly arrow controls. Set/dose fields remain directly editable.
- `Regenerate unlocked` deliberately seeks alternatives for every unlocked slot while keeping locked
  movements in their current positions and preserving any edits made to those locked cards. If the
  strict alternative pool is too small it falls back to a deterministic variation without dropping
  the locks. `Reset` restores the latest generated/swapped baseline and clears locks.
- Preview order remains the order stored in the Circuit method block. The method snapshot also records
  the deterministic generation variation and locked-movement count; no separate circuit table or
  persistence path is introduced.
- A generated circuit is saved or started through the existing suggested-workout contract and an
  enabled system `Circuit` method block. Starting it restores timed movement sets in the unified
  logger instead of flattening them into aggregate duration fields. Completion therefore counts as a
  normal workout and remains linked to History and Progress.
- The authenticated end-to-end audit on 2026-07-22 covered Home/Gym generation, rep-led/time-led/
  mixed briefs, equipment filtering, exclusions, lock/swap/regenerate/reorder, Save for later, Load,
  direct Start, completion, History, Progress, and recent-workout repeat. Audit fixes keep generated
  rounds/rest metadata consistent in both method columns and JSON, preserve edited timed intervals as
  set rows, describe cardio work as intervals/time rather than attempts/holds, preserve movement order
  on Today, and clear a stale local completion marker when its server session no longer exists.
- Live Library equipment metadata now marks 1-Arm Hang and Hanging Leg Raise as Pull-up bar movements
  and Weighted Pull-Up as Pull-up bar / Added weight. The Home bodyweight-only audit consequently
  reports two genuinely eligible legacy movements instead of silently admitting those bar exercises.
- `20260722221739_expand_strength_conditioning_catalogue.sql` then adds 95 non-duplicate atomic
  movements: 55 Strength and 40 Conditioning. Fifty are enabled for both Home and Gym and 45 are
  Gym-scoped. Every row has a canonical tracking mode and explicit circuit suitability, pattern,
  difficulty, impact, dose range, and per-side flag. This expands the live no-equipment circuit pool to
  28 movements; authenticated Library and Home bodyweight-circuit checks confirmed the new rows and a
  balanced generated circuit using Bodyweight Squat, Diamond Push-Up, Bear Crawl, Single-Leg Glute
  Bridge, and V-Up.
- `20260723063232_add_trx_ring_exercises.sql` adds 36 Gym-scoped suspension movements: 18 TRX
  exercises and 18 gymnastic-ring exercises across push, pull, lower-body, core, grip, hold, and skill
  patterns. The rows use canonical tracking modes, suggested prescriptions, coaching notes, and
  explicit circuit metadata; every active person receives an enabled `person_exercises` row.
- `20260723123014_add_kettlebell_dumbbell_exercises.sql` adds 15 kettlebell and 15 dumbbell movements
  across squat, hinge, lunge, push, pull, carry, core, full-body, and direct arm work. All 30 use
  canonical weighted/carry tracking, explicit circuit metadata, Both-scoped enabled person rows, and
  exact Kettlebell or Dumbbell requirements; Chest-Supported Dumbbell Row and Dumbbell Hip Thrust
  additionally require a Bench. Deadlift is now consistently Barbell-only in both its display text
  and structured equipment requirement. The live audit confirmed all 30 active rows, 30 enabled
  person rows, 32 exact equipment links, and matching local/remote migration history.
- Below 5 reps, weighted work keeps the load and adds one rep per set up to 5.
- Comfortable 5+ rep sets require a logged RPE of 8 or below before `Normal` moves load up 2.5 kg and resets the target to 3 reps. `Fresh` allows that small move without the RPE confirmation; `Tired` removes one set and reduces load by about 10%.
- Every movement shows the source date and a plain-language reason. Suggested sets remain editable and movements can be removed.
- `Save for later` persists the editable plan to Supabase. One current Home plan and one current Gym plan can coexist; saving a newer plan archives the older current plan for that location.
- `Start this workout` persists the plan as accepted, then opens the workout logger with location, movements, and sets prefilled through a short-lived browser handoff.
- The workout logger shows saved plans in a `Next workout` area with Load and Skip actions. Loading keeps every target editable.
- Saving a workout that came from a plan marks the plan completed and links it to the newly created session through `completed_session_id`.

### History

Top-level History tab includes:

- Week / Month / Quarter / Year controls
- previous/next period navigation
- filters for All, Workouts, Climb, 1RM, Bodyweight
- summary tiles
- entries grouped by date
- click/tap detail dialog
- delete from the detail dialog for session-backed workout/climb entries, including Strength Block Builder sessions

History workout counts should also count same-day workout exercises as one workout in the summary.

History detail notes combine movement-level and session-level notes, but exact duplicate note text should be shown once. Single-exercise logs currently save the same note to both places, so the timeline mapper dedupes before rendering the detail dialog.

### Training Methods

The top-level Methods settings screen starts Phase 5 advanced-method support:

- `training_methods` stores protected system definitions and person-owned custom methods with stable UUIDs, one of three families (`exercise_group`, `set_method`, or `timed_density`), a description, and structured JSON defaults.
- `person_training_methods` stores account/person-scoped visibility and future per-person default overrides without mutating the system definition.
- Seventeen system methods are seeded: supersets, tri-sets, giant sets, circuits, jump sets, PHA, complex training, drop/strip sets, clusters, rest-pause, rep targeting, partial reps, eccentrics, pyramid, negatives, EDT, and Tabata.
- System definitions cannot be edited or deleted, but can be hidden or duplicated into an editable personal copy. Custom methods support create, edit, duplicate, deactivate/reactivate, and permanent deletion while they are not yet referenced by logged training.
- RLS reuses `app_private.person_is_accessible(person_id)`. System rows are readable by authenticated users; custom definitions and preferences are limited to accessible people. Both tables have explicit authenticated Data API grants and four CRUD policies.
- Live verification originally found 7 exercise-group, 5 set-method, and 2 timed/density system rows, RLS enabled, explicit select grants, and four policies on each table. The 2026-07-13 method-library update added Eccentrics, Pyramid, and Negatives as enabled set methods, taking the live system library to 17 rows (7 exercise-group, 8 set-method, and 2 timed/density). The Supabase advisor identified one missing foreign-key index, which was added. Existing unrelated advisor notices remain unchanged.
- The local preview reached the new route, but its prior auth session had expired before browser CRUD verification; the page is left ready for sign-in.
- `session_method_blocks` stores the method snapshot, ordered block position, rounds, two rest values, and structured configuration for a completed session. `session_method_block_entries` links the block to its underlying `session_entries` in movement order. Both tables cascade with the session, retain the method definition by foreign key, use explicit authenticated grants, and enforce accessible-person/session consistency through RLS.
- The unified full-workout composer can add, edit, and remove ordered exercise-group blocks from the enabled Methods library. Supersets and tri-sets require exactly two or three movements; other group methods use their configured minimum. A movement belongs to at most one block in this first pass, and moving or deleting exercises updates the block safely.
- The logger now makes the dependency order explicit: first add movements and base sets, then optionally add advanced methods. The second step separates across-movement group/timed methods from within-set methods, whose picker remains attached to the affected set. Creating a block chooses a compatible default from the current movement count: one movement starts with Tabata, two movements start with Superset, and larger workouts use the first compatible enabled definition rather than opening on an impossible method.
- Eccentrics, Pyramid, and Negatives are system set methods available from the within-set picker. Their logged efforts use method-specific wording while retaining the same editable load, reps, RPE, rest, and range fields as other segmented methods.
- Stable client-side movement IDs keep group membership intact while drafting, reordering, and applying same-day corrections. The normal exercise set rows remain unchanged, so existing volume and progress analytics continue to count the underlying work. Saving adds the method block only after its movement entries exist, and rolls back the whole session on any partial failure.
- The finish review labels grouped movements, and completed-session detail shows each method with its ordered exercises, rounds, and rest. Repeating a server-loaded recent session now reconstructs its prior exercise-group and timed blocks, ordered membership, timing/rest configuration, and set-method segments; draft and same-day correction flows preserve them too.
- A live authenticated-role database test saved a temporary Superset with two ordered member entries, read both members through RLS, then deleted the session and confirmed cascade cleanup. The preview session expired again before the new composer could be exercised through the UI, so `/log` is left ready for sign-in.
- `entry_set_segments` adds ordered within-set work without flattening variable loads into one `entry_sets` row. Each row snapshots the method name and definition ID plus load, reps, RPE, rest-after seconds, range of motion, and structured config. It cascades with its parent set, protects referenced method definitions, has explicit authenticated select/insert grants, and applies accessible-session RLS on both operations.
- Rep-targeting sets expose live completed-versus-target feedback without requiring the target to be reached before saving. Deliberate partial-rep sets let the main effort and each added effort record full or partial range independently.
- Progress counts partial reps and their load in workload volume, but deliberately excludes partial-range segments from maximum working weight and estimated-1RM signals. Timeline and session detail still identify the partial work.
- `20260713173500_tighten_entry_set_segment_grants.sql` removes inherited authenticated privileges from `entry_set_segments` and restores only `select` and `insert`, matching its two RLS policies. A live authenticated-role smoke test verified rep-target and partial segments through RLS, checked their aggregate workload/full-range signals, and removed all temporary rows.
- Timed/density methods reuse `session_method_blocks` rather than creating a parallel workout model. EDT defaults to a two-movement 15-minute block; Tabata defaults to one movement, eight 20s/10s rounds. Planned duration, work/rest intervals, planned rounds, and optional completed rounds are explicit columns, while underlying movement sets and reps remain the workload source.
- `20260713173600_add_timed_density_block_fields.sql` adds the timed fields, limits completed rounds to the planned total when one exists, checks that the selected method definition has the same family as the block, and tightens both method-block tables to authenticated `select`/`insert`. A live authenticated-role smoke test inserted and read a one-movement Tabata block, verified all timing fields, and cleaned up every temporary row.
- A loaded set now offers `Add drop / strip set`. The first segment is the normal set row; each subsequent drop gets a thumb-friendly card with load, reps, RPE, rest, and full/partial range controls. The next weight is suggested from the method's configured percentage drop, but every value remains editable. Removing the final drop returns the set to a normal straight set.
- Draft normalization, repeat-last-set, same-day correction, and recent-workout copies preserve segment configuration. The finish summary includes drop-segment reps and volume, session detail shows the complete ordered sequence, and the History/Progress mapper replaces the parent with its segments for reps, maximum load, estimated 1RM, and volume so work is not double counted.
- A live authenticated-role test inserted an 80 kg x 8 segment and a 68 kg x 10 drop, then read 2 segments, 18 reps, and 1,320 kg volume through RLS. Deleting the temporary session cascaded to all segments and left no verification rows. The local preview remains signed out, so mobile browser interaction is still awaiting the next sign-in.
- The same editor now supports enabled Cluster set and Rest-pause definitions. The picker chooses the method per ordinary set: clusters keep the main load and prefill `reps_per_segment`, while rest-pause efforts keep the load and configured short rest but leave reps editable. Labels change to Cluster or Effort, rather than presenting every segment as a drop.
- Custom set methods remain selectable and Methods settings now expose `reps_per_segment` alongside segment count, percentage drop, target reps, and short rest. The saved config snapshots `system_key` when available, so drafts and recent-workout copies preserve method-specific behaviour without another schema change.
- Finishing is blocked only when an attached set method has missing load or reps on its main/extra segments, with a visible explanation. Review counts exercise-group blocks and set-level methods together. This also corrects the drop editor's numbering: the main set is segment 1 and the first added drop/cluster/effort is segment 2.
- A live authenticated-role test saved three Cluster segments and three Rest-pause segments through the existing RLS policy. Each method returned 6 reps and 480 kg volume, and deleting the temporary session left no verification rows. The reloaded local preview is still signed out, so UI interaction remains pending.
- `suggested_workout_method_blocks` and `suggested_workout_method_block_entries` carry exercise-group and
  timed/density methods through the history recommendation, saved-plan, Today, and unified-logger path.
  A recommendation only preserves a method from its selected source session when every member movement
  is present in the proposed workout. The Plan screen exposes the carried block and allows removal before
  saving. Tired recommendations deliberately leave advanced blocks off; they are not auto-added when the
  source session did not contain one.
- Progress derives set-method use from `entry_set_segments` and exercise-group/timed use from
  `session_method_block_entries`. It offers All, Straight sets, and one filter per method actually used
  for the selected exercise. The filter applies consistently to the recommendation, statistics,
  performance/volume charts, linked plan comparisons, and exact history. Session rows show method
  badges, and the method comparison summarizes session count, average volume, and best performance for
  each method in the selected period/location. The underlying exercise sets and segments remain the
  only workload source.
- An authenticated browser smoke test used a temporary Bench Press entry with Drop / strip set segments
  inside a Superset. Progress showed both filters and badges, calculated 1,160 kg from the two segments,
  and reduced the full workspace to the one matching session when Superset was selected. The temporary
  session, segments, and block were then deleted with zero remaining rows.
- `suggested_workout_set_segments` preserves within-exercise method prescriptions in saved plans. It
  stores the method snapshot and ordered load, reps, RPE, short rest, range-of-motion, and configuration
  for each planned set segment. The table cascades with its parent set, uses accessible-person RLS, and
  grants authenticated users only `select` and `insert`; update and delete remain unavailable through
  the Data API.
- Saved-plan reads reconstruct set methods and their segments in the unified logger. Recommendations
  preserve them only when the source set pattern is repeated exactly; progression and tired/deload
  changes omit them. Server-loaded recent repeats reconstruct group/timed blocks and set methods,
  including the one-set case that previously risked being flattened into aggregate reps.
- Planned-versus-completed review now compares method adherence independently from set adherence.
  Progress labels the method result as matched, changed, omitted, added, or straight sets and shows the
  planned and actual method names.
- Empty or non-rep source work no longer becomes an invented `1 rep` target in Today or Plan. Progress
  also preserves fractional loads in headline statistics, so a 72.5 kg top set is no longer rounded to
  73 kg while exact history still says 72.5 kg.
- A live authenticated browser smoke test saved and loaded a temporary Gym plan containing Bench Press
  with Drop / strip set segments inside a Superset. The logger restored both methods, and repeating the
  completed server-loaded workout retained the same block and the 70 kg x 8 plus 60 kg x 10 drop
  sequence. Progress reported `Method matched` and displayed both planned and actual method names. The
  live table returned two segments through RLS with authenticated `select`/`insert` but no
  `update`/`delete`; all temporary plan/session rows and their segments were then removed.
- Phase 5 is complete. The first Phase 6 slice now defines and exposes one workout lifecycle across
  Today, Plan, Log, and History: Planned, Ready, In progress, Completed, Skipped, and Archived. Plans
  and completed sessions remain in Supabase, while In progress truthfully reflects the account-scoped
  browser draft on the current device. Plan includes recent lifecycle activity, and deleting a linked
  completed session archives its plan first so completed plans cannot be left without a session.
- `src/lib/database.types.ts` contains types generated from the live Supabase schema on 2026-07-14.
- People & Access is intentionally deferred as of 2026-07-14 because Noam is currently the only user.
  Do not build multi-user administration until a second user is actually being prepared.
- The Phase 6 climbing-controls audit is complete. The unified logger now owns the specialist climbing
  fields, uses guarded whole minutes as the canonical duration, keeps problem/route counts aligned with
  tracking mode, scopes gradient to Kilter, and reconstructs legacy `hours` rows as minutes. The next
  active product item is the Library inactive-item audit.

## Key Files

- `src/components/admin-shell.tsx`: main shell, navigation, build label, sign out.
- `src/components/exercise-detail.tsx`: exercise history/detail visualization.
- `src/components/session-detail-dialog.tsx`: shared responsive full-session drill-down used by Progress.
- `src/components/weekly-plan-overview.tsx`: responsive next-seven-days strip, editable daily load, and Home/Gym pattern/signal cards.
- `src/components/weekly-recovery-card.tsx`: explainable continue/lighter/deload status and week-mode controls.
- `src/components/supabase-auth-gate.tsx`: email/password auth gate.
- `src/lib/build-info.ts`: build/commit label support.
- `src/lib/date.ts`: date helpers.
- `src/lib/movement-metrics.ts`: movement-to-metric-profile rules for logging fields.
- `src/lib/planned-actual.ts`: pure planned-set versus actual-set comparison and status rules.
- `src/lib/progress-decision.ts`: explainable exercise-level continue/progress/hold/lighter decision rules.
- `src/lib/circuit-metadata.ts`: circuit profile enums, labels, dose defaults, and display helpers.
- `src/lib/circuit-generator.ts`: deterministic circuit eligibility, pattern balance, dosing,
  duration/round budgeting, and explainable selection results.
- `src/lib/supabase-public.ts`: Supabase Auth/session and REST helpers.
- `src/lib/supabase-daily-rotation.browser.ts`: daily rotation CRUD, eligible-day/repeat-gap filtering, stable weighted selection, assignment persistence, and completion toggling.
- `src/lib/supabase-people.browser.ts`: current person/profile helpers.
- `src/lib/supabase-dashboard.browser.ts`: dashboard data loading and aggregation.
- `src/lib/supabase-weekly-review.browser.ts`: read-only weekly comparison, plan adherence, PR, recovery-signal, and next-action aggregation.
- `src/lib/supabase-log.browser.ts`: workout/climbing/1RM/bodyweight log data functions.
- `src/lib/supabase-plans.browser.ts`: save/load/status/completion helpers for persistent workout plans.
- `src/lib/supabase-weekly-load.browser.ts`: profile-scoped non-strength session classification for weekly load inference.
- `src/lib/workout-plan.ts`: transparent history grouping, pattern detection, progression rules,
  tracking-mode-aware targets, backward-compatible plan-draft validation, and Today-to-Plan location
  handoff.
- `src/lib/weekly-plan.ts`: pure expected-day, confidence, rotation, progression, repeated-high-effort, other-load, and adjustment-validation logic for the weekly Plan overview.
- `src/lib/weekly-recovery.ts`: pure combined-load, effort, performance-decline, and deload-decision rules.
- `src/lib/supabase-training-methods.browser.ts`: profile-scoped system/custom training-method reads and settings CRUD.
- `src/lib/supabase-library.browser.ts`: library and person exercise selection data functions.
- `src/lib/supabase-goals.browser.ts`: goals and check-ins data functions.
- `src/lib/supabase-history.browser.ts`: exercise history with method attribution, completed-log exercise keys, and linked planned-versus-actual reads used by Progress.
- `src/lib/supabase-session-detail.browser.ts`: profile-scoped session, movement, set, metric, and notes detail read.
- `src/lib/workout-local-state.ts`: account-scoped draft/favourite/completed keys and compact Today summaries.
- `src/lib/supabase-timeline.browser.ts`: combined History tab data.
- `src/routes/index.tsx`: compact Today startup and workout launch route.
- `src/routes/rotation.tsx`: daily rotation item management and per-item selection settings.
- `src/routes/dashboard.tsx`: dashboard route at `/dashboard`.
- `src/routes/weekly-review.tsx`: weekly training review and evidence-backed next actions at `/weekly-review`.
- `src/routes/log.tsx`: log screen route.
- `src/routes/plan.tsx`: next-workout planner, readiness choices, editable suggested sets, and
  tracking-mode-specific duration, hold, distance, rounds, carry, mobility, and power targets.
- `src/routes/methods.tsx`: advanced training-method settings library, family filters, defaults, visibility, duplication, and custom CRUD.
- `src/routes/progress.tsx`: exercise-specific progress analysis, charts, period/location filters, and set history.
- `src/routes/-workout-form.tsx`: shared workout/climbing log form and metric-field UI.
- `src/routes/library.tsx`: library route.
- `src/routes/goals.tsx`: goals route.
- `src/routes/history.tsx`: history route.
- `src/routes/__root.tsx`: root route and app metadata.
- `src/routeTree.gen.ts`: generated TanStack route tree; builds update it automatically.
- `public/favicon.ico`, `public/apple-touch-icon.png`, `public/app-icon-192.png`, `public/app-icon-512.png`, `public/manifest.webmanifest`: browser and mobile home-screen icon files. Current icon is the dark rounded-square flame inside a colourful ring. Keep these local rather than relying on Lovable-hosted `__l5e` asset URLs.
- `vite.config.ts`: Lovable/TanStack Vite config.
- `package.json`: scripts and dependencies.
- `supabase/schema.sql`: schema/policy snapshot.
- `supabase/migrations/20260713100036_add_training_locations.sql`: applied and tracked training-location migration.
- `supabase/migrations/20260722222504_add_training_location_equipment.sql`: applied and tracked equipment catalogue and per-location availability migration.
- `supabase/migrations/20260713105054_add_exercise_location_scope.sql`: applied and tracked per-person Home/Gym/Both exercise availability.
- `supabase/migrations/20260713110640_add_persistent_workout_suggestions.sql`: applied and tracked persistent workout plan entries/sets, session link, indexes, grants, and RLS.
- `supabase/migrations/20260713142913_add_training_methods.sql`: applied and tracked training-method definitions, per-person settings, system seed data, indexes, grants, and RLS.
- `supabase/migrations/20260713212133_add_eccentrics_pyramid_negatives_methods.sql`: adds Eccentrics, Pyramid, and Negatives as idempotent system set-method definitions.
- `supabase/migrations/20260714061929_normalize_exercise_tracking_modes.sql`: normalizes existing exercise metrics into the eleven stable tracking-mode keys used by the Library dropdown and logger.
- `supabase/migrations/20260716072606_add_structured_goals.sql`: applied backward-compatible structured goal fields and the linked-exercise index/foreign key.
- `supabase/migrations/20260713173700_add_suggested_workout_method_blocks.sql`: applied and tracked method blocks and ordered movement memberships for persistent plans.
- `supabase/migrations/20260713173800_add_suggested_workout_set_segments.sql`: applied and tracked within-exercise method segments for persistent plans.
- `supabase/migrations/20260722212241_add_type_aware_workout_plan_targets.sql`: adds canonical tracking
  modes and structured movement targets to saved plan entries plus per-set planned duration seconds.
- `docs/product-roadmap.md`: staged product redesign roadmap; Phase 5 advanced-method logging, planning, round trips, Progress, and adherence review are complete.
- `supabase/approved_logging_library_updates.sql`: reusable SQL for approved data-library changes.
- `workout_context.md`: this handoff file; keep it current.

## Build And Verification

Standard build:

```bash
npm run build
```

Type check:

```bash
npx tsc --noEmit
```

Alternative explicit build command used previously:

```bash
/Users/noam/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node ./node_modules/vite/bin/vite.js build
```

If visual verification is needed:

1. Start the local Vite dev server.
2. Open the local app in the Codex in-app browser.
3. Local browser may not already be signed into Supabase, so auth state can limit verification.

## Recent Commits

Recent commits before/around this checkpoint:

- `64f7368` Split pull movements in library
- `bd958ea` Refine climbing and mobility logging
- `c036d4c` Add flexible logging metric profiles
- `54ab110` Fold climbing into main log flow
- `fe34022` Add goal checklist check-ins
- `f8ef58d` Remove active goals panel and fix bodyweight layout

Earlier important commits:

- `35b77d1` Show active goals on dashboard
- `e8064c4` Count workouts by day in history
- `cc51ed4` Add history timeline view
- `b061f90` Show build commit in app
- `4d0c842` Use app dialog for log deletes
- `d6dff1b` Improve log confirmations and history styling
- `249e062` Add log entry deletion controls
- `2a73711` Remove retired sheets and password gate helpers
- `d4f1348` Remove signup path and data check route
- `e2c9d31` Separate shared training types from sheets helpers
- `4e35028` Migrate log screens to Supabase

## Known Gotchas

- The unified Log form only shows advanced training methods after a compatible strength,
  calisthenics, hold/grip, carry, conditioning, or power movement is selected. Duration-only
  classes, cardio/time, mobility/flexibility, yoga, and climbing movements are excluded from method
  blocks; changing a movement to an incompatible profile detaches it from any existing block.
- Lovable preview can lag behind GitHub. Use the build label to confirm the preview build. The label prefers commit metadata when the build environment exposes it, then falls back to a build timestamp rather than `local`.
- Lovable cache clearing can use tokens.
- Lovable auto-fixes can remove intentional wiring. In particular, keep `Toaster` mounted in `src/routes/__root.tsx` so success/error messages render.
- Do not add service-role keys to Lovable/browser code.
- `docs/supabase-import-status.md` has old migration notes and says some screens were still spreadsheet-backed; current app state is more advanced.
- `Stretching`, `Sport`, and `Bouldering` activity type rows still exist in the database for legacy/history reasons, but app options filter out empty/retired categories.
- `person_exercises` row count can lag master `exercises` count; the library can still display master exercises, and per-person enable rows can be added as needed.
- When changing library data directly in Supabase, also update `supabase/approved_logging_library_updates.sql` or another tracked SQL file so the change is reproducible.

## Future Stage: People And Access Admin

Before opening the app to friends or clients, build an admin-only `People & Access` screen. This should make user setup safe and non-manual, replacing direct database edits for routine access management.

Purpose:

- Keep public signup disabled while still allowing invite-only use.
- Let Noam create and manage people from the app.
- Link a Supabase Auth user to a `people` row.
- Choose which app profile a person should use.
- Select/deselect exercises for that person from the master library.
- Prepare for assigning programs or suggested workouts later.

Suggested screen capabilities:

- List people with status, linked/unlinked auth state, app profile, and admin/coach relationship.
- Add a new person with display name, email, status, and notes.
- Link an existing Supabase Auth user ID or invited email to a person.
- Assign one or more `app_profiles`, with one default profile.
- Create or update `admin_people` rows so Noam can manage that person.
- Bulk enable a sensible starting exercise set for the person.
- Toggle individual `person_exercises` rows on/off.
- Show whether the person has recent logs/goals/bodyweight data before archiving.
- Archive/deactivate a person without deleting their history.

Tables involved:

- `people`: person identity, auth link, status, notes.
- `admin_people`: Noam/admin-to-managed-person relationship.
- `app_profiles`: available app experiences such as full admin, simple logger, runs/classes.
- `person_app_profiles`: app profile assignments per person.
- `exercises`: master library.
- `person_exercises`: per-person library visibility/selection.
- Programme templates now exist in `programs`, `program_workouts`, and `program_workout_entries`; future People & Access work can add `program_assignments`, `program_assignment_exercises`, and `suggested_workouts`.

Permission and safety notes:

- Only an approved admin should be able to access this screen.
- Users should not be able to manage the master library or other people unless they are explicitly admin/coach.
- Keep the current admin app gate strict: signed-in account must be linked to `people` and have an `admin_people` row.
- Do not rely on user-editable auth metadata for permissions.
- Avoid deleting people with history. Prefer `status = 'inactive'` or `status = 'archived'`.
- If opening to clients/friends, verify RLS policies so normal users can see only their own data and Noam can see/manage only people linked through `admin_people`.

Possible first implementation:

1. Add a new top-level `People` or `Access` nav item visible only to admin.
2. Build read-only list/detail first.
3. Add create/edit person.
4. Add app profile assignment.
5. Add exercise selection.
6. Add program/suggested workout assignment later.

## 2026-07-29 — Active Programme Schedule On Plan

Plan's rolling `Next 7 days` overview now includes a separate read-only layer for active programme
assignments:

- `getUpcomingProgrammeScheduleClient(startDate, endDate)` reads the current person's active
  assignments and protected programme templates, calculates each workout date from `started_on`,
  `week_number`, and `day_number`, and returns only sessions inside the visible seven-day window.
- `programmeWorkoutScheduledDate(...)` is the shared pure date calculation used by both the Plan
  schedule and Today's due-date gate, preventing the two surfaces from drifting.
- Scheduled programme items show week/session and mapped main movements inside the correct day card.
  They remain visually distinct from history-derived Home/Gym/climbing/recovery predictions.
- Device-local day adjustments only edit inferred load items. They cannot move or remove programme
  sessions.
- This view does not pre-create `suggested_workouts`, start a draft, or advance
  `program_assignments.current_workout_index`. Today still offers the due session; explicit Start
  creates the linked suggestion; canonical Log completion advances it.

No schema migration or live data mutation was required.

## 2026-07-29 — Scheduled Programme Adherence And Volume Context

Weekly Review now treats ordinary saved plans and the fixed programme calendar as separate
adherence contracts:

- General Plan adherence excludes programme-linked suggestions and continues to report completed,
  skipped, and open one-off plans/circuits.
- `summarizeProgrammeAdherence(...)` compares programme sessions due between the review week's
  Monday and `reviewEnd` with programme-linked suggestions and their completed session dates.
- Programme sessions are classified as on time, completed late, outstanding, missed, or skipped.
  A past-due session with no suggestion row is still missed; this closes the previous gap where
  never-started sessions were invisible.
- Current-week reviews stop at today, so future sessions do not reduce adherence. Historical
  reviews use the full Monday–Sunday period.
- Programme-derived next actions take priority when a scheduled session is missed or outstanding.

The `Strength workload moved up` highlight no longer leads with a percentage that can be dominated
by a small denominator. It shows the actual comparable kg-volume totals and explicitly identifies a
low comparison baseline when the current value is at least three times the previous value. The live
2026-07-27–29 audit was 6,000 kg versus 900 kg for 2026-07-20–22: the current period had two
weighted sessions, while the comparison period had one. Holds, mobility, yoga, and climbing
correctly contribute no kg-volume.

No schema migration or data mutation was required.

## 2026-08-01 — Advance Programme Prescription Preview

Plan now treats the scheduled programme as its primary job:

- Each fixed programme session in `Your next 7 days` opens a read-only detail view with exact
  set-by-set weight and reps, rest guidance, RPE cap context, programme notes, and any movement
  choice that will still be made when the session starts.
- Plan and Today share `buildProgrammeMovementPrescription(...)`, so both surfaces calculate loads
  from the same training max, adaptive adjustment, range, set-choice, rounding, and rest rules.
- The preview remains read-only: opening it does not create a `suggested_workout`, start a draft, or
  advance the assignment. Later sessions are labelled provisional because their prescription may
  adapt after earlier workout reviews, while their scheduled dates stay fixed.
- The history/circuit builder is now introduced as `Plan another workout` and explicitly labelled
  optional and separate from the programme. Saved-plan lifecycle information lives with that
  builder rather than above the programme week.
- Programme-day controls say `Adjust other training`, making it clear that device-local adjustments
  do not edit the fixed programme session.

No schema migration or data mutation was required.

## 2026-08-01 — Manual Refresh Of Upcoming Programme Sessions

Plan now combines automatic evidence-led adaptation with an explicit weekly override:

- `Refresh upcoming sessions` appears beneath the fixed programme week for the active assignment.
  Each enabled main lift can be made much lighter, a little lighter, left on the automatic plan, a
  little heavier, or much heavier in bounded 2.5-percentage-point steps.
- Automatic `load_adjustment_percent` still comes from completed set RPE, technique, pain, and the
  programme RPE cap. The new `manual_adjustment_percent` is stored separately and layered on top,
  so a deliberate weekly choice does not overwrite or misrepresent the latest automatic review.
- The dialog shows the automatic, manual, and combined percentage-point effects for each lift.
  Manual overrides persist until changed or reset, update future prescriptions only, and never
  alter completed workouts, training maxes, or fixed session dates.
- `apply_programme_manual_adjustments(...)` updates the selected lift overrides atomically as a
  `SECURITY INVOKER` RPC. Existing assignment/exercise RLS remains authoritative; execution is
  revoked from `public` and `anon` and granted only to `authenticated`.
- The SQL in local migration `20260801081254_add_programme_manual_adjustments.sql` was applied to
  the linked `train n track` Supabase project and recorded remotely as
  `20260801172846 add_programme_manual_adjustments`. Post-write verification found both columns, a
  non-definer function, anonymous execution denied, authenticated execution granted, all five
  existing rows at the zero default, and no feature-specific security-advisor findings.

The linked migration ledger already contains historical local/remote timestamp divergence. This
migration was applied narrowly rather than using a blanket `supabase db push`, which could have
replayed unrelated local-only files.

## 2026-08-01 — Higher-Volume 12-Week Strength Waves

The active adaptive template now uses two six-week, Operator-inspired waves instead of beginning
with low-intensity build weeks and ending in a deload:

- Weeks 1-6 use `80 / 82.5 / 90 / 80 / 82.5 / 90%`; weeks 7-12 use
  `80 / 85 / 90 / 80 / 85 / 90%`.
- Base prescriptions never fall below 80% of the existing training max. Five-rep weeks prescribe
  3-5 sets and 90% weeks prescribe 3-4 sets of 3, with the template selecting the upper set target.
- Deadlift and the second weekly bench exposure are capped one set lower to contain fatigue. Squat
  and deadlift training maxes remain unchanged and deliberately conservative.
- The RPE cap is 8-8.5 with longer 3-5 minute rests. Automatic reviews and the explicit weekly
  refresh may still move a future load below the base percentage when hard reps, pain, or technique
  evidence calls for a safety regression; completed workouts are never rewritten.
- Friday's former `Speed Bench Press` is now labelled as a second bench exposure because 80-90%
  work is not honestly speed work.

Migration `20260801193000_raise_adaptive_strength_programme_loading.sql` updates only the protected
template used to calculate upcoming sessions. It preserves assignment dates, training maxes,
exercise mappings, reviews, manual adjustments, and completed workout history. It was applied to
the linked `train n track` Supabase project as remote migration
`20260801174056 raise_adaptive_strength_programme_loading`. Live post-write verification found the
active assignment still at workout index 0 with its 2026-08-03 start date, all 12 weeks present,
base percentages bounded at 80-90%, the expected set/repetition/rest targets, and unchanged
assignment training maxes and movement enablement.

## 2026-08-01 — Lower-Body Frequency And Editable Training Maxes

The adaptive 12-week template now guarantees a second lower-body exposure every week without
turning Friday into another maximal-volume day:

- Odd weeks add three Friday squat sets, so squat is practised on Monday and Friday.
- Even weeks add three Friday deadlift sets, so deadlift is practised on Wednesday and Friday.
- The second exposure follows that week's existing 80-90% loading and five-rep/triple structure,
  RPE cap, adjustment range, and long-rest guidance. The existing cautious squat and deadlift
  training maxes remain unchanged until the user explicitly edits them.

All percentage-based programmes use the mapped Library movement's focus area for load increments.
Upper-body prescriptions and next-cycle Training Max progression use 2.5 kg steps; lower-body and
posterior-chain movements use 5 kg steps. The same rule drives Plan previews and Today offers, so
template-level legacy rounding values cannot make those surfaces disagree.

The Plan `Refresh upcoming sessions` control is now a general `Update programme` editor for every
active percentage-based programme assignment with training maxes. Each enabled lift exposes both
its training max and its bounded manual percentage adjustment. Saving uses the atomic,
assignment-scoped `SECURITY INVOKER` RPC `apply_programme_exercise_updates(...)`; it updates the
calculation inputs and invalidates all upcoming programme queries so unstarted sessions immediately
recalculate. Completed workouts, already-started drafts, scheduled dates, reviews, and exercise
mappings are not rewritten.

Local migration
`20260801193100_add_programme_training_max_updates_and_lower_body_frequency.sql` contains both the
protected update RPC and the deterministic Friday template additions. It was applied to the linked
`train n track` Supabase project as remote migration
`20260801181719 add_programme_training_max_updates_and_lower_body_frequency`. Live verification
found one added Friday exposure in every week, two squat sessions in every odd week, two deadlift
sessions in every even week, unchanged active-assignment state and training maxes, anonymous RPC
execution denied, authenticated execution granted, and `SECURITY INVOKER` preserved. Supabase's
security and performance advisors reported no feature-specific findings; the pre-existing profile
policy/password warnings and unused-index notices remain separate.

## 2026-08-01 — Guided Additional Session Builder

Plan's optional workout area is now a guided `Build me a session` flow designed to sit alongside an
active programme:

- The request begins with Strength, Conditioning, or Climbing. Strength and Conditioning retain the
  Home/Gym location choice, so location-specific Library availability and equipment remain
  authoritative.
- Strength now asks for total duration, full/upper/lower focus, difficulty, equipment, and movement
  exclusions rather than showing an automatic repeat with a manual recent-day anchor. It builds
  from matching recent strength history, reserves 10-15 minutes for conditioning, and refuses to
  produce a strength-only result when a valid finisher cannot be formed.
- Strength and Conditioning share `Standard`, `Hard`, and `Very hard`. Standard uses normal
  evidence-led progression and balanced circuit doses. Hard adds one bounded strength set and uses
  top-end circuit doses. Very hard adds up to two strength sets (still capped at five), uses top-end
  conditioning doses, adds a round where the eight-round cap allows, and shortens circuit recovery.
- Conditioning asks for duration, focus, intensity, format, equipment, impact, and complexity. It
  now defaults to hard, favours eligible movements seen in recent location-matched training, and
  still introduces Library variation where useful. The resulting circuit remains fully editable.
- Climbing assumes the user is already at a climbing wall and asks only for goal, total duration,
  wall type, and difficulty. The goal selects the format automatically: aerobic endurance uses
  continuous blocks, repeated-effort capacity uses EMOM intervals, and power endurance uses either
  a four-problem circuit across four rounds or linked work/rest intervals when the duration or wall
  is a better fit.
- A generated climb remains one duration-led `Bouldering Session` with no strength-style sets. Its
  exact phases and recovery instructions travel through the existing suggested-workout
  `target_metrics` JSON. Starting the plan opens the dedicated Climb tab, prefills its duration and
  notes, and completing the climb closes the saved-plan lifecycle. Saved climbing plans are also
  available from that tab.
- Strength set targets now include editable rest guidance. It is stored inside the existing
  `target_metrics` JSON when a suggested workout is saved and reconstructed in the logger, so no
  schema change is needed.
- The explanatory Workout lifecycle and Recent plan activity panel has been removed from Plan.
  Today remains the home for ready work, the logger owns the in-progress draft, and History owns
  completed sessions; Plan stays focused on the programme ahead and session generation.
- The standalone recovery-decision card has been removed. Programme recovery continues through the
  existing automatic RPE, pain, and technique checkpoints plus the explicit `Update programme`
  controls; the additional-session brief does not rewrite that programme evidence.
- The seven-day programme action uses a shorter mobile label and a wrapping, width-constrained
  button so `Adjust other training` cannot escape its day card.

No schema migration or data mutation was required.

## Suggested Next Steps

Recommended next work, in order:

1. Push any local commits via GitHub Desktop if the branch is ahead of remote.
2. In Lovable preview, confirm the commit label matches the latest pushed commit.
3. Confirm app startup opens Today and Review opens `/dashboard` with Overview, Progress, and History
   section navigation.
4. Set a few Library movements to Home-only and Gym-only, then confirm the workout movement list filters correctly while Both appears in both lists.
5. Test Log flows for Strength, Run, Class, Mobility/Flexibility, Grip, Climbing, 1RM, and Bodyweight.
6. Test the duplicate-log warning by trying to save the same movement twice on the same date.
7. Test a one-movement save plus Home and Gym multi-movement saves from the deployed authenticated app, including mixed-weight sets, and confirm the location appears in History.
8. Test Progress for Bench Press across multiple periods and Home/Gym, including the new mixed-weight workout.
9. Test Plan for Gym Standard/Hard/Very hard with both `Save for later` and `Start this workout`;
   confirm generated strength always includes a Circuit finisher and that exact load, set, rest,
   round, and recovery targets reach the logger.
10. At a configured climbing wall, test each Climbing goal and wall type, then confirm `Start this
climb` opens the Climb tab with the generated duration/instructions and that completion closes
    the saved plan without creating entry sets.
11. Log enough explicit Home/Gym full workouts to replace the planner's locationless-history fallback with trustworthy location-specific patterns.
12. Phase 6 lifecycle audit and first visible lifecycle model — implemented across Today, Plan, Log, and History.
13. Phase 6 climbing-controls audit — implemented. The audit found that specialist controls had already moved into the unified logger, but duration and mode validation were still permissive. Climbing now uses guarded whole minutes (`duration_minutes`) with an explicit conversion example and 720-minute ceiling, requires problems/routes when that mode is selected, scopes gradient to Kilter, prevents stale specialist metrics from leaking into other entries, and converts legacy `hours` rows to minutes when repeating a workout. The corrected 2026-07-09 Bouldering and 2026-07-11 Ropes/Belay rows remain stored as 1.25 legacy hours and reconstruct as 75 minutes.
14. Test Library `Show inactive`, especially hidden items such as `Rice Bucket` and old climbing entries.
15. Confirm `Pull-Up`, `Lat Pulldown`, and `Chin-Up` appear separately in the Library and Log movement selector.
16. Decide whether new master exercises should automatically create `person_exercises` rows for Noam, or whether the app should treat missing rows as enabled by default.
17. Tighten the profile-claim bootstrap now that Noam's account is linked.
18. Programme assignment setup and voluntary execution on top of the seeded Percentage Strength
    Blocks — implemented. Today previews the next exact prescription, explicit Start persists it
    without replacing normal workflows, and linked completion advances the assignment atomically.
19. Keep simplifying future custom app ideas around app profiles rather than duplicating data.
20. Only when a second user is planned, build People & Access: create/edit people, link an auth user, assign an app profile, and route exercise selection through the existing per-person Library controls.
21. Circuit Builder authenticated audit — completed locally on 2026-07-22 across Home/Gym,
    bodyweight-only, rep-led, time-led, lock/swap/regenerate/reorder, persistence, completion, History,
    Progress, and repeat. The broad 95-movement catalogue expansion and 30-movement
    kettlebell/dumbbell follow-up are complete. Next decide whether optional live interval timers add
    enough value without becoming mandatory, then curate movement defaults from real usage rather
    than adding volume for its own sake.

## Future Stage: iPhone App

The current mobile home-screen version is a web app/PWA-like experience. The `Build: local` label seen on mobile bookmarks means the deployed runtime is not receiving build metadata; it does not mean the phone is running local code.

Possible iPhone directions:

- Polish the current web/home-screen app first: icon, manifest, mobile layout, loading/error states, and cache behaviour.
- If Noam wants a real installable iPhone app without rebuilding the UI, use Capacitor to wrap the existing web app and distribute privately through TestFlight. This should preserve the Supabase backend and most app code.
- A full native rebuild in SwiftUI or React Native is possible later, but is much more work and should wait until the product shape is stable.

Best future option if needed: Capacitor wrapper after the web app is stable.
