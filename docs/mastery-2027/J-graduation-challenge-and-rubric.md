# J. The DSP Graduation Challenge — portfolio assessment, 100-mark rubric, certificate rules

## J.0 What exists today (VERIFIED, 30 Dec 2026)

- A capstone brief (`src/content/mastery/vault/Capstone-Brief-and-Rubric.md`): original agent, not the café project; live URL, public repo with ≥ 20 commits, 3-minute demo, 1-page proposal, completed 10-Question Test Sheet and Security Checklist. **The file is titled "Rubric" and contains no rubric** — no marks, no standards, no pass line.
- A submission form (`/app/capstone`) with four URL fields and notes, writing to `mastery_capstones` (status `submitted | changes_requested | approved`). It opens only when M15 is complete.
- A certificate page (`/app/certificate`) and a public verification page (`/verify/[code]`) that read `mastery_certificates`. **No code in the repository writes that table and no admin screen reviews capstones** — approval and certificate issue can only happen by hand in Supabase.
- Three different public definitions of the capstone: the brief ("an original agent"), the dashboard ("an original agent of your own"), and `/mastery/curriculum`'s FAQ ("Presence in AI for one real business").
- The certificate's `/verify` page says "Issued on completion of 16 modules and a capstone project reviewed by the DSP team." Module completion is watch-time (80 %), so the "16 modules" half of that sentence is currently proof of watching.

**JUDGMENT.** The certificate's promise ("proof of work, not attendance" — the schema's own words) is right and currently unenforceable. Fixing this is the single highest-leverage credibility change in the whole programme, and it costs recording nothing.

## J.1 One definition (PROPOSAL — replaces all three)

> **The DSP Graduation Challenge:** independently build, test, secure, deploy, document and propose an AI solution for a real business problem you chose, using the DSP BUILD Method. It is not the course's worked example (the café agent) and it is not a copy of one of the 18 AI Employees with the name changed. Presence in AI may be *part* of the solution (as the student's own go-to-market), but is not the challenge itself.

Publish this sentence in the brief, on `/mastery`, on `/mastery/curriculum`, in `/app/capstone` and on `/verify`. One string in `site.ts` (`mastery.graduationDefinition`), four readers.

## J.2 The twelve deliverables

Each deliverable has an acceptance line (what "submitted" means) and a reference to the level that first produced it, so nothing is new work at the end — it is assembly.

| # | Deliverable | Acceptance line | First produced in |
|---|---|---|---|
| 1 | **Business requirements** | One page: who, pain, frequency, success metric, out of scope, constraints (B of BUILD) | L1 |
| 2 | **Workflow diagram** | Swimlane map of the current process and the new one; human steps marked; data sources named | L4 |
| 3 | **System architecture** | One diagram + one page: model, knowledge, tools, permissions, where it runs, what talks to what | L4/L5 |
| 4 | **Working AI solution** | Completes the core task end to end on a fresh input chosen by the reviewer, not the student | L3/L5 |
| 5 | **Business tool integration** | At least one real tool (email, sheet, calendar, CRM, WhatsApp, payment) read *and* written, with proof in the external tool | L3 |
| 6 | **Testing and evaluation report** | ≥ 30-case test set (≥ 10 happy, ≥ 10 edge, ≥ 10 adversarial), results table, pass rate, three fixes with before/after | L6 |
| 7 | **Security and privacy checklist** | The 15-item checklist signed by the student **and** one other person who tried to break it; injection test log (≥ 10 attempts) | L6 |
| 8 | **Live demonstration** | 3–5-minute recording: problem, solution working on a reviewer-style input, one failure handled gracefully, the cost figure; then a 10-minute live Q&A on a weekend session | L6/L7 |
| 9 | **Source repository** | Public (or private with reviewer access), README that lets a stranger run it, ≥ 20 meaningful commits, no secrets in history, `.env.example` | L5 |
| 10 | **Client proposal** | Priced proposal using the Proposal Template: problem, solution, scope, price, timeline, assumptions, what is excluded | L7 |
| 11 | **Operating cost estimate** | Measured tokens per interaction × expected volume + hosting + channel, as a monthly figure with the method shown | L6 |
| 12 | **Documentation and handover guide** | Runbook: how to run, how to update the Job Description, how to read the logs, what to do when it fails, who to call | L7 |

## J.3 The 100-mark rubric

Four bands per criterion. The band descriptors are written so two reviewers reach the same mark; the "Excellent" band describes work an experienced engineer or a paying client would accept without changes.

