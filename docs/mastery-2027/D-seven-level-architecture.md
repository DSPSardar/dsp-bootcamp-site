# D. Seven-level curriculum architecture — DSP AI Agent Mastery 2027

Status key: **VERIFIED** = seen in `course.json` / site code on 30 Dec 2026 · **JUDGMENT** = expert opinion · **PROPOSAL** = recommended change. Nothing here is live; it is a working-copy design.

## D.0 The verdict on the proposed seven levels

**JUDGMENT.** The proposed mapping (Modules 1–2 → L1 … 15–16 → L7) fits the current teaching order almost exactly, which is good news: no student progress key changes, no URL changes, and the 16-module promise stays true. The levels are the right *marketing* and *motivation* layer. They are not yet the right *learning* layer, because three things in the current order break a beginner's progression:

| # | Progression problem (VERIFIED in course order) | Why it matters | Fix (PROPOSAL) |
|---|---|---|---|
| 1 | **RAG & Memory (04, M09) comes before the first AI Employee (05, M07).** | A beginner is asked to give memory to something they have not built. Abstract before concrete inverts adult-learning sequence. | Keep M09 at 04 but re-scope it to the *AI Brain's* knowledge: Memory Ladder rungs 1–3 (context files → Claude Project knowledge → Claude memory). Move rungs 4–5 (embeddings, vector retrieval, a retrieval backend) into Level 4 as the new lesson "Retrieval for a team: when the Brain outgrows its files" (in M14). |
| 2 | **Websites (10, M05) is taught before Git & GitHub (11, M06), yet M05's lecture publishes through GitHub → Vercel.** | Students deploy with a tool they meet next week. The "403 Permissions Fix Guide" exists because this ordering produces that error. | Swap the teaching order inside Level 5: **M04 → M06 → M05**. Internal codes unchanged. Update `course.json` module array order, `curriculum.ts` numbers and `BuildPath` module labels together (`test:schema` will catch drift). |
| 3 | **Levels 3–4 build "AI Employees with APIs, schedules, multi-tenant deployment" (M08, M14) before any coding is taught (Level 5).** | Either the builds are impossible for the stated audience, or they are being done inside Claude (Projects, Cowork, connectors, scheduled tasks) and the copy implies more than that. | Make the two tracks explicit and honest: **Levels 1–4 build inside Claude (no-code: Projects, Cowork, MCP connectors, scheduled tasks) → labelled "working prototype"**. **Levels 5–6 rebuild the same Employee as code with Claude Code → labelled "production system"**. Every lesson states which it is making. |

Everything else in the proposal holds. Below is the full architecture with those three corrections applied.

## D.1 Design principles (JUDGMENT, used throughout)

1. **One running system, two forms.** The student's AI Employee is born in Level 3 inside Claude, is rebuilt as code in Level 5, is hardened in Level 6 and is sold in Level 7. Same business, same Job Description, growing artefact.
2. **Prototype ≠ production.** Each level's deliverable carries a label: *Explored · Prototype · Integrated prototype · Automated prototype · Application · Production system · Delivered to a client.*
3. **Each level ends with a gate, not a video.** A gate = a submitted artefact + a 10-question check + a self-assessed checklist. The level badge is awarded on the gate, never on watch-time.
4. **Every lesson is 8–20 minutes** and follows the 12-beat DSP lesson format (section H). Long Zoom recordings are cut into lessons, not uploaded whole.
5. **Urdu explains, English names.** Concept in Urdu first, then the professional English term, every time, so graduates can speak to Pakistani clients and foreign employers.
6. **BUILD is the spine.** Each level advances one or two BUILD stages (section G) and says so at the top of its page.

## D.2 Level map

The student-facing module number is the teaching-order position (01–16). The code in brackets is the internal `course.json` id, which never changes because student progress is keyed on it.

