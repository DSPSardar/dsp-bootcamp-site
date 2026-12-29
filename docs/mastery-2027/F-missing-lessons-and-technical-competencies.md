# F. Missing lessons and technical improvements — the competency matrix

Section 9 of the brief asked whether the programme *adequately* teaches 27 competencies. The matrix below is the honest answer after reading every lesson title, vault file and the available transcripts (E1, E2). "Taught" means a lesson demonstrates it and a build requires it; "Named" means it appears in an outcome, a card or a checklist with no demonstration; "Absent" means nowhere.

Legend — **T** taught · **N** named only · **A** absent · level = where the new/expanded lesson belongs.

| # | Competency | Status (VERIFIED) | Evidence | Fix (PROPOSAL) — lesson, level, beginner-accessible method | Label |
|---|---|---|---|---|---|
| 1 | AI model selection | **N** | M03 title promises three vendors; only Claude lessons live; vault `Tool-Comparison-Matrix.md`, `Cost-and-Token-Table.md` with unsourced costs | **L2 M03** "Model selection in 12 minutes": a decision table (task, context length, tools, price per 1M tokens from the vendors' pricing pages, dated) applied to three student problems | Demo |
| 2 | Context engineering | **T** (good) | M02 55-min lecture; 7-Part JD; 25 starter JDs | Cut into 4 lessons; add "facts file + context budget" lesson (E1) | — |
| 3 | Structured outputs | **A** | No lesson, no template | **L2 M03 / L3 M07** "Ask for JSON, check the JSON": a form-like output schema for an order/lead, validated by a 5-line check; Anthropic structured-outputs feature shown | Prototype |
| 4 | Tool calling | **N** | M07 `Tool-Definition-Templates.md` prose; no schema, no demo of a failing description | **L3 M07** "Tools as schemas": name, description, input schema; break it with a vague description; fix it | Prototype |
| 5 | Retrieval and grounding | **T/N** | M09 Memory Ladder lecture (rungs); vector RAG only in a YouTube short; no grounding test | **L2 M09** rungs 1–3 with a 10-question grounding test incl. "not in my files"; **L4 M14** rungs 4–5 "retrieval for a team" with a tiny embeddings demo | Prototype |
| 6 | Agent architecture | **T** | `Agent-Architecture-Template.md`, 7-Layer design, formula | Teach as Model + JD + Tools + Loop **with Gate and Log drawn on the loop** (E1) | — |
| 7 | Workflow orchestration | **N** | M14 lecture + `Workflow-Map-Template.md` | **L4 M14** "Map first, automate second" lesson using the template live; patterns sequential/parallel/router/supervisor with cost | Prototype |
| 8 | Human-in-the-loop approvals | **N** | "asks for your yes" in outcomes; one Rules line | **L3 M07** "The approval gate": a built pause (Cowork approval / a confirm step in code), with the three-column permissions table | Prototype → Production |
| 9 | Agent permissions | **N** | Security checklist item 7 | Same lesson as 8 plus **L4 M10** "Scoping an MCP connector: read-only first, per-tool allow/deny, revoke" | Production |
| 10 | Data privacy | **N** | `Data-Compliance-Standards.md` (generic) | **L2** "What never goes into a chat"; **L6 M12** data inventory, retention, client statement; market notes (UK GDPR, UAE/KSA PDPL; Pakistan statute: tell students to check current law — UNVERIFIED) | — |
| 11 | API fundamentals | **T/N** | M08 short (19 m) + vault | **L3 M08** one API end to end with `.env`, errors, a retry | Prototype |
| 12 | MCP implementation | **N** | M10 = 20 min of 2025 explainers | **L4 M10** re-record: anatomy, connect safely, build a tiny server with Claude Code (optional until L5) | Prototype |
| 13 | Database fundamentals | **A** | Nowhere; sales page promises "data and dashboards" | **L5 M05** "Your first database": one table, keys, create/read/update, Supabase or SQLite via Claude Code, never trust client input | Application |
| 14 | Authentication and authorisation | **A** | Nowhere; sales page promises "logins" | **L5 M05** "Login and roles": magic link, session, owner vs staff; user permissions ≠ agent permissions | Application |
| 15 | Application architecture | **N** | `Website-vs-WebApp-vs-Agent.md` | **L5 M05** "The one-page architecture": frontend, API route, database, model, tools; reuse the Graduation deliverable 3 template | — |
| 16 | Version control | **T** (thin) | M06 26 min; branch/recover on a card only; classic PAT in the 403 guide | **L5 M06** re-cut: `.gitignore` first, commit, push, branch, revert, PR; `gh` auth; secrets-in-history scan | — |
| 17 | Automated testing | **A** | 10-Question Test Sheet is manual | **L6 M11** "From sheet to script": the 30-case set as a JSON file run by a 20-line script Claude Code writes | Production |
| 18 | AI evaluation | **A** | Not taught | **L6 M11** "Evaluation for beginners": rules + model-as-judge, pass rate, regression after a fix | Production |
| 19 | Hallucination management | **N** | Glossary; grounding implied | **L6 M11** "Say I don't know": grounding, refusal, citations, confidence language; measured in the test set | — |
| 20 | Error handling | **N** | `Error-Handling-Patterns.md` only | **L3 M08** "When the tool fails" (retry, fallback, honest message) and **L6 M13** timeouts/idempotency | Prototype → Production |
| 21 | Logging and observability | **N/A** | Only observability lecture archived 16 Dec; "read logs" named | **L6 M11** "What to log, what never to log, one dashboard"; a log line per tool call and per approval | Production |
| 22 | Token and API costs | **N** | `RUNNING_COST_ROWS` gated null; unsourced table | **L6 M11** "Measure one conversation, estimate a month, set a cap" — produces Graduation deliverable 11 | Production |
| 23 | Production reliability | **A** | — | **L6 M13** "Timeouts, retries, idempotent writes, graceful degradation; Vercel function limits" | Production |
| 24 | Secure deployment | **T** | M13 Vercel lecture; checklists | Keep; add Railway backend lesson (text guide only today) and env-var rotation | Production |
| 25 | Monitoring and maintenance | **A** | Not taught | **L6 M13** "The first incident": alert, rollback, the monthly maintenance checklist | Production |
| 26 | Client documentation | **A** | Not taught | **L7 M15** "The handover pack": runbook, update procedure, who to call — Graduation deliverable 12 | Delivered |
| 27 | Business return on investment | **N** | Pricing calculator template | **L7 M15** "One honest ROI sheet": hours saved × cost, leads handled, agent cost; stated conservatively | Delivered |

**Score: 4 taught well, 15 named only, 8 absent.** JUDGMENT: a senior AI engineer reading the sales page would expect at least 20 of 27 taught; the current count is why the course reads as a beginner's course with professional titles.

## F.1 Consolidated list of new lessons (≈ 40), by priority

**P0 — credibility (record first, 10 lessons):** Tools as schemas + structured output (L3) · The approval gate and permissions table (L3) · MCP anatomy + connect safely (L4) · Your first database (L5) · Login and roles (L5) · Test set → script (L6) · Evaluation for beginners (L6) · Indirect injection + least privilege (L6, replaces the slide-reading lecture) · Cost per conversation and the cap (L6) · Handover pack (L7).

**P1 — completeness (15):** Model selection (L2) · Structured prompts/output format (L1) · Facts file + context budget (L1/2) · Grounding test (L2) · One API end to end (L3) · When the tool fails (L3) · Scheduling with run evidence + audit log (L3) · Map first, automate second (L4) · Orchestration patterns and cost (L4) · Retrieval for a team (L4) · One-page architecture (L5) · `.gitignore`-first Git re-cut (L5) · Logging and one dashboard (L6) · First incident + maintenance checklist (L6) · ROI sheet (L7).

**P2 — polish (≈ 15):** Toolkit setup (script exists) · Privacy basics · Multi-tenant isolation test · Notification design · Timeouts/idempotency/Vercel limits · Railway backend · Pricing in PKR/AED/GBP · Proposal + SOW walkthrough · Invoicing/getting paid · Retainer (replaces "Coming soon") · Presence Score definition and measurement method · AI-readable pages (schema, llms.txt, FAQ) · Build a tiny MCP server · Secrets-in-history scan · Claude Code plan mode/rewind/resume update.

## F.2 Technical corrections to existing material (VERIFIED by the module audits)

1. M12 outcome "block prompt injection" → "reduce and contain prompt injection: limit tools, data and permissions; no single defence stops it" (matches Anthropic's own guidance).
2. M16 copy "your brand is the one it names" and the retainer proposal's "monthly report: rankings" → "measured presence across a fixed prompt panel; no ranking is guaranteed". Remove "100% results / number one, I promise" from any recording used as a lesson.
3. The M12 recording's lower-third shows the private phone number → re-export with the lower-third removed before it stays in the course.
4. "Handled by Skydive" in an M03 lesson title → remove from the student-facing title.
5. Git 403 guide: classic PAT → fine-grained PAT / `gh auth login` / credential manager; `git checkout -- .` → `git restore`.
6. M05 spec template refers to "M08 later" (it is earlier now) → fix the reference.
7. Three promised downloads have no file (M02 failure-modes checklist, M03 Windows/Cowork troubleshooting, M09 Smart Library PDF) → write or remove from `downloads`.
8. Slide decks listed both live and archived (M02, M03, M09, M04, M11); ElevenLabs deck live in M08 from an archived lecture → clean `slides`.
9. `_Client-Acquisition-Kit` byte-for-byte duplicates of the M15 files → one copy.
10. Docs URLs in the M10 vault → current developer docs host.
11. "SEO Win Score" referenced in course.json, curriculum.ts, page.tsx, checklist and proposal, defined nowhere → define it (rubric, inputs, how measured) or rename to "Presence Score" with a published definition.
12. Tutor index contains no transcript chunks → either transcribe lessons (mlx_whisper pipeline exists) and index them, or stop describing Ustad as answering from the lectures.

## F.3 Demonstration vs prototype vs production — the labels to print on each build

| Build (course.json `build_project`, VERIFIED) | Honest label |
|---|---|
| M01 idea chosen · M02 JD v2 · M03 Claude Project · M09 grounded answers | Explored / Demo |
| M07 first Employee · M08 wired up · M10 MCP tool · M14 two clients | Prototype (inside Claude; no server, no SLA) |
| M04 skeleton · M06 repo · M05 website/web app | Application (runs; not yet tested, secured or monitored) |
| M11 test sheet · M12 hardened · M13 live URL | Production system — only when test set, security sign-off, logs and cost exist |
| M16 Presence page · M15 proposal · Graduation | Delivered — when a client (or a real user) has it |