| # | Criterion (deliverables) | Marks | Fail (0–39 %) | Pass (40–59 %) | Good (60–79 %) | Excellent (80–100 %) |
|---|---|---|---|---|---|---|
| 1 | **Problem and requirements** (1) | 8 | Vague goal, no user, no metric | User and pain named; metric weak | Clear metric and scope; constraints listed | Metric is measurable today; scope defensibly small; out-of-scope explicit |
| 2 | **Workflow understanding** (2) | 7 | No map or a drawing of the AI, not the process | Current process mapped | Current and new process; human decision points marked | Data inventory included; sensitive data flagged; steps that must stay human justified |
| 3 | **Architecture and design** (3) | 10 | No diagram, or it does not match the code | Components named | Components, data flow, permissions, hosting correct | Alternatives considered (one agent vs two, files vs retrieval) with reasons; cost of each path noted |
| 4 | **Working solution** (4) | 15 | Fails the reviewer's input or only works on rehearsed inputs | Completes the core task on the reviewer's input | Handles two edge cases and one failure gracefully | Completes task, recovers from a tool failure, asks for approval where required, refuses what it must |
| 5 | **Integration** (5) | 8 | No real tool, or read-only mock | One tool read | One tool read and written with proof | Two tools, idempotent writes, errors surfaced honestly to the user |
| 6 | **Testing and evaluation** (6) | 12 | No test set, or < 10 cases | ≥ 30 cases run; results recorded | Pass rate stated; three fixes with before/after; adversarial cases included | Evaluation method explained (rules + judge); regression re-run after fixes; known failures listed honestly |
| 7 | **Security and privacy** (7) | 10 | Keys in code or repo; no checklist | Checklist self-signed; `.env` used | Checklist signed by a second person; injection log ≥ 10 | Least-privilege tool scopes shown; spend cap configured with screenshot; data-retention statement |
| 8 | **Deployment and reliability** (4, 9, 11) | 8 | Not live, or dies under a second user | Live HTTPS URL | Env vars on host; timeouts/retries; works after a cold start | One week of logs; uptime or error count reported; rollback described |
| 9 | **Cost and ROI** (11, 10) | 6 | No figure or a guess | Monthly estimate with method | Measured tokens per interaction; hosting and channel costs itemised | Cost vs value: hours saved or leads handled, with the client's own numbers, stated conservatively |
| 10 | **Proposal and communication** (10, 8) | 8 | No proposal or no demo | Proposal and demo exist | Priced, scoped, assumptions stated; demo shows a failure handled | A client could sign it; demo explains *why* decisions were made; Q&A answered without hedging |
| 11 | **Documentation and handover** (12, 9) | 8 | None, or "see code" | README runs the project | Runbook covers run, update JD, read logs, failure steps | A non-technical owner could operate it for a month; update procedure tested by a classmate |
| **Total** | | **100** | | | | |

### Mandatory pass requirements (any one missing = *Resubmit*, whatever the total)

1. Total **≥ 60/100**.
2. Criterion 4 (Working solution) **≥ 9/15** on the reviewer's input.
3. Criterion 7 (Security) **≥ 6/10**, with **no secret present in the repository history**.
4. Deliverable 9 exists, is accessible and has ≥ 20 meaningful commits authored over ≥ 7 days (anti-cram, anti-copy).
5. Live Q&A attended; the student can explain any part of the code or configuration when asked ("explain" is one of the five graduation verbs).
6. The project is the student's own business problem or a real/realistic client's — not the café worked example and not a renamed AI Employee.

### Distinctions (for the certificate and showcase)

- **Pass** 60–74 · **Merit** 75–89 · **Distinction** 90–100. A Distinction requires a real external user (client, colleague, customer) who confirms they used it.

## J.4 Procedure

1. **Eligibility to submit:** all seven level gates passed (not watch-time). The submission form opens on L7's gate, not on M15's video completion (VERIFIED current rule is the latter).
2. **Submission:** the existing form gains the missing fields: requirements doc, workflow diagram, architecture, test report, security checklist, cost sheet, handover guide (URLs or uploads to the private `mastery-proofs` bucket, which already exists for payment proofs). A pre-submission checklist blocks an incomplete submission.
3. **Review window:** 10 working days. Two reviewers for Distinction, one otherwise. The reviewer runs the live URL with their own input and records the mark per criterion in an admin screen (to be built — `/app/admin/capstones`, see Q). Feedback is per criterion, 1–3 lines, with the band named.
4. **Outcomes:** `approved` (with band) · `changes_requested` (resubmit allowed any time, no limit, no fee — keep the current generous rule) · `declined` only for plagiarism or a project that is not the student's own (new status).
5. **Certificate issue:** on `approved`, the system (not a human in Supabase) creates the `mastery_certificates` row with a code like `DSP-AM-7K3Q9X`, the band and the capstone id; `/verify/[code]` shows the band, the live URL, the repo and the twelve deliverables that were checked. The certificate PDF/image shows the verification URL as text and QR.
6. **Revocation:** if a live URL dies within 90 days the certificate stays valid but `/verify` shows "project no longer live" — honest, and an incentive to keep it running.
7. **Appeals:** one re-review by a second reviewer, on request, within 30 days.

## J.5 Reviewer calibration (so marks mean something)

- Before the first cohort of submissions, two reviewers independently mark the same three projects; disagreements > 10 marks are discussed and the band descriptors amended.
- Publish three anonymised exemplars (Pass, Merit, Distinction) inside `/app` with consent — the fastest way to raise the quality of what students submit.
- Record the reviewer's input used for criterion 4 so a student cannot claim they were tested unfairly.

## J.6 Resolving the inconsistencies (checklist for the implementation)

| Inconsistency (VERIFIED) | Resolution (PROPOSAL) |
|---|---|
| Three capstone definitions | One sentence in `site.ts`, rendered everywhere |
| "Rubric" file without a rubric | Replace with this document's J.2–J.4 as `Graduation-Challenge-Brief-and-Rubric.md`; keep the old file name as a redirect note so the tutor index still resolves |
| No admin review or certificate code | Build `/app/admin/capstones` (list, open, mark per criterion, approve/request changes) and a server action that inserts `mastery_certificates` |
| Capstone gate = M15 watched | Gate = seven level gates passed (interim: all core lessons complete **and** six level artefacts uploaded) |
| `/verify` says "completion of 16 modules" | Say "passed the DSP Graduation Challenge (band) after completing all seven levels"; list the twelve checked deliverables |
| Certificate requires "all 16 modules" by watch-time | Requires the seven gates; watch-time no longer counts toward credentials |

## J.7 The honest limit

This is DSP's own certificate. It is not accredited, not a degree and not a licence, and the page must keep saying so. Its value comes from one thing only: a stranger can open `/verify`, click the live project and the repo, and see the rubric that was applied. That is more than most international certificates offer, and it is the claim worth making.