| Level | Name | Modules (teaching no. · code) | Student promise ("After this level I can…") | Artefact label | BUILD stage | Badge (gate) |
|---|---|---|---|---|---|---|
| **L1** | **AI Explorer** | 01 M01 · 02 M02 | …explain what an LLM, an agent and an AI Employee are, pick one business problem worth solving, and write a Job Description that a model can actually follow. | Explored | **B**usiness problem · **U**nderstand | *AI Explorer* — after M02 gate |
| **L2** | **AI Operator** | 03 M03 · 04 M09 | …set up my toolkit (Claude, Claude Code, GitHub, Vercel accounts), install and fill my AI Brain, and give it knowledge and memory at the right rung of the Memory Ladder. | Working AI Brain | **U**nderstand · **I**ntegrate (knowledge) | *AI Operator* — after M09 gate |
| **L3** | **AI Agent Builder** | 05 M07 · 06 M08 | …build one AI Employee in Claude with a Job Description, tools and a human-approval loop, connect it to my real email/sheets/calendar (MCP connectors, one API) and put it on a schedule. | Integrated prototype | **I**ntegrate | *AI Agent Builder* — after M08 gate |
| **L4** | **AI Automation Specialist** | 07 M10 · 08 M14 | …explain and use MCP properly, design a multi-step business workflow, decide when a second agent is justified, and run one Employee for several clients. | Automated prototype | **I**ntegrate · **L**aunch (prototype) | *AI Automation Specialist* — after M14 gate |
| **L5** | **AI Application Developer** | 09 M04 · 10 M06 · 11 M05 *(reordered)* | …rebuild my Employee as real software with Claude Code: a website, a web app with a database and a login, every change committed to GitHub. | Application | **I**ntegrate (as code) | *AI Application Developer* — after M05 gate |
| **L6** | **AI Systems Engineer** | 12 M11 · 13 M12 · 14 M13 | …test it with a written test set, evaluate it, secure it against injection and runaway cost, deploy it to a public URL with env vars, and monitor it after launch. | Production system | **L**aunch and evaluate | *AI Systems Engineer* — after M13 gate |
| **L7** | **AI Entrepreneur** | 15 M16 · 16 M15 + Graduation Challenge | …make my brand show up in AI answers, find clients, price and propose a solution, deliver it with documentation and a handover, and get paid. | Delivered to a client | **D**eliver and improve | *AI Entrepreneur* — after M15 gate; **Master certificate** after the Graduation Challenge |

**VERIFIED current badges** (`badges` in `src/lib/mastery/course.ts`): Builder (M06), Agent Engineer (M10), Production-Ready (M13), AI Solutions Seller (M15), AI Search Dominator (M16). **PROPOSAL:** replace with the seven level badges above; keep the old names as `legacyName` so students who already hold one keep it on their dashboard.

## D.3 Hours: what exists vs what the levels need

**VERIFIED:** live lesson time is 882 min (14.7 h) in 33 lessons; the site claims "30+ hours" (`mastery.lectureHours`) and the Course schema says `PT30H`. The claim is only true if the 11.2 h "vault bonus" YouTube classes and ~22 h of archived lectures are counted, and neither is presented to a buyer as part of the course.

| Level | Current live minutes (VERIFIED) | Target after rebuild (PROPOSAL) | Gap filled by |
|---|---|---|---|
| L1 | 144 | 150–180 | Cut L01 (2025 YouTube, 39 m) into 3 lessons; add "Your first AI task in 10 minutes" |
| L2 | 138 | 200–240 | Add toolkit setup lesson (scripted, not recorded — `_NEW-to-record/M03-L05_Your-Toolkit-Setup_SCRIPT.md` exists), structured outputs, model selection |
| L3 | 87 | 240–300 | Tool-calling schemas, approvals, error handling, one real API end to end |
| L4 | 78 | 200–240 | MCP server anatomy, workflow mapping, retrieval for a team, multi-tenant design |
| L5 | 166 | 300–360 | Databases, auth, web app build, Git before deploy |
| L6 | 150 | 300–360 | Test set, evaluation, observability, cost, monitoring, incident drill |
| L7 | 119 | 240–300 | Discovery, pricing, proposal, documentation/handover, ROI, retainer |
| **Total** | **882 (14.7 h)** | **~1,650–1,950 (27–33 h)** | ≈ 40 new or re-cut lessons |

**PROPOSAL (immediate, before any recording):** stop claiming "30+ hours". Either (a) compute the figure from `course.json` at build time and print "15+ hours of lessons, plus 11 hours of bonus classes", or (b) keep the string but add a build-time test that fails when the claim exceeds the computed total. The working copy implements (b) as `scripts/check-hours.mjs` — see section Q.

## D.4 Level-by-level specification

Each level below gives: purpose, entry requirements, modules with their recommended titles, new lessons technically necessary, the level gate, and the portfolio artefact. Module-internal detail (lesson tables, quizzes, assignments) is in E1/E2.

### Level 1 — AI Explorer (Modules 01–02)

**Purpose.** Replace fear with a mental model and a first win. By the end of Module 01 the student has done one real task with Claude; by the end of Module 02 they have a Job Description that passes three test inputs.

