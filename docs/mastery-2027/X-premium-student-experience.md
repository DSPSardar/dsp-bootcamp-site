# X. Premium student experience — dashboard, progression, community (section 15 of the brief)

Rule for every item: it must change what a student *does*, not only what they see. Anything decorative is cut.

## X.0 What exists (VERIFIED, `/app`)

Magic-link login; a dashboard with one progress bar ("n of 33 core lessons"), the next module, badges earned; a left rail of modules by part with lock/tick state; the AI Brain page (locked until Module 1); per-lesson Bunny player with 80 % auto-complete; module page with lessons, "build project" paragraph ("share a screenshot in the DSP group"), slide ZIP and vault docs; capstone form; certificate page; Ustad tutor; admin: enrolments, students (watch time), tutor activity. No submissions, no quizzes, no feedback, no portfolio, no gallery, no verification of anything but watch time.

## X.1 Student dashboard (PROPOSAL)

**Top:** the seven-level rail (L1…L7) with the current level lit, the badge earned per level, and one line under it: *"Next badge: AI Operator — upload your filled AI Brain (2 of 3 gate items done)."* This replaces "n of 33 lessons" as the headline metric; lessons watched becomes a secondary number.

**Three cards below, in this order:**
1. **Today** — the next lesson (with its independent challenge), the open assignment, and the next weekend session time. During the first 30 days this is driven by the N-plan day number.
2. **Your project** — the running BUILD canvas: five boxes (B/U/I/L/D) each showing the artefact uploaded (or "not yet"), so the Graduation Challenge assembles itself over the course.
3. **Help, in order** — Ustad → group → supervisor (first 30 days, with the supervisor's name) → weekend session. The 25-minute rule printed once.

**Streak and pace:** days active this week (not a guilt counter): "3 of 5 days — on pace for your plan".

## X.2 Seven-level progress system

- Data: `LEVELS` (implemented in `src/content/mastery/levels.ts`, with `test:levels`).
- Access stays generous (browse ahead after 10 days — VERIFIED rule); **achievement is gated**: a level's badge is awarded when its gate record exists (`mastery_gates` table: user, level, artefact URLs, check score, reviewer, passed_at).
- Interim (before gates ship): badge on completion of the level's last module — implemented in `badges` now, with legacy badge names preserved.
- Each level page: promise, modules, the gate checklist, exemplars of passed artefacts (with consent).

## X.3 Learning milestones (celebrated, cheap)

Day 1 real task · AI Brain installed · first Employee acts with an approval · first scheduled run · first commit · first live URL · first test set passed · first proposal sent · Graduation Challenge submitted · certificate. Each fires one message in the group (opt-in) and one dashboard card. None requires new video.

## X.4 Achievement badges

Seven level badges only. No "watched 10 videos" badges: a badge that does not represent competence devalues the ones that do. Badge images: one template, level name, date, the student's first name; shareable PNG with the `/verify`-style public URL `/badge/<code>` (new, trivial).

## X.5 Assignment submissions

Per module: one assignment (H.2.7), submitted as a link or an upload to the existing private `mastery-proofs` bucket; statuses *not started / submitted / feedback / accepted*; the supervisor (first 30 days) or weekend-session reviewer marks it in `/app/admin/assignments` with the 20-mark mini-rubric and 1–3 lines. Submission unlocks nothing (access is generous) but counts toward the level gate.

## X.6 Project gallery

`/showcase` (public) and `/app/gallery` (students): passed Graduation Challenges and passed level-3/5/6 artefacts with consent — name, business type, live link, repo, 60-second video, the rubric band. The gallery is the strongest sales asset the course can own and currently does not exist. Rule: only real builds, only with consent (matches `students.ts` rules — VERIFIED).

## X.7 Instructor feedback

- Written: per criterion, 1–3 lines, inside the platform (not only WhatsApp, which is lost).
- Live: weekend debugging stays; add a visible queue — students post "my problem in one line + link" before the session; the recording is chaptered by student problem and linked from each student's assignment.
- Response-time promises: 3 working days for assignments in the first 30 days; weekend session after that. Promise only what the team can keep.

## X.8 Student portfolios

`/students/<handle>` (opt-in, public): level badges, passed artefacts, Graduation Challenge with band, the BUILD canvas as a one-page case study, a "hire me / ask for a quote" button (WhatsApp, their own number). This is the "something they can demonstrate" of the final objective, and it is what an employer or client in Dubai or Manchester will actually open.

## X.9 Certificate verification

Exists (`/verify/[code]`); now shows the band and the honest sentence (implemented in the working copy). Add: the twelve deliverables checked (tick list), the reviewer's date, a QR on the certificate image, and "project status: live / offline since …" checked weekly by a cron.

## X.10 Community challenges

Monthly, one business problem (e.g. "a clinic's appointment reminders"), two weeks, submissions in the gallery, three picked for the weekend session, winner's build becomes a worked example in the course (with consent). Alumni may enter; it keeps lifetime access alive and feeds the content plan (M.6).

## X.11 Weekly practical workshops

The weekend session becomes two formats alternating: **Debug** (existing) and **Build-along** (one lesson's independent challenge done live with three students). Recorded, chaptered, attached to the lesson.

## X.12 Alumni success stories

The `students.ts` pattern (on camera, consented, text only says what they say) extended with the rubric band and the live link. Add a yearly "where are they now" update to each story; remove stories whose links die unless the student agrees to keep them as history.

## X.13 Continuous curriculum updates

- A public changelog page (`/mastery/changelog`) generated from `course.json` diffs: what was added, re-recorded, archived and why. It makes "lifetime access and updates" visible instead of asserted.
- Each lesson carries "last checked against the tools: <date>" (new `checked` field) — the honest answer to "is this still current?"
- Quarterly review day: every lesson over 9 months old is re-verified or flagged.

## X.14 What to build first (order of effort vs value)

1 Gates table + level rail (one week) · 2 Assignments + admin marking (one week) · 3 Graduation review (done in working copy) · 4 Gallery and portfolios (two weeks) · 5 Changelog + "last checked" (two days) · 6 Challenges and build-alongs (process, not code).
