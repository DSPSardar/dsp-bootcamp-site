# Q. Implementation checklist

Nothing below is published. The working copy is branch `audit/mastery-2027` in `.claude/worktrees/mastery-2027` (two commits on top of `origin/main` 8d9f957). The live site, production data, payment details and student access are untouched.

## Q.1 Done in the working copy (verified: `tsc` 0 errors; `test:schema`, `test:nav`, `test:links`, `test:levels` pass)

- [x] `src/content/mastery/levels.ts` — seven levels, promises, artefact labels, BUILD stages, badges with legacy names
- [x] `scripts/check-levels.mjs` + `npm run test:levels` — every module in exactly one level, in teaching order
- [x] `scripts/check-hours.mjs` + `npm run test:hours` — claim vs live lesson time (currently reports 30+ h claimed, 14.7 h live; `--strict` for CI once the copy is fixed)
- [x] `mastery.graduationDefinition` in `site.ts`; used on `/app/capstone`, `/verify/[code]`, `/mastery/curriculum` (three definitions → one)
- [x] `Graduation-Challenge-Brief-and-Rubric.md` in the M15 vault (listed in `vault_files`) and the old `Capstone-Brief-and-Rubric.md` replaced with the same text; `course.json` capstone deliverables = the twelve; `progression` text updated; tutor index rebuilt
- [x] `/app/admin/capstones` — list submissions, mark 11 criteria, feedback, approve (band computed by the rubric's mandatory rules) → inserts `mastery_certificates` with band; request changes; decline
- [x] `supabase/mastery-graduation.sql` — marks/total/band/reviewer and the seven missing deliverable URL columns on `mastery_capstones`; `declined` status; band on certificates; student update policy
- [x] `/verify/[code]` shows the band and the honest sentence
- [x] Capstone gate: all modules complete (was `M15.complete`, and M15 is always open); sidebar lock matches
- [x] `badges` derived from levels (interim: last module of the level) — dashboard shows the seven level names
- [x] `supabase/mastery-schema.sql` comment: one month, not 12; `price_usd` removed from `course.json`
- [x] Admin sidebar link "Graduation reviews"

## Q.2 Before merging (owner + one engineer, ~1 day)

- [ ] Run `supabase/mastery-graduation.sql` in the Supabase SQL editor (production) **after** review — additive only
- [ ] Decide A.3 items 1–5
- [ ] Replace `lectureHours: '30+'` and the schema `PT30H` with a value derived from `course.json`; then add `test:hours --strict` to the gate list in `.github/workflows/deploy.yml`
- [ ] Add `url` to the three Anthropic badge credentials in `schema.ts` (academy.claude.com) and change wording to "completion badge"
- [x] Harvard wording → "Agentic AI Foundations, Harvard Online (2026)" and "Claude verified" removed sitewide (owner decision, 30 Dec 2026)
- [ ] Add the Harvard Online certificate URL to `founder.credentials` when issued; the welcome poster still says "Harvard" only (fine) — re-export if its small text names the old wording
- [ ] Proof strip: remove the `proofPeriod` chip from entries whose `period` is not six months (leads), add the 537 cell, drop or source "400+" and "at least 10"
- [ ] Re-export the M12 lecture without the private-number lower-third; cut the M16 ranking-guarantee segments; fix the M03 title
- [ ] Capstone form: add the seven new URL fields (columns exist after the migration)
- [ ] `npm run test:schema`, `test:nav`, `test:links`, `test:levels`, `tsc` — all green; `npm run build`

## Q.3 Platform work (Q1 2027, ~4 engineer-weeks)

- [ ] `mastery_gates` table + level gate submission UI + admin marking (X.2)
- [ ] Per-module assignment submission + 20-mark marking + feedback (I.1, H.2.7)
- [ ] Quizzes: `src/content/mastery/quizzes/<Mxx>.json` (10 questions, schema in H.2.8), player under each lesson, pass ≥ 7
- [ ] Dashboard: level rail, BUILD canvas, Today card, streak (X.1)
- [ ] `course.json`: `chapters` filled for every lesson; `checked` date; `build_stages` per module; hide lessons whose `bunny.status !== 'ready'` from students
- [ ] `/showcase`, `/students/<handle>`, `/badge/<code>` (X.6, X.8, X.4)
- [ ] `/mastery/changelog` from course.json history (X.13)
- [ ] GA4: `price_view`, `enrol_submit` (P.1)
- [ ] Sales page: K copy, L design, with the four rule decisions; `PAGE_LAST_MODIFIED` bump; `faqs.ts`/`curriculum.ts` mirrors; `test:schema`
- [ ] `/mastery/urdu` with hreflang (O.1 #7)
- [ ] Mobile INP: remove reveal observers on `/mastery`, defer launcher further, audit unused JS (L.6)

## Q.4 Content work (see R for sequencing)

- [ ] Re-cut the seven long lectures into 12-beat lessons with chapters (H.4) — no camera
- [ ] Record the ten P0 lessons (F.1)
- [ ] Record P1 (15) and P2 (≈15) lessons
- [ ] Reorder Level 5 to M04 → M06 → M05 in `course.json` (both copies), `curriculum.ts`, `BuildPath.tsx`, `page.tsx`
- [x] One running project ("your own business") across course.json, curriculum, pages (30 Dec 2026); vault worked examples keep the café, labelled as such; slides unchanged
- [ ] Fix F.2 items 5–12 (Git guide, M05 reference, missing downloads, decks, kit duplicates, docs URLs, Presence Score definition, transcripts into the tutor index)
- [ ] Captions EN/UR for every live lesson (pipeline exists)
- [ ] Vault headers (H.2.9) on all 71 files

## Q.5 Process work (no code)

- [ ] Supervisor playbook from N (roles, day plan, assessments, struggling-student table) — one page, used from the next enrolment
- [ ] Weekend session formats: Debug / Build-along alternating, chaptered recordings (X.11)
- [ ] Reviewer calibration on three sample projects before the first Graduation review (J.5)
- [ ] Monthly community challenge (X.10); content plan (M.6)
- [ ] Zara's JD updated with the K FAQ answers, SLA, refund rule, graduation definition (P.5)

## Q.6 Files touched in the working copy

```
package.json · scripts/check-levels.mjs · scripts/check-hours.mjs
src/content/mastery/levels.ts · src/content/mastery/course.json · src/content/mastery/tutor-index.json
src/content/mastery/vault/Capstone-Brief-and-Rubric.md · src/content/mastery/vault/M15-Selling-AI-Solutions/Graduation-Challenge-Brief-and-Rubric.md
src/config/site.ts · src/lib/mastery/course.ts
src/app/app/capstone/page.tsx · src/app/app/layout.tsx · src/app/app/admin/capstones/page.tsx · src/app/verify/[code]/page.tsx · src/app/mastery/curriculum/page.tsx
supabase/mastery-schema.sql · supabase/mastery-graduation.sql
docs/mastery-2027/* (this audit)
```