**Entry requirements.** A laptop (Windows/Mac, 8 GB RAM — VERIFIED FAQ), a Claude account (free tier is enough — VERIFIED FAQ), WhatsApp. **New (PROPOSAL):** a 20-minute *Day 0 Setup* checklist delivered at enrolment (accounts, folder, how to screenshot, how to ask for help), so Module 01 starts on learning, not logistics. It is not a module; it is onboarding.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 01 | M01 | AI Foundations for your AI Brain | **How AI Works, and What an AI Employee Is** |
| 02 | M02 | Feeding the Brain: Context Engineering | **Prompting and Context Engineering: Writing Instructions a Model Can Follow** |

**New lessons technically necessary:** "Your first real task with Claude (10 minutes, screen-recorded)"; "What an LLM cannot do: hallucination, cut-off, no memory, no actions"; "Structured prompts: role, task, constraints, examples, output format" (the structured-output idea starts here as *format*, becomes JSON schema in L3).

**Level gate (PROPOSAL):** submit (1) the Agent Idea Filter sheet with one chosen problem, (2) a Job Description v2 with three test inputs and the model's outputs, (3) a 10-question check (≥ 7/10). Badge: *AI Explorer*.

**Portfolio artefact:** "Problem brief + Job Description v2" — the first page of the eventual client proposal.

### Level 2 — AI Operator (Modules 03–04)

**Purpose.** The student can operate the professional toolkit and run a configured AI Brain with knowledge and memory. This is where Part 1 of the sales story (the installed AI Brain and 18 AI Employees) is fully delivered.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 03 | M03 | One Brain, any model: Claude, ChatGPT, Gemini | **Your Toolkit: Claude, Claude Code, GitHub and Vercel (and when to use ChatGPT or Gemini)** |
| 04 | M09 | How your Brain remembers: RAG & Memory | **Knowledge and Memory for your AI Brain: the Memory Ladder, rungs 1–3** |

**VERIFIED problem:** M03's title promises three vendors; the live lessons are all Claude (the Gemini and ChatGPT lectures are archived). Either re-record one honest 12-minute "Model selection: Claude vs GPT vs Gemini in December 2026 — cost, context, tools, where each wins" lesson, or retitle. The proposal does both: the title above promises what is taught and the comparison lesson is new.

**New lessons technically necessary:** toolkit setup (script exists, unrecorded); model selection and pricing basics (tokens → rupees); "Structured outputs: asking for JSON and checking it" (moved here from "missing"); "Grounding: making the model answer from your files, and saying 'I don't know'"; "Privacy: what never goes into a chat or a Brain" (data-privacy competency starts here).

**Level gate:** (1) screenshot proof of the four accounts and the installed AI Brain passing its read/write test (the `SETUP_PROMPT` in `/app/ai-brain` already asks for this — VERIFIED), (2) five grounded answers from a knowledge file with one deliberate "not in the files" question answered honestly, (3) check ≥ 7/10. Badge: *AI Operator*.

**Portfolio artefact:** a filled AI Brain (Context files) for the student's own or a chosen business.

### Level 3 — AI Agent Builder (Modules 05–06)

**Purpose.** The first AI Employee that *acts*: a Job Description, tools, a loop, and a human-approval step — built inside Claude (Project/Cowork + MCP connectors), connected to one real tool and one real API, and scheduled.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 05 | M07 | Hire your first AI Employee | **Build your first AI Employee: Job Description, Tools, Loop and Approval** |
| 06 | M08 | Giving Employees hands: Integrate and Automate | **Giving Employees hands: Integrate (APIs, connectors) and Automate (schedules)** |

**VERIFIED gaps:** tool-calling schemas, human-in-the-loop approval design and agent permissions are named in outcomes ("asks for your yes") but no lesson teaches how to design them. Error handling has a vault file (`Error-Handling-Patterns.md`) and no lesson.

**New lessons technically necessary:** "Tool definitions: name, description, input schema — and why a bad description breaks the agent"; "The approval loop: what the Employee may do alone, what it must ask, what it must never do" (agent permissions as a written table the student fills); "When a tool fails: retries, fallbacks, honest messages"; "One real API end to end (weather/sheets/email) with the key in `.env`" — the existing `Keys-and-env-Checklist.md` becomes the worksheet.

**Honesty label:** everything built here is a **working prototype inside Claude**. The page copy "they keep work moving while you're away" is true of scheduled Cowork/Claude tasks; the copy must not imply a deployed server exists yet.

**Level gate:** a 3-minute screen recording of the Employee completing a multi-step task that includes one approval pause and one tool call, plus the permissions table and the first five rows of the 10-Question Test Sheet. Badge: *AI Agent Builder*.

**Portfolio artefact:** "AI Employee v1 (prototype)": JD, tools list, permissions table, demo video.

### Level 4 — AI Automation Specialist (Modules 07–08)

**Purpose.** From one Employee to a business process: MCP understood as a protocol (not a buzzword), workflows mapped before automated, the multi-agent decision made deliberately, one Employee serving several clients.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 07 | M10 | Giving Employees hands: MCP | **MCP in depth: servers, tools, resources, permissions — and connecting your own** |
| 08 | M14 | The AI Team: 18 Employees working together | **Workflows and the AI Team: orchestration, multi-agent decisions, many clients** |

**VERIFIED problem:** M10 is 20 minutes of two 2025 YouTube explainers, one of which (`wknhpVBlQ8o`) is the same video that was archived from M08 — the module that carries the "Agent Engineer" badge is the thinnest in the course. It must be re-recorded.

**New lessons technically necessary:** "Anatomy of an MCP server: tools, resources, prompts; local vs remote; what the Security tab really controls"; "Connect a connector safely: scopes, read-only first, revoke"; "Build a tiny MCP server with Claude Code" (prerequisite note: can be done after L5 — mark optional-now, required-for-L6); "Workflow mapping before automation (the Workflow-Map-Template becomes a lesson)"; "Orchestration patterns: sequential, parallel, router, supervisor — and the cost of each"; "Retrieval for a team: when files are not enough — embeddings and a retrieval tool" (the technical half of old M09).

**Level gate:** a workflow map of one real business process (swimlanes: human / Employee / tool), a decision memo "one agent or two?" using the `Multi-Agent-Decision-Checklist.md`, and a demo of one Employee answering for two tenants. Badge: *AI Automation Specialist*.

**Portfolio artefact:** workflow diagram + architecture sketch — deliverables 2 and 3 of the Graduation Challenge start here.

### Level 5 — AI Application Developer (Modules 09–11, reordered M04 → M06 → M05)

**Purpose.** The same Employee, now as software you own: Claude Code discipline, Git from the first commit, a website, then a web app with a database and a login.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 09 | M04 | Vibe Coding | **AI-assisted development with Claude Code: plan, build one feature, test, commit** |
| 10 | M06 *(was 11)* | Git & GitHub | **Git and GitHub from the first commit: save, branch, recover, collaborate** |
| 11 | M05 *(was 10)* | Your home base that AI reads: Websites | **Websites and Web Apps: pages, data, databases and logins** |

**VERIFIED gap:** the sales page's build path says "Web app — logins, data and dashboards" against the Git module, and no module teaches databases or authentication. This is the single largest technical-credibility gap for an engineer reading the page.

**New lessons technically necessary (M05 becomes a two-week module):** "Website vs web app vs agent — one decision table"; "Your first database: tables, rows, keys (Supabase or SQLite via Claude Code), and never trusting client input"; "Authentication and authorisation: login, sessions, roles — and why the agent's permissions and the user's permissions are different things"; "Application architecture on one page: frontend, API route, database, the model, the tools"; "Environment variables and secrets in a real project".

**Level gate:** public repo with ≥ 15 meaningful commits and a README; a web app with a login and one database table, running locally on video; the Employee's backend callable from the app. Badge: *AI Application Developer*.

**Portfolio artefact:** the source repository (Graduation deliverable 9) in its first real form.

### Level 6 — AI Systems Engineer (Modules 12–14)

**Purpose.** Turn the application into a production system an engineer would sign off: a written test set and evaluation, security against injection and runaway spend, deployment, logging, monitoring and a maintenance plan.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 12 | M11 | Testing & Observability | **Testing and Evaluation: a test set, an eval run, and reading the logs** |
| 13 | M12 | Security | **Security and Privacy: keys, injection, permissions, spend limits, data** |
| 14 | M13 | Deployment | **Deployment, Monitoring and Maintenance: live, watched, and kept alive** |

**VERIFIED:** M12 is 24 minutes in total; M11 names observability but teaches "read logs"; cost accounting is gated to `null` on the site (`RUNNING_COST_ROWS`) and untaught; "monitoring and maintenance" appear nowhere.

**New lessons technically necessary:** "From the 10-Question Test Sheet to a 30-case test set (happy, edge, adversarial)"; "Evaluation: scoring outputs with rules and with a model-as-judge, and what a pass rate means"; "Hallucination management: grounding, refusal, citations, confidence language"; "Logging and observability: what to log, what never to log, one dashboard"; "Token and API cost: measuring a conversation, estimating a month, setting a spend cap"; "Prompt-injection defences in practice: the Injection-Test-Set as a drill"; "Deploy with env vars on Vercel/Railway" (exists — retain); "Monitoring and the first incident: alerts, rollback, the maintenance checklist"; "Production reliability: timeouts, retries, idempotency, graceful degradation".

**Level gate:** test set (≥ 30 cases) with results; security checklist signed by *someone else*; live HTTPS URL; one week of logs with a cost figure; an incident drill write-up. Badge: *AI Systems Engineer*.

**Portfolio artefact:** Graduation deliverables 4, 6, 7 and 11 in draft.

### Level 7 — AI Entrepreneur (Modules 15–16 + Graduation Challenge)

**Purpose.** Be found, be hired, deliver, get paid — honestly. Presence in AI is taught as a measurable, repeatable process, not a ranking promise. Selling is taught with the templates DSP itself uses.

| Teaching no. | Code | Current title (VERIFIED) | Recommended title (PROPOSAL) |
|---|---|---|---|
| 15 | M16 | Presence in AI | **Presence in AI: being the answer when people ask ChatGPT, Gemini, Claude or Google** |
| 16 | M15 | Get paid: Selling AI Solutions | **Get paid: discovery, pricing, proposals, delivery and handover** |

**New lessons technically necessary:** "Client documentation and handover: the runbook a client can operate without you"; "Business ROI: hours saved × hourly cost, leads answered, cost of the agent — one honest sheet"; "The retainer: what you deliver monthly and what you charge" (listed "Coming soon" in M15 — VERIFIED); "Measuring Presence in AI: the fixed-prompt panel and how the SEO Win Score is computed" (the score is referenced in M16's build and defined nowhere — VERIFIED).

**Level gate:** a discovery sheet, a priced proposal and a documentation/handover guide for a real or realistic business. Badge: *AI Entrepreneur*. The **Master certificate** requires the Graduation Challenge (section J).

## D.5 Unlock rules (PROPOSAL vs VERIFIED)

**VERIFIED now:** Parts 1–2 unlock in order for the first 10 days, then everything opens; Parts 3–5 are open from day one; lessons complete at 80 % watched; no assessment anywhere.

**PROPOSAL:** keep the generous *access* rules (adults should be able to browse), but separate *access* from *achievement*: a level badge and the certificate are earned only through gates (submitted artefact + check). Watching unlocks the next video; building earns the level. This keeps the "no exams" promise honest ("no exams, but real work") and makes the certificate defensible.

## D.6 Repetition and relocation summary

| Finding (VERIFIED) | Action (PROPOSAL) |
|---|---|
| Same YouTube video `wknhpVBlQ8o` in M10 (live) and M08 (archived) | Remove from M10 when M10 is re-recorded; keep as bonus |
| "What is Claude" short (M03) overlaps "What is Claude Now" lecture | Keep one; cut the other to a 3-minute teaser |
| Seven M15 vault files duplicated in `_Client-Acquisition-Kit` | Keep one copy; the kit becomes a link list |
| Two "two-part" overviews risk on `/mastery` (IntegrationAutomation + Part 1/Part 2) — CLAUDE.md already forbids a third | Leave as is; covered by the sales-page rewrite (K) |
| Café project named in M05 and M14 builds and vault; M07 now says "a real business" | One running project: "your chosen business" (from the Idea Filter). Café stays as the worked example in demos only |
| M13 and M15 each list a "Coming soon" lesson to students | Hide un-recorded lessons from the module page until `bunny.status === 'ready'`; show them on a public "what's next" roadmap instead |

## D.7 Prerequisite map (for the dashboard)

```
Day 0 Setup ─► L1 Explorer ─► L2 Operator ─► L3 Agent Builder ─► L4 Automation Specialist
                                   │                                         │
                                   └──────── Part 1 delivered (AI Brain) ────┘
L5 Application Developer (needs L3 artefact) ─► L6 Systems Engineer (needs L5 repo) ─► L7 Entrepreneur ─► Graduation Challenge
Open from day one for browsing: L5–L7 videos. Gated for badges: every level in order.
```

## D.8 What this architecture preserves (VERIFIED content kept)

All 33 live lessons are retained, re-cut or re-recorded — none deleted. All 71 vault files are kept (7 duplicates merged). The 18 AI Employees, the AI Branding System, the Memory Ladder, the 7-Part Job Description, the Agent Idea Filter, the 10-Question Test Sheet, the 15-item Security Checklist, the Proposal/SOW/Pricing templates and the Presence-in-AI engine all remain and become graded artefacts instead of optional downloads.
