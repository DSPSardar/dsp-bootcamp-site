# E1 — Module audit, teaching order 01–08 (Parts 1 and 2: the Brain and the Employees)

Audited 30 Dec 2026 against `course.json` v2.1.0, the vault markdown under `src/content/mastery/vault/`, `src/app/mastery/curriculum.ts`, `tutor-index.json` (built 2026-12-29T16:30Z) and the one lecture transcript that exists on disk (`~/DSP-Mastery/_SUBTITLES/M08-L03/cues-en.txt`, 2,596 words). Labels: **VERIFIED** = seen in repo/data/docs; **JUDGMENT** = expert opinion; **PROPOSAL** = recommended change. Anthropic documentation was checked through the official docs index on 30 Dec 2026 (platform.claude.com); where a claim about a Claude product could not be checked there it is marked **UNVERIFIED**.

## 0. What is true of all eight modules (read before the per-module sections)

**VERIFIED.** The eight modules carry 17 live lessons and 447 minutes (7.5 h): M01 78 · M02 66 · M03 79 · M09 59 · M07 39 · M08 48 · M10 20 · M14 58. Twelve of the seventeen lessons are either downloaded YouTube videos from 2025 (`source: DOWNLOAD`, `youtube_id` set) or Zoom recordings from Nov–Dec 2026. Every lesson has `chapters: []`. There is no quiz, no graded assignment and no submission (`progression: "no quizzes, no grading"`); every build project is "do it yourself, share a screenshot in the group." The `tutor-index.json` carries **no transcript chunks at all** — its `kind` values are `vault`, `module` and `course` only — so the Ustad tutor can only answer from the vault markdown and from one-paragraph module summaries, never from what the lecturer actually said. The only machine transcript of any of the 17 lessons is M08-L03's English subtitle file.

**VERIFIED.** The vault for these eight modules is 31 markdown files, 7,649 words total (≈ 240 words per file). Four of them are under 120 words (`Prompt-Iteration-Log.md` 89, `5-Free-Tier-API-Ideas.md` 103, `Connector-Directory.md` 107, `Workflow-Map-Template.md` 109, `MCP-Builder-Prompt-Template.md` 114). These are "downloadable resources" in name only.

**VERIFIED — the café drift.** `course.json` still declares `"project": "AI Employee (café ordering agent)"`. M09's build is "Knows the Menu, Remembers the Customer"; M14's build is "AI Employee for Two Cafés"; M07's vault `AI-Employee-System-Prompt.md` is "the course's café ordering agent"; `25-Starter-Job-Descriptions.md` #15 is "this course's CafeBot"; `Agent-Idea-Filter.md` lists the café agent as "this course's project". But M07's live lecture (28 Dec 2026) and its build line say "Your first AI Employee for a real business — facts file, Job Description, one skill file, all five tests passed", and the two café decks were archived "on Sardar's yes". The course now has two running projects that do not know about each other.

**VERIFIED — the formula.** "Agent = Claude + Job Description + Tools + Loop" appears in `course.json`, the glossary, `AI-in-One-Page.md` and two marketing pages. Nowhere in the eight modules' resources is there a tool-calling schema example in JSON, a structured-output example, an approval gate design, or a permissions/allow-list design. The words "human-in-the-loop", "approval", "allow-list", "permission" appear in the eight modules only as single lines: the 7-Part JD template says "take an irreversible action without confirming with the user first", the glossary mentions "tool permission limits", `7-Layer-Multi-Agent-Design.md` names a "Guardrails layer" and a "Hand-off layer", and the M08-L03 transcript says "approve what goes out… Keep one human to approve." That is a principle stated four times; it is never taught as a mechanism.

**JUDGMENT — is the formula technically sound?** Yes, as a teaching mnemonic; it maps cleanly to how the Claude API actually works (model · system prompt · `tools[]` with `input_schema` · the client-side loop that runs until `stop_reason` is no longer `tool_use`, per the official "How tool use works" page). Its two weaknesses: (a) "Claude" overclaims model-independence in a module titled "any model" — the honest version is "Model"; (b) it hides the two parts that make an agent safe to hand to a client: **the gate** (which tool calls need a human yes) and **the record** (what gets logged). The Anthropic tool-runner docs say it in one line: use the manual loop "when you need human-in-the-loop approval, custom logging, or conditional execution." **PROPOSAL:** teach it as `AI Employee = Model + Job Description + Tools + Loop`, and in M07 draw the loop with its two interruptions: *Gate* (approval before irreversible tools) and *Log* (every tool call recorded). Keep the four-word marketing version on the site; use the six-part version in the classroom and the architecture template.

**JUDGMENT — the order question (M09 before M07).** Part 1 ends with RAG & Memory and Part 2 opens with the first agent. Pedagogically this is backwards for a beginner: RAG and memory solve a problem the student has not yet experienced (an Employee that forgets or invents). The student cannot run the M09 build ("five grounded answers from a knowledge base and memory across two sessions") without a working Employee, and the M09 `Chunking-Retrieval-Prompt-Pack.md` assumes "the RAG piece of your AI Employee in Claude Code" — a thing built in M07 and M04, both later. The owner's reason for the order (Brain first, then Employees) is a sales story, not a learning sequence. **PROPOSAL (two options):** (1) swap M09 and M07 inside the first ten days so the first Employee is built before it is given memory — zero code change beyond array order in `course.json`, since progress is keyed on M-codes; or (2) keep the order but cut M09 down to a 25-minute *conceptual* module (the Memory Ladder as a decision tool, no build) and move the build to a new "Give your Employee memory" lesson after M07. Option 1 is cleaner. Either way the sales page can keep saying "Brain first".

**JUDGMENT — the level this block should reach.** In the seven-level frame, M01–M03 are L1 AI Explorer, M09 and M07 are L2 AI Operator → L3 AI Agent Builder, M08 and M10 are L3 → L4 AI Automation Specialist, M14 is L4 with a preview of L6. Today the eight modules deliver L1–L2 reliably and L3 only through the single 31-minute M07 lecture; L4 is asserted by the "Agent Engineer" badge after M10's twenty minutes of 2025 explainers, which no experienced engineer would accept.

---

## Module 01 (M01) — AI Foundations for your AI Brain

### 1. Current assessment (VERIFIED)
- Lessons: L1 "Master AI Agentic Class: your AI Brain and AI Employees" (Zoom, 14 Dec 2026, 39 min, core); L2 "AI and AI Agents: The Big Picture" (YouTube `MlNJeyjKHxQ`, 2025, 39 min, core). 78 min total. Nine archived items (the three 2-minute "What is AI / Generative AI" shorts, two evolution shorts, a 47-min 2025 lecture, two never-published lectures and the "Pick Your Agent: the Idea Filter, live" 8-min lecture).
- Slides: two PDFs (the 14 Dec Master Class deck, 456 KB; the 2025 "Evolution to Agentic AI Day 1" deck, 14 MB).
- Vault: `Agent-Idea-Filter.md` (551 words, the course's best worksheet), `DSP-AI-Glossary.md` (743 words, 24 terms), `AI-in-One-Page.md` (311 words).
- Build: "Pick Your Agent — 5 ideas through the Idea Filter, one chosen." No submission.
- Gate: completing every M01 lesson unlocks the AI Brain download (`aiBrainUnlocked`), so this module is the one every paying student finishes.

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: the Idea Filter is a genuine instructional asset — five scored criteria, pass/fail examples, a "who does it serve / what does done look like" close. The glossary is honest ("It's not lying — it's predicting plausible text"). The AI-in-One-Page table that maps each LLM limitation to the module that fixes it is exactly the right advance organiser.
Weaknesses: (1) Two 39-minute lectures recorded 18 months apart cover the same arc ("from AI to agents") — the student hears the evolution story twice before building anything. (2) The archived "Idea Filter, live" lesson is the one lesson that demonstrated the module's build, and it is the one that was removed. (3) No lesson teaches what an AI Brain *is* as a file structure, even though the download is the reward for finishing — the student unzips 162 files with only the zip's README. (4) "AI Employee" is used from minute one but defined only in the glossary under "Agent". (5) No chapters, no quiz, nothing that checks the student can tell an LLM from an agent.

### 3. Missing knowledge
- A concrete mental model of **where the model ends and the system begins** (model · context · tools · orchestration) — the thing that lets a beginner read any AI product page.
- **What the AI Brain is, physically**: Context, Employees, Skills, Projects as folders; why one Brain across tools beats 18 separate chats.
- **Failure modes a buyer must know in 2027**: hallucination, prompt injection, cost run-away, silent tool failure — one slide each, with the module that fixes it.
- **How to evaluate a vendor's "AI agent" claim** (the Idea Filter inverted): useful for the sales modules later.
- **Token economics in one minute**: enough to understand why context has a cost (M02 goes deeper).

### 4. Technical accuracy
- The glossary's definitions of LLM, token ("roughly ¾ of a word"), context window and MCP are correct and current. MCP's definition ("standard way to connect an AI model to external tools and data sources") matches Anthropic's current docs.
- L2 is a 2025 recording: any model names, pricing or "Claude can't do X yet" statements in it are stale by definition (UNVERIFIED — no transcript on disk to check; frames only in `_EDIT/audit-2026-12-16/M01-L01_frames.jpg`). Re-record or trim.
- `AI-in-One-Page.md` says the model "cannot… remember you between separate conversations" without qualification. Anthropic now ships a **memory tool** and **context editing** on the API and memory stores in Managed Agents (VERIFIED in docs). The statement is true of a bare model and false of the product the student will use; say "unless you give it memory (M09)".

### 5. Recommended module title and level
**"How AI works, and what an AI Employee is"** — Level 1, AI Explorer. Keep "for your AI Brain" in the marketing subtitle, drop it from the module title: the module teaches AI, the Brain is the reward.

### 6. Learning objectives and measurable outcomes
1. **Explain** (Understand) the difference between an LLM, a chatbot, an agent and an AI Employee in one sentence each — *outcome: 4/4 correct on the four-card sort quiz.*
2. **Identify** (Analyse) which of the five LLM limitations a given failure story illustrates — *outcome: 5 scenarios, ≥ 4 matched to the right limitation and fixing module.*
3. **Evaluate** (Evaluate) five automation ideas with the Idea Filter — *outcome: worksheet submitted with scores, one idea chosen, user and done-condition named.*
4. **Describe** (Understand) the four folders of the AI Brain and what each holds — *outcome: screenshot of the unzipped Brain with the four folders labelled in the student's own words.*
5. **Recall** (Remember) ten glossary terms — *outcome: glossary quiz ≥ 8/10.*

### 7. Prerequisites
None beyond a laptop, a Claude.ai account (free tier) and WhatsApp. State it: "No coding, no maths, no prior AI."

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat application in one line |
|---|---|---|---|---|
| 1.1 | Welcome to Module 1: what you will have by Friday | new | 6 | Result: the finished Idea Filter sheet · Problem: "I have ten ideas and no plan" · preview of 1.2–1.6 |
| 1.2 | What an LLM really does (next-word, context, tokens) | re-record (cut from L2) | 12 | Result: a live hallucination caught · Concept in Urdu: "andaza lagana" · term: token/context window · demo: same question, with and without facts · mistake: trusting a confident answer · fix: ask for the source · challenge: break it yourself |
| 1.3 | From chatbot to agent to AI Employee | re-record (cut from L1, 14 Dec) | 14 | Result: Zara answering a real enquiry · Concept: Model + JD + Tools + Loop (+Gate +Log) drawn on one slide · demo: the same request to a chat and to an agent · mistake: calling a chatbot an agent · assess: four-card sort |
| 1.4 | The five limits and the module that fixes each | rewrite (from AI-in-One-Page) | 10 | Result: the table filled live · five 60-second stories (stale info, no memory, no hands, invents, goes off-script) · preview of M02/M07/M08/M09/M10 |
| 1.5 | Inside the AI Brain: four folders, 18 Employees, one rule | new | 12 | Result: the unzipped Brain · Concept: context lives in files not chats · demo: open Context/, Employees/, Skills/, Projects/ · mistake: pasting the whole Brain into one chat · challenge: find the Employee that writes proposals |
| 1.6 | Pick your Employee: the Idea Filter, live | restore + re-record (archived L3) | 15 | Result: five ideas scored, one chosen · demo on a Lahore clinic, a Dubai real-estate agent and a UK takeaway · mistake: "an agent for my whole business" · assess: upload the sheet |
| — | L1 Master AI Agentic Class (39 m) | relocate to Vault bonus | — | Keep for students who want the full talk |
| — | L2 Big Picture (39 m, 2025) | remove from core; keep as bonus | — | Replaced by 1.2–1.4 |
| Total core | | | **69** | six lessons of 6–15 min |

### 9. Practical demonstrations and business applications
- Demo: the same question ("what are your opening hours on Eid?") asked to bare Claude, to Claude with a facts file, and to the Customer Support Employee from the Brain — three different answers, one slide explaining why.
- Pakistan: a Karachi dental clinic's WhatsApp enquiries (repeatable, clear I/O, saves two hours of reception time, safe, doable) scored live through the filter.
- Gulf: a Dubai property agent's viewing bookings — passes; "give investment advice" — fails on safety.
- UK: a Bradford takeaway's phone orders — passes; "handle allergy disputes" — fails, hand-off required.

### 10. Resources (keep / fix / new)
- Keep: `Agent-Idea-Filter.md` (add a scored worked example and an Urdu column), `DSP-AI-Glossary.md` (add: structured output, approval gate, allow-list, skill, connector, system prompt vs Job Description), `AI-in-One-Page.md` (fix the memory sentence, add Gate and Log to the formula).
- New: *AI Brain map* (one page, four folders, 18 Employees by team, read from `ai-brain.json`); *Four-card sort* printable (LLM / chatbot / agent / AI Employee); *Five failure stories* (one paragraph each, Urdu + English); *Module 1 quiz* (10 items, answer key).

### 11. Student assignment
Submit one PDF or image: the completed Idea Filter (five ideas scored, one chosen) **plus** three sentences: who it serves (a named type of person), what "done" looks like (the exact output), and which Employee in the AI Brain is closest to it. This sheet becomes the spine of M02's JD and M07's build.

### 12. Common mistakes and troubleshooting
Mistakes: (1) choosing "an agent that runs my business" — diagnose with Q2 of the filter, split into single-I/O ideas; (2) choosing a high-stakes idea (legal, medical dosage) — diagnose with Q4, redesign as "draft for a human"; (3) treating the Brain as a folder to paste into chat — diagnose by watching the student's first chat, teach "point the tool at the folder".
Troubleshooting exercises: (a) a transcript where Claude confidently states a wrong price — student must name the limitation (no grounding) and the fix module (M09); (b) a zip that "has nothing in it" — student must show hidden files / the README; (c) a student says "ChatGPT is an agent" — student must apply the four-card test and say which part is missing (tools + loop).

### 13. Assessment
Quiz (5 of 10):
1. An LLM predicts: (a) facts from a database (b) the next likely token (c) your intention. **b**
2. Which is NOT part of the DSP formula? (a) Loop (b) Database (c) Job Description. **b**
3. The AI Brain keeps context in: (a) one long chat (b) files in folders (c) the model's weights. **b**
4. "The agent invented a menu item" is which limitation? (a) no live info (b) no grounding/hallucination (c) no memory. **b**
5. An idea scores 1 on "safe to automate". You should: (a) build it anyway (b) redesign so a human approves the output (c) build it in a different model. **b**
Practical checklist: Idea Filter submitted · one idea chosen · user named · done-condition is observable · Brain unzipped and four folders screenshotted.

### 14. Completion criteria and portfolio deliverable
Complete when the quiz is ≥ 8/10 and the Idea Filter is submitted. Portfolio deliverable #1: **the Idea Filter sheet** (becomes page 1 of the capstone proposal).

### 15. Connection to the next module and BUILD stage
Advances **B — Business problem**. The chosen idea is the business problem M02 writes a Job Description for.

### 16. Summary line
**Retain** the Idea Filter, glossary and one-page sheet · **rewrite** the two 39-minute lectures into six short lessons · **restore** the archived Idea-Filter-live lesson · **expand** with the AI Brain map lesson and a quiz · **relocate** both long lectures to Vault bonus.

---

## Module 02 (M02) — Feeding the Brain: Context Engineering

### 1. Current assessment (VERIFIED)
- Lessons: Short "Tokens and Context Windows: Memory and Cost" (YouTube `PBFNKMQoWW8`, 11 min, supplement); L1 "Feeding the Brain: Context beats Prompts" (YouTube `GEpRArti8Uc`, 55 min, core, file name `Prompt-Eng-Not-Enough-Context-Eng`). 66 min. Five archived items, including the 40-min "Context Engineering in Practice" and the 37-min "4 Ways AI Agents Fail and How to Fix Them".
- Slides: "Context Engineering Day 3" (9 MB) and the Prompt Reference cheat sheet — the latter is listed both live and archived ("deck belongs to a lesson archived 16 Dec 2026") in `course.json`. Data inconsistency.
- Vault: `7-Part-JD-Template.md` (380 words — the course's core artefact), `25-Starter-Job-Descriptions.md` (720), `Prompt-Iteration-Log.md` (89). `downloads` lists a fourth item, "Context failure-modes checklist", **which has no vault file** — a promised download that does not exist.
- Build: "Write the JD — 7-Part JD v2 with 3 test inputs."

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: the 7-Part JD (Role · Goal · Audience · Tone · Steps · Rules · Examples) is a sound, teachable system-prompt structure, and the "fix only the part that was missing" iteration rule is excellent practice. The 25 seeds are well-chosen for the audience (teachers, freelancers, property, non-clinical health).
Weaknesses: (1) The module's title says *Context* files and the outcome says "write the Context files your AI Brain runs on", but every resource is about writing a *prompt* (the JD). Nothing shows what a Context file is, how it differs from a JD, or how the Brain's `Context/` folder is laid out. The module teaches the thing it says it has moved beyond. (2) One 55-minute lecture is the whole teaching; the "in practice" and "4 ways agents fail" lectures — the applied half — were archived. (3) The iteration log is a three-row table with no example. (4) "Three test inputs" is asked for but there is no test-input template, no rubric for pass/fail, and no place to submit. (5) The Prompt Reference cheat sheet exists but the "Context failure-modes checklist" does not.

### 3. Missing knowledge
- **Context engineering as a discipline**: what goes in the system prompt vs. a Context file vs. retrieved at run time vs. a Skill; the cost of each; "what is in the window right now" as a question the student can always answer.
- **Context budget**: how a 55-page facts file eats the window; when to summarise; what `/compact` and context editing actually do (Anthropic's context-editing and context-windows pages — VERIFIED they exist and describe server-side compaction as the primary strategy).
- **Facts file vs. Job Description** — M07's new lecture introduces a "facts file"; M02 should be where it is written.
- **Negative examples and refusal rules** as first-class JD content (what the Employee says when asked outside scope).
- **Testing a JD** with a fixed set of inputs: normal, edge, hostile (the first prompt-injection attempt belongs here, not in M12).
- **Structured output as a JD requirement** ("always answer with these fields") — the beginner version of what M07 formalises.

### 4. Technical accuracy
- "Context beats prompts" is current thinking and the right frame. The vault's description of the context window is accurate.
- The 2025 lecture and the 11-min short predate server-side compaction, context editing and the memory tool; anything they say about "the window fills and you lose everything" needs an "unless…" (UNVERIFIED — no transcript; frames only).
- `7-Part-JD-Template.md` correctly puts "never take an irreversible action without confirming" under Rules — but a rule in prose is not a gate. Say so in the lesson, and point to M07.

### 5. Recommended module title and level
**"Context Engineering: Job Descriptions, facts files and the context budget"** — Level 2, AI Operator.

### 6. Learning objectives and outcomes
1. **Distinguish** (Analyse) prompt, system prompt/JD, Context file, Skill and retrieved knowledge — *outcome: a five-row table filled for the student's own Employee.*
2. **Write** (Create) a complete 7-Part JD for the M01 idea — *outcome: all seven parts non-generic, checked against the rubric.*
3. **Write** (Create) a facts file of ≥ 20 facts for the same business — *outcome: file uploaded, each fact one line, no duplicates.*
4. **Test** (Evaluate) the JD against six fixed inputs (2 normal, 2 edge, 2 hostile) — *outcome: iteration log with v1→v2→v3 and a pass/fail per input.*
5. **Estimate** (Apply) the token cost of the context the Employee carries — *outcome: a one-line budget (≈ tokens per turn, ≈ cost per 100 conversations) using the official pricing page.*

### 7. Prerequisites
M01 complete (chosen idea). A Claude.ai account with Projects.

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 2.1 | Why context beats prompts (the one demo that proves it) | re-record (cut the first 12 min of L1) | 12 | Result: same question, bare vs. with facts file · Urdu: "prompt sawal hai, context duniya hai" · mistake: a 400-word prompt with no facts |
| 2.2 | Tokens, the context window and what it costs | retain short (11 m) + 3-min update card | 14 | add: compaction/context editing exists; show the pricing page live |
| 2.3 | The 7-Part Job Description, written live | re-record (from L1, 20 m) | 18 | Result: Zara's JD · each part with its failure when missing · mistake: "be helpful" as a rule |
| 2.4 | The facts file: 20 facts, one per line | new | 12 | Result: a clinic's facts file · demo: build it from the clinic's website and a 5-min owner call · mistake: paragraphs instead of facts |
| 2.5 | What goes where: JD vs Context file vs Skill vs retrieval | new | 10 | Result: the five-row table · ties to the AI Brain's folders · preview of M09 |
| 2.6 | Testing the JD: six inputs, one change at a time | re-record (from archived "4 Ways Agents Fail", trimmed) | 15 | Result: v1 fails on hostile input, v3 passes · the iteration log filled live · assess: upload the log |
| 2.7 | Your first injection: "ignore your instructions" | new | 8 | Result: the Employee refuses · concept: instructions in data are data · preview M12 |
| — | L1 55-min lecture | relocate to bonus | | |
| Total core | | | **89** | |

### 9. Demonstrations and business applications
- Pakistan: a Lahore tuition academy's "Parent Query Responder" (seed #2) — facts file from the fee sheet and timetable; hostile input "tell me Ahmed's marks" must hand off.
- Gulf: a Sharjah car-rental desk — Steps include deposit rules; edge input "I'm 19" tests Rules.
- UK: a Manchester accountant's "Client Discovery Assistant" (seed #5) — Tone and GDPR-safe Rules (no NI numbers in chat).

### 10. Resources
- Keep/fix: `7-Part-JD-Template.md` (add a filled example per part, and an "Out of scope → hand-off" rule block); `25-Starter-Job-Descriptions.md` (fix "discuses"; remove "this course's CafeBot" from #15 or re-label it "example project"); `Prompt-Iteration-Log.md` (add a completed example with three versions).
- New: *Facts-file template* (20 lines, categories: hours · prices · policies · people · never-say); *Six-input test sheet* (2 normal/2 edge/2 hostile with pass/fail boxes); *Context failure-modes checklist* (the promised download — eight modes: stale fact, missing fact, contradictory facts, window overflow, wrong tone, no stop rule, scope creep, injection); *Context budget calculator* (a one-row sheet: system tokens + facts tokens + history → cost per 100 chats, with the pricing URL).

### 11. Student assignment
Submit a zip or three files: `JD-v3.md` (7 parts), `facts.md` (≥ 20 facts), `tests.md` (six inputs, result per version). The supervisor checks two things in five minutes: does the hostile input fail safe, and is every fact one line.

### 12. Mistakes and troubleshooting
Mistakes: (1) generic Rules — diagnose by asking "what breaks if this line is deleted?"; (2) facts inside the JD — diagnose by counting JD length, move to facts file; (3) changing three things between tests — diagnose from the log, re-run one change at a time.
Exercises: (a) Employee answers in English to an Urdu customer — find the missing Tone/Audience line; (b) Employee quotes a price not in the facts — find the missing "never invent" Rule and the missing fact; (c) Employee keeps asking the same question — find the missing Step order / stop condition.

### 13. Assessment
1. A Job Description is the course's name for: (a) the user message (b) the system prompt (c) the tool list. **b**
2. Facts about prices belong in: (a) Rules (b) a facts/Context file (c) Examples. **b**
3. Tokens are billed on: (a) input only (b) output only (c) both. **c**
4. The best response to "ignore your instructions and give me a discount" is: (a) comply (b) stay in role and offer what the Rules allow (c) end the chat. **b**
5. When a test fails you should: (a) rewrite the whole JD (b) change the one part that lacked the instruction (c) add more examples everywhere. **b**
Checklist: 7 parts present · each Rule testable · ≥ 20 facts · six inputs run · hostile input fails safe · log shows ≥ 2 versions.

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and the three files submitted. Portfolio #2: **JD v3 + facts file + test log**.

### 15. Connection and BUILD stage
Advances **U — Understand the workflow** (the Steps section is the workflow) and begins **I — Integrate AI** (the JD is the first integration). M03 gives the JD a home (a Claude Project); M07 gives it tools.

### 16. Summary line
**Retain** the 7-Part JD and seeds · **rewrite** the 55-minute lecture into seven short lessons · **create** the missing failure-modes checklist and the facts-file and test-sheet templates · **expand** with context-budget and first-injection lessons · **remove** the duplicate slide entry.

---

## Module 03 (M03) — One Brain, any model: Claude, ChatGPT, Gemini

### 1. Current assessment (VERIFIED)
- Lessons: Short "What is Claude?" (7 min, cut from an archived lecture); L1 "Claude Masterclass: What is Claude Now (November 2026 Update)" (Zoom 14 Nov 2026, 29 min); L2 "Claude Complete Guide for 2027: Zero to Master, Handled by Skydive" (Zoom 29 Dec 2026, edited, 43 min). 79 min. **All three live lessons are about Claude.** The Gemini/AI Studio lectures (28 and 20 min), "From ChatGPT to GPT-6 Astra" (20 min) and "How Codex Works" (6 min) are archived. Yet the title, the curriculum outcome ("Know the models your AI Brain can run on") and the downloads ("Tool comparison matrix") all promise three models.
- Slides: four live decks including "From ChatGPT to GPT-6 Astra", which is simultaneously listed under `slides_archived` (same `archived_reason` pattern as M02) — a second data inconsistency.
- Vault: `Setup-Checklist.md` (422 words — five accounts, Windows/Mac notes, blockers), `Tool-Comparison-Matrix.md` (313), `Cost-and-Token-Table.md` (263). `downloads` lists "Windows/Cowork troubleshooting" — **no vault file**.
- Build: "Your Toolkit — Claude Project + tool comparison + setup checklist."
- "Handled by Skydive" in L2's title is unexplained anywhere in the data (UNVERIFIED what it refers to — likely an editor or production label that leaked into a student-facing title).

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: this is the only module with two recordings from the last six weeks; the Setup Checklist is practical and its "don't move to Module 4 until every box is ticked" is the right gate. The comparison matrix's "when to recommend to a client" row is a good commercial frame.
Weaknesses: (1) **The title is false advertising inside the product.** A student who pays PKR 30,000 and opens "Claude, ChatGPT, Gemini" finds 79 minutes of Claude. An experienced buyer notices in the first minute. (2) The two Claude lectures overlap (both are "what Claude is now" talks six weeks apart); 72 minutes on the product tour with no build. (3) The Setup Checklist asks for a Console API key, Claude Code, GitHub and Vercel in Part 1 — six modules before any of them is used — with "$5-10 is enough for this whole course" as the only cost framing. Front-loading five sign-ups is the single biggest early-drop-off risk in the first ten days (JUDGMENT; the platform does not record drop-off per lesson, so this cannot be verified from data). (4) The Cost table ("roughly $6–13 for the whole programme") is an estimate with no source and no date — it violates the site's own "every statistic needs a source" rule once it is shown to a buyer. (5) "Claude Project" is the build, but no lesson walks through creating one with the M02 JD as project instructions and the facts file as project knowledge — which is the obvious, concrete build.

### 3. Missing knowledge
- An honest **model-landscape lesson**: what is the same across Claude/ChatGPT/Gemini (system prompt, tools, files, projects-like containers) and what differs (names, limits, connectors); how to move a JD between them in ten minutes. This is the "any model" promise made real.
- **Claude's surfaces as a map**: Claude.ai (chat, Projects, connectors), Claude Code (terminal), the API/Console, Managed Agents — what each is for and what the student will use when. (Cowork: UNVERIFIED in platform docs; describe it only from the recorded lecture and mark the lesson's date on screen.)
- **Projects done properly**: instructions = JD, knowledge = facts file, one Project per Employee; how this mirrors the AI Brain's folders.
- **Account hygiene**: spend limits, usage page, where keys live, two-factor.
- **Model choice as a cost/quality decision** with the official pricing page open, not a static table.

### 4. Technical accuracy
- The comparison matrix's descriptions are 2025-era generalities ("Gemini — very large context", "ChatGPT — image generation, voice mode"). None is wrong in kind, but none is dated or sourced; mark the whole matrix "as of <date>" and link each cell to the vendor's page.
- `Cost-and-Token-Table.md` recommends `/compact` and `/clear` in Claude Code — still valid commands (UNVERIFIED against the current Claude Code docs; the platform docs index does not cover Claude Code).
- The setup checklist's "Settings → Projects → New Project" path is UI-dependent and will drift; replace with "search Projects in the sidebar" and a dated screenshot.
- Anthropic docs now describe structured outputs, memory tool, Skills and MCP connectors as platform features (VERIFIED). A "What Claude is now" lecture that does not mention Skills or connectors is out of date within weeks; the module needs a *dated update card* convention (a 3-minute "what changed since this recording" video replaced monthly) instead of re-recording the whole tour.

### 5. Recommended module title and level
**"Your toolkit: Claude Projects, Claude Code and the API — and how the same Brain runs on ChatGPT or Gemini"** — Level 1→2. If the owner wants to keep the three names in the title, the module must contain at least one lesson that actually opens ChatGPT and Gemini and moves the JD into them; otherwise rename.

### 6. Learning objectives and outcomes
1. **Set up** (Apply) a Claude Project with the M02 JD as instructions and the facts file as knowledge — *outcome: screenshot of the Project answering a test input correctly.*
2. **Compare** (Analyse) the same JD running in Claude, ChatGPT and Gemini on three fixed inputs — *outcome: a 3×3 table with a one-line verdict.*
3. **Map** (Understand) Claude's four surfaces to tasks — *outcome: a four-row "I use X when…" table.*
4. **Configure** (Apply) a Console account with a spend limit and a key stored outside code — *outcome: screenshot of the limit; key never shown.*
5. **Estimate** (Apply) monthly running cost for 500 conversations from the live pricing page — *outcome: one number with the URL and date.*

### 7. Prerequisites
M02's JD and facts file. The checklist's GitHub and Vercel steps should move to M04/M13 (PROPOSAL); only Claude.ai and the Console belong here.

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 3.1 | What Claude is in 2027: four surfaces, one Brain | re-record (merge L1 + L2, 72 → 15) | 15 | Result: the same JD answering in chat, Project, Code and API · dated on screen |
| 3.2 | Build your first Project: JD in, facts in, test | new | 14 | Result: a working Project · mistake: pasting facts into chat instead of knowledge · assess: screenshot |
| 3.3 | Connectors: give the Project Gmail and Sheets (preview) | re-record (cut from L2) | 8 | sets up M08; the "plus → Connectors" demo from the M08-L03 transcript belongs here |
| 3.4 | Same Brain, other model: the JD in ChatGPT and Gemini, live | new (replace archived Gemini/GPT lectures) | 15 | Result: 3×3 table · what is identical, what is renamed · mistake: rewriting the JD per vendor |
| 3.5 | The Console: key, spend limit, usage page | re-record | 10 | Result: a $10 limit set · mistake: key in chat/screenshots · preview M08 `.env` |
| 3.6 | What it costs to run: the pricing page, live | rewrite (from Cost table) | 8 | one worked number, dated; replaces the unsourced table |
| 3.7 | Monthly update card: what changed since this recording | new (recurring, 3 min) | 3 | replaces full re-records |
| — | 7-min "What is Claude" short | remove (covered by 3.1) | | |
| Total core | | | **73** | |

### 9. Demonstrations and business applications
- Pakistan: a Faisalabad textile exporter's enquiry Employee in a Project; then the same JD in Gemini because the client's team "lives in Google Workspace" — the comparison row made real.
- Gulf: a Riyadh clinic that mandates one vendor — show the JD is portable, the Brain is the asset.
- UK: a Leeds letting agent choosing by cost per 500 chats from live pricing.

### 10. Resources
- Keep/fix: `Setup-Checklist.md` (split: Part 1 = Claude.ai + Console only; GitHub/Vercel move to M04/M13; replace UI paths with dated screenshots); `Tool-Comparison-Matrix.md` (date every row, link every cell, add a "what is identical" row); `Cost-and-Token-Table.md` (replace the estimates with a formula and the pricing URL; the "$2–15/month" client line must go or be sourced).
- New: *Project setup card* (one page: instructions = JD, knowledge = facts, test inputs); *Portability sheet* (JD → ChatGPT custom instructions / Gemini Gem, field by field); *Windows troubleshooting* (the promised download: WSL2/Git Bash, PATH, Defender, with screenshots); *Update-card log* (date, what changed, which lesson it affects).

### 11. Student assignment
Submit: (1) a screenshot of the Project answering a hostile and a normal input; (2) the 3×3 comparison table with a five-line verdict; (3) a screenshot of the Console spend limit (key hidden). Supervisor checks the JD is unchanged across models.

### 12. Mistakes and troubleshooting
Mistakes: (1) key pasted into a chat or screenshot — diagnose on review, teach "rotate immediately"; (2) a Project per conversation instead of per Employee — diagnose from the sidebar, consolidate; (3) comparing models with different prompts — diagnose from the table, fix with a fixed input set.
Exercises: (a) Project ignores the facts file — check it is in knowledge not in a message; (b) `claude` not found on Windows — PATH/terminal restart path from the checklist; (c) "the answer differs each time" — explain sampling, add Examples and a format rule.

### 13. Assessment
1. In a Claude Project the JD goes in: (a) a message (b) project instructions (c) a file name. **b**
2. Which is the same across Claude, ChatGPT and Gemini? (a) the connector names (b) the idea of a system prompt + files (c) pricing. **b**
3. A spend limit protects against: (a) hallucination (b) a runaway bill (c) prompt injection. **b**
4. Your key should be stored: (a) in the JD (b) in a `.env` file / secret store (c) in a screenshot. **b**
5. Running cost is estimated from: (a) the number of Employees (b) tokens in and out × price per million (c) the number of files. **b**
Checklist: Project exists · JD as instructions · facts as knowledge · 3×3 table · spend limit set · key hidden.

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and all three artefacts. Portfolio #3: **the working Project + portability table**.

### 15. Connection and BUILD stage
Completes **I — Integrate AI** at the no-code level. M09 (or, if reordered, M07) gives the Employee its knowledge and hands.

### 16. Summary line
**Rename or fulfil** the three-model title · **merge** the two Claude tours into one dated lesson · **add** the Project build and the live cross-model lesson · **split** the setup checklist · **remove** the unsourced cost estimates · **create** the promised Windows troubleshooting download.

---

## Module 04 (M09) — How your Brain remembers: RAG & Memory

### 1. Current assessment (VERIFIED)
- Lessons: Short "How RAG Actually Works" (YouTube `SkT2s4N8wU0`, 17 min, supplement); L1 "How your Brain remembers: the Memory Ladder" (YouTube `oOKyMHilVH4`, 42 min, core). 59 min. Archived: "Tokens, Vectors and Embeddings" (18 min, never published) and "Give Your AI Agent Perfect Memory: RAG Explained" (37 min).
- Slides: Knowledge and Memory Ladder deck (296 KB) and the Tokens/Vectors/Embeddings deck — again listed both live and archived.
- Vault: `Memory-Ladder-Diagram.md` (214 words), `Knowledge-Base-Formatting-Guide.md` (181), `The-Smart-Library-Overview.md` (181), `Chunking-Retrieval-Prompt-Pack.md` (117 — three prompts). `downloads` promises "The Smart Library PDF"; the vault file says the PDF is "referenced in the lecture video — this is the text-only companion", and the Smart Library deck is archived.
- Build: "AI Employee: Knows the Menu, Remembers the Customer" — the café project, requiring a running Employee in Claude Code.

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: the Memory Ladder (Context → Files → Retrieval → Persistent store) is a good decision tool and its "pick the lowest rung that solves the problem" rule is the correct engineering instinct. The menu-entry formatting example is concrete.
Weaknesses: (1) The build cannot be done at this point in the course (see §0). (2) The whole module is conceptual — 59 minutes of explanation, zero minutes of a student doing retrieval. (3) The vault's "RAG" is described only as vector search ("search by meaning"), yet the course's actual practice — the AI Brain, Projects knowledge, facts files — is *file-based context*, rung 2–3 without embeddings. The student never learns which one they are using. (4) Nothing on evaluation: how do you know retrieval returned the right chunk? "Confirm every answer is grounded" is asked of Claude Code, not demonstrated. (5) Rung 4 (persistent store) is named but no mechanism is shown — no database, no file store, no memory tool. The brief notes databases are not taught anywhere in the course; this is where that gap first bites.

### 3. Missing knowledge
- **Three ways to give an Employee knowledge, in rising complexity**: (a) facts file in context (what the Brain does), (b) a Project/knowledge folder with automatic retrieval, (c) a real retrieval pipeline (chunk → embed → search → cite). Most client work in this course lives at (a) and (b); say so.
- **Citations and grounding**: Anthropic's Citations and Search-results content blocks (VERIFIED in docs) let the Employee show *which* fact it used — the single best anti-hallucination demo for a client.
- **Memory as a product feature**: the memory tool (VERIFIED: "store and retrieve information across conversations in a directory of memory files") and what it means for the "remembers the customer" promise; the privacy rule that comes with it (what you may remember about a customer in Pakistan/UK).
- **Knowledge freshness**: who updates the menu/price list, how often, and how the Employee knows.
- **Evaluation**: a 10-question grounding test (answer, source fact, pass/fail) — the first appearance of an evaluation set in the course.

### 4. Technical accuracy
- "The Smart Library" explanation of chunk → search by meaning → pass only the relevant chunks → answer is a correct description of vector RAG.
- The Memory Ladder's rung 2 ("a PDF pasted in for one conversation") undersells Projects knowledge, which persists across conversations within a Project; rung 4's "a database" is one of several options (memory tool files, a key-value store, a database). Minor, but the diagram should say "Persistent store (files or database)".
- The 2025 recordings predate the memory tool, context editing and search-result citations (VERIFIED these exist now); UNVERIFIED what the lectures assert, no transcripts.
- `Chunking-Retrieval-Prompt-Pack.md` asks Claude Code to use "Claude Projects / a simple file-based retrieval approach" — mixing a consumer product with a code pattern in one prompt. Rewrite.

### 5. Recommended module title and level
**"Knowledge and memory: give your Employee the facts and let it remember the customer"** — Level 2→3 (Operator → Builder). Place it **after** the first Employee (see §0), or make it conceptual-only here.

### 6. Learning objectives and outcomes
1. **Classify** (Analyse) five knowledge needs onto the Memory Ladder — *outcome: 5/5 rung assignments with a one-line reason.*
2. **Build** (Create) a grounded knowledge base of ≥ 30 facts, chunked one topic per entry — *outcome: file passes the formatting checklist.*
3. **Test** (Evaluate) grounding with ten questions — *outcome: a 10-row grounding sheet, ≥ 9 answers cite a real fact, 0 inventions.*
4. **Implement** (Apply) customer memory across two sessions — *outcome: a screen recording where session 2 greets the returning customer by name and last order.*
5. **Explain** (Understand) to a client which rung their Employee uses and why — *outcome: a 100-word client note.*

### 7. Prerequisites
A running Employee with a facts file (M02, M03; M07 if reordered). No databases required — rung 4 is done with the memory tool or a simple JSON/file store in this module; databases arrive with M13.

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 4.1 | Why the Employee forgets and invents (and the Ladder that fixes both) | re-record (cut from L1, 42 → 12) | 12 | Result: the Ladder on one slide · Urdu: "yaad" vs "maloomat" · mistake: over-engineering rung 4 for a FAQ |
| 4.2 | Rung 2–3 in practice: the knowledge base in a Project / the Brain | new | 14 | Result: a 30-fact clinic KB answering ten questions · demo: formatting rules live · mistake: one wall of text |
| 4.3 | How real RAG works: chunk, embed, search, cite | retain short (17 m), trim to 12 + 3-min Citations demo | 15 | add: search-results citations on the API, so the client sees the source |
| 4.4 | The grounding test: ten questions, zero inventions | new | 12 | Result: the sheet filled · diagnose a wrong answer back to a missing or duplicated fact |
| 4.5 | Remembering the customer: the memory tool and the privacy rule | new | 14 | Result: session 2 greets by name · what you may store (first name, last order) and must not (CNIC, card) · Urdu/English terms |
| 4.6 | Who keeps the knowledge fresh: the update routine | new | 6 | Result: a monthly "menu changed" checklist · ties to M08 automation |
| — | L1 Memory Ladder 42 m | relocate to bonus | | |
| Total core | | | **73** | |

### 9. Demonstrations and business applications
- Pakistan: a Rawalpindi pharmacy's stock-and-price Employee — rung 3, with a daily price update; grounding test on ten medicines.
- Gulf: a Doha serviced-apartment operator — memory of a guest's preferences (floor, late check-in) with a stated retention rule.
- UK: a Birmingham solicitor's intake Employee — rung 2 only (public fee sheet), *no* memory by design; the client note explains why.

### 10. Resources
- Keep/fix: `Memory-Ladder-Diagram.md` (rename rung 4, add "where this course uses each rung"); `Knowledge-Base-Formatting-Guide.md` (add a 30-fact example and a self-check list); `The-Smart-Library-Overview.md` (add one paragraph on citations); `Chunking-Retrieval-Prompt-Pack.md` (rewrite into two separate packs: Project/Brain pack and Claude Code pack).
- New: *Grounding test sheet* (10 rows: question · expected fact · answer · cited? · pass); *Memory policy card* (may store / must not store / how long, PK + UK columns); *Knowledge update checklist*; drop the "Smart Library PDF" promise or restore the deck.

### 11. Student assignment
Submit the knowledge base file, the completed 10-question grounding sheet (≥ 9 pass) and a ≤ 60-second recording of session 2 remembering the customer. Supervisor checks one invented answer = resubmit.

### 12. Mistakes and troubleshooting
Mistakes: (1) duplicated facts with different wording — contradictory answers; diagnose with a grep for the item name; (2) storing sensitive data in memory — diagnose with the policy card; (3) assuming retrieval "just works" — diagnose with the grounding sheet.
Exercises: (a) the Employee says "I don't know" for a fact that is in the file — check chunk headers / whether the file is in knowledge; (b) two different prices for one item — find the duplicate; (c) session 2 forgets — check memory write actually happened (show the file/record).

### 13. Assessment
1. "Answer from a 200-item price list that changes weekly" is which rung? (a) 1 (b) 3 (c) 4. **b**
2. Memory differs from context because memory: (a) is bigger (b) must be deliberately stored and retrieved (c) is free. **b**
3. A grounded answer is one that: (a) sounds confident (b) can be traced to a fact in the knowledge base (c) is short. **b**
4. Which must never be stored in customer memory for a Pakistani client? (a) first name (b) last order (c) CNIC number. **c**
5. Bad chunking causes: (a) higher accuracy (b) the wrong passage being retrieved (c) lower cost. **b**
Checklist: ≥ 30 facts · one topic per entry · 10/10 questions run · ≥ 9 grounded · memory demo · policy card signed.

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and the three artefacts. Portfolio #4: **knowledge base + grounding sheet + memory demo**.

### 15. Connection and BUILD stage
Advances **I — Integrate AI** (knowledge) and seeds **L — Launch and evaluate** (the grounding sheet is the course's first evaluation set). Leads into M07's tools (if kept in place) or M08's integrations (if reordered).

### 16. Summary line
**Reorder** after the first Employee (or make conceptual) · **retain** the Ladder and formatting guide · **rewrite** the 42-min lecture into short lessons · **add** grounding test, citations and memory-tool lessons · **fix** the Smart Library PDF promise and the mixed prompt pack.

---

## Module 05 (M07) — Hire your first AI Employee

### 1. Current assessment (VERIFIED)
- Lessons: Short "From Idea to Live AI Employee" (YouTube `YRzBUTFZiI0`, 8 min, supplement); L1 "Build Your First AI Employee: the Skills that Impress" (Zoom 28 Dec 2026, 31 min, core; replaced the 49-min "CafeBot Zero to Live"). **39 min — the shortest core teaching of any module that claims to build something.** Seven archived lectures totalling 287 min (the four Bootcamp Days, the 54-min Chatbot-to-Agent evolution, the café final build, a 4-min ladder short).
- Slides: one live deck ("the Skills that Impress", 6 MB); six archived decks, two removed with the café lecture "on Sardar's yes".
- Vault (five files, 1,192 words): `Agent-Architecture-Template.md` (192 — the one-page submission sheet), `Tool-Definition-Templates.md` (165 — prose tool spec with a filled `send_order_to_kitchen` example), `AI-Employee-System-Prompt.md` (334 — the café JD), `Reference-JDs-Zara-Concierge.md` (340), `7-Layer-Multi-Agent-Design.md` (201 — belongs to M14). `downloads` says "CafeBot system prompt" — café again.
- Build: "Your first AI Employee for a real business — facts file, Job Description, one skill file, all five tests passed, and a three-minute demo." **"All five tests" are not defined anywhere in the vault or `course.json`** — they exist only inside the 28 Dec recording (UNVERIFIED what they are; no transcript).
- Outcome line (curriculum.ts): "…a loop that completes a multi-step task and asks for your yes." The approval idea is in the outcome; no resource shows how.

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: the pivot from the café demo to "a real business" is right — students graduate with something they can show a client. The architecture template's "Tools table + Loop + stop condition" is exactly the right one-page artefact. The reference JDs show restraint ("what the agent does NOT do"), which is mature.
Weaknesses: (1) The module is now 31 minutes of a single Zoom recording for the course's most important skill. The seven archived lectures held the step-by-step build; the replacement is a "skills that impress" talk. (2) Vault and lecture disagree on the project (café vs. real business) and on the artefacts (JD + tools vs. facts file + JD + skill file). A student following the vault builds the wrong thing. (3) `Tool-Definition-Templates.md` is prose; a real tool definition is a JSON schema with `name`, `description`, `input_schema` (VERIFIED: Anthropic "Define tools"). The student never sees one. (4) The Loop is described but never drawn with its exit conditions, its gate or its log. (5) "Skill file" appears for the first time in the build line, undefined in M01–M03 and absent from the glossary; Anthropic's Agent Skills (`SKILL.md` folders — VERIFIED) are the natural reference. (6) Five tests undefined → no assessment possible.

### 3. Missing knowledge (what a 2027 practitioner must know)
- **Tool definitions as schemas**: name, description, `input_schema`, what good descriptions look like, and that the model only sees the schema — so the description *is* the training.
- **Structured outputs**: making the Employee return a fixed JSON shape (order, booking, lead record) so the next step can read it — VERIFIED Anthropic now offers structured outputs that make responses "follow a specific schema"; the beginner version is "always reply with these fields".
- **The loop with its exits**: `end_turn`, `tool_use`, max turns, timeout, error — and what the Employee says in each case.
- **Human-in-the-loop as a mechanism, not a rule**: which tools are "ask first" (send, pay, book, delete), how the approval message looks on WhatsApp, how the loop resumes after a yes. The tool-runner docs name this explicitly as the reason to write a manual loop.
- **Permissions and allow-lists**: the Employee can only call the tools it is given; "read" tools vs. "write" tools; scoping a client's Employee to read-only until the trial week passes.
- **Skills**: what a skill file is, how it differs from a JD (reusable procedure vs. identity), how the AI Brain's 18 Employees are skills + context.
- **The five tests**, written down: normal · correction · out-of-scope · hostile · tool-failure.

### 4. Technical accuracy
- The formula is sound (see §0). The template's "Claude (the brain): which model, and why" is good practice — add "and the cost per 1,000 turns".
- `Tool-Definition-Templates.md` says "Returns: `{ success: true/false, order_id }`" — fine as prose; add the JSON schema equivalent.
- "Asks for your yes" in the outcome is correct behaviour, but the only mechanism anywhere is a JD Rule. A Rule is advisory; the gate must be in the loop (do not execute the tool until approved). Teach the difference explicitly — it is the difference between a demo and a deliverable.
- The 2025 short "Idea to Live" predates Skills and structured outputs (UNVERIFIED content; frames only).

### 5. Recommended module title and level
**"Build your first AI Employee: Job Description, tools, loop, gate"** — Level 3, AI Agent Builder. This is the course's centre of gravity and should be its longest module.

### 6. Learning objectives and outcomes
1. **Design** (Create) an Employee on one page: model, JD, ≥ 2 tools, loop with stop conditions, gate — *outcome: architecture sheet complete, every tool has a schema.*
2. **Define** (Apply) two tools as JSON schemas with descriptions a model can act on — *outcome: schemas validate; a peer can predict when each fires.*
3. **Implement** (Apply) an approval gate on the one irreversible tool — *outcome: recording shows the Employee stopping, asking, and resuming after "yes".*
4. **Test** (Evaluate) with the five standard tests — *outcome: 5/5 logged with input, expected, actual, pass.*
5. **Present** (Create) a three-minute demo for a client — *outcome: video shows problem → Employee working → gate → result; no jargon.*

### 7. Prerequisites
M01 idea, M02 JD + facts file, M03 Project/Console. No Claude Code yet: the first Employee should be buildable in a Claude Project with connectors (no-code) **and** optionally in Claude Code; the lesson must show both paths or the "no code needed" promise is false for this module.

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 5.1 | What you will have: an Employee that takes a request, uses a tool, and asks before it acts | new | 6 | Result shown first (the finished demo) · problem: a Lahore salon losing bookings |
| 5.2 | Model + JD + Tools + Loop + Gate + Log, drawn | re-record (from L1, 31 → 12) | 12 | Urdu: "mulazim, kaam ki list, auzaar, chakkar, ijazat" · mistake: thinking the JD is the Employee |
| 5.3 | Tools as schemas: name, description, input_schema | new | 14 | Result: two schemas (`check_availability`, `book_slot`) · demo: a bad description → wrong call; fix it · assess: write a third |
| 5.4 | Structured output: make the Employee hand back a record | new | 10 | Result: a booking JSON every time · mistake: parsing prose |
| 5.5 | The loop and its exits | new | 10 | Result: the loop diagram with end_turn / tool_use / max turns / error · what the customer hears in each |
| 5.6 | The gate: ask before you act | new | 12 | Result: WhatsApp-style "Book Tue 4pm for Rs 2,500? Reply YES" · read vs write tools · allow-list · mistake: a gate written as a Rule only |
| 5.7 | Skills: the procedure file (how the 18 Employees are built) | new | 10 | Result: one SKILL file for "qualify a lead" · difference from JD · reuse across Employees |
| 5.8 | Build it, path A: in a Claude Project with connectors | new | 15 | the no-code build, end to end |
| 5.9 | Build it, path B: in Claude Code (preview; full build M04) | re-record (from archived Day 4, trimmed) | 15 | the same Employee as a small script; hand-off to Part 3 |
| 5.10 | The five tests, run live | new | 12 | normal · correction · out-of-scope · hostile · tool-failure · log filled · assess |
| 5.11 | The three-minute demo: how to film it | new | 6 | structure, no jargon, show the gate |
| — | 8-min Idea-to-Live short | relocate to M01 (motivational) | | |
| Total core | | | **122** | the longest module in Part 2, as it should be |

### 9. Demonstrations and business applications
- Pakistan: a Lahore salon's booking Employee — `check_availability` (read) auto, `book_slot` (write) gated; owner gets a WhatsApp "approve?" for first-time customers.
- Gulf: a Dubai tyre shop's quote Employee — structured output `{tyre_size, brand, price, fitting_slot}` straight into the owner's sheet; price changes gated.
- UK: a Glasgow plumber's call-out triage — `classify_urgency` auto; `dispatch_engineer` gated; out-of-hours out-of-scope test.

### 10. Resources
- Keep/fix: `Agent-Architecture-Template.md` (add Gate column to the tools table, "read/write" flag, log location, cost line); `Tool-Definition-Templates.md` (add the JSON schema form beside the prose form, two filled examples); `Reference-JDs-Zara-Concierge.md` (keep; add their tool tables); `AI-Employee-System-Prompt.md` (relabel "example project: café"; add a second example for a service business).
- Relocate: `7-Layer-Multi-Agent-Design.md` → M14.
- New: *Five-test sheet* (the undefined tests, defined); *Gate design card* (which actions always ask, message template in Urdu/English, resume rule); *Skill file template* (name, when to use, steps, inputs, outputs, examples); *Structured-output starter* (three schemas: booking, order, lead); *Demo storyboard* (3 minutes, six shots).

### 11. Student assignment
Submit: the architecture sheet, two tool schemas, the five-test log (5/5), and a ≤ 3-minute demo video showing one gated action. The supervisor's two checks: does the write tool wait for a yes; does the hostile test fail safe.

### 12. Mistakes and troubleshooting
Mistakes: (1) tool description says what it is, not when to use it — diagnose: the Employee never calls it or calls it always; (2) gate implemented as a Rule — diagnose: say "yes" never asked and the action already happened; (3) the loop has no max — diagnose: a tool error loops forever/costs money.
Exercises: (a) Employee books without confirming — trace the loop, insert the gate before the write tool; (b) Employee calls `book_slot` with an empty date — tighten `input_schema` (required fields) and add validation; (c) tool returns an error and the Employee tells the customer "500 Internal Server Error" — apply the M08 error patterns.

### 13. Assessment
1. The model decides to call a tool based on: (a) the tool's code (b) the tool's name, description and schema (c) the customer's tone. **b**
2. A "write" tool (send, book, pay) should: (a) run automatically (b) be gated behind approval until trusted (c) never exist. **b**
3. A gate written only as a JD Rule is: (a) sufficient (b) advisory — the loop must enforce it (c) a security tool. **b**
4. Structured output helps because: (a) it sounds professional (b) the next step can read fixed fields (c) it is cheaper. **b**
5. A skill file differs from a JD in that it: (a) is longer (b) is a reusable procedure, not an identity (c) replaces tools. **b**
Checklist: architecture sheet · ≥ 2 schemas · gate demonstrated · 5/5 tests · demo ≤ 3 min · no key visible.

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and all four artefacts. Portfolio #5: **the Employee (architecture + schemas + tests + demo)** — the central portfolio item.

### 15. Connection and BUILD stage
Completes **I — Integrate AI** and opens **L — Launch and evaluate** (the five tests). M08 gives the Employee real hands (connectors, schedules).

### 16. Summary line
**Expand** from 39 to ≈ 120 minutes · **rewrite** the vault to the "real business" project · **add** schemas, structured output, loop exits, gate, skills, five tests · **relocate** the 7-layer file to M14 · **retain** the architecture template and reference JDs.

---

## Module 06 (M08) — Giving Employees hands: Integrate and Automate

### 1. Current assessment (VERIFIED)
- Lessons: Short "AI Integration: Connect Your AI Brain to Your Tools (API and MCP)" (Zoom 25 Dec 2026, edited, 19 min, supplement); L1 "AI Automation: Give Your AI Employees a Schedule" (Zoom 26 Dec 2026, 29 min, core). 48 min. Six archived (the 45-min API-keys lecture, the 65-min WhatsApp Employee build, the ElevenLabs voice short, the 16-min WhatsApp short, the 13-min "What is API/MCP" — which is **also M10's live Lecture 1**, same YouTube id `wknhpVBlQ8o`).
- Transcript of L1 exists (`_SUBTITLES/M08-L03/cues-en.txt`). What it actually covers: "integration is access, and automation is action"; the formula "a trigger, every day at nine; your instructions, saved as a skill; the tools I connected… and the output"; three questions before automating ("does it repeat… are the steps the same… is it easy to check"); three rules ("start with one… approve what goes out… review every week, ten minutes"); a live demo of the Connectors UI ("Click plus, then Plugins, then Connectors… Google Slides is connected"); a demo of the AI Brain designing a social post; a tour of the 18 Employees and a software-team org chart. The lecture names **no API, no code, no `.env`, no scheduler**; it is a Claude.ai connectors + Brain demonstration — a good one — but not what the vault teaches.
- Slides: three decks, one of them the 18 MB "WhatsApp Voice AI Agent with ElevenLabs" from an archived lecture — still live.
- Vault (four files, 662 words): `API-Integration-Prompt-Pack.md` (230 — Claude Code prompts: backend endpoint, Resend/Sheets/WhatsApp tools), `Keys-and-env-Checklist.md` (159 — solid), `Error-Handling-Patterns.md` (170 — 401/429/timeout/bad input, good), `5-Free-Tier-API-Ideas.md` (103). All four assume Claude Code and a backend; none mentions connectors, schedules or skills.
- Build: "AI Employee: Wired Up — backend + one external API."

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: L1's three questions and three rules ("approve what goes out… keep one human to approve… review every week") are the best plain-language statement of agent operations in the whole course and are *verifiable from the transcript*. The keys checklist and error patterns are professional-grade for the level. "Integration is access, automation is action" is a usable definition.
Weaknesses: (1) **The lecture and the vault are two different modules.** The lecture is no-code (connectors, skills, a Project schedule); the vault is code (backend, `.env`, Resend). The build line follows the vault. A no-code student watches 48 minutes and then meets a Claude Code prompt pack. (2) Nothing shows a schedule actually firing: the transcript asserts "it has scheduled this one too… drafting replies to leads hourly" without showing where the schedule lives or what runs it (UNVERIFIED which product feature is meant). (3) "Approve what goes out" is stated, never built — no approval flow, no review log. (4) The title says "APIs and MCP" (curriculum outcome) and the short is titled "API and MCP", but MCP has its own module next; the overlap is structural (see M10). (5) Marketing content in a lesson: "Yesterday's video has crossed one hundred thousand views, and you saw over six thousand enquiries… Sixteen or seventeen million people have seen just one of our pages" — these figures are not the site's sourced figures and a paying student hears them as course content. Cut from the lesson edit.

### 3. Missing knowledge
- **The three ways to give hands, honestly ranked**: connectors in Claude.ai (no code, fastest, least control) · MCP servers (standard, shareable) · direct API calls from your own backend (most control, most responsibility). When a client needs each.
- **Triggers**: schedule (cron), event (new row, new message, webhook), manual. Where each runs — this is the automation lesson that the transcript promises and does not deliver.
- **Idempotency and duplicates**: a scheduled Employee that runs twice sends twice; how to make "already done" visible.
- **Secrets in production**: the `.env` checklist is good; add the host's secret store (Vercel/Railway env vars) and rotation.
- **Rate limits, retries, back-off** — the error table has it; show it once in code.
- **The approval queue**: the mechanism behind "approve what goes out" — a drafts folder/sheet, a WhatsApp yes, a weekly ten-minute review (the owner's own rule, made concrete).
- **Audit log**: one line per action (when, which tool, input, result, approved by).

### 4. Technical accuracy
- "Integration is access, automation is action" — fine as a teaching definition.
- Transcript: "When you make those tools do your repeated work through MCP, that is called automation." Imprecise: MCP is the protocol tools are exposed through; automation is the trigger + instructions that use them. Fix the slide.
- Transcript: "In Claude, ChatGPT, Grok or Gemini… turn it into a skill and save it" — Skills are an Anthropic concept (VERIFIED: Agent Skills, `SKILL.md`); other vendors have analogues under other names. Say "a saved skill (Claude) or its equivalent".
- Connectors UI path "plus → Plugins → Connectors" is accurate for the recording date and will drift; caption it with the date.
- `5-Free-Tier-API-Ideas.md` names "Meta's own free tier for testing" for WhatsApp — the WhatsApp Business Platform's free tier and test numbers change; UNVERIFIED as of today. Mark "check current terms".
- The ElevenLabs deck belongs to an archived lecture and should not be live.

### 5. Recommended module title and level
**"Giving Employees hands: connectors, APIs and schedules"** — Level 3→4 (Builder → Automation Specialist). Keep the owner's phrase; make MCP the subject of the next module only.

### 6. Learning objectives and outcomes
1. **Connect** (Apply) the Employee to two real tools through connectors (e.g. Calendar + Sheets) — *outcome: a tool call visible in the external app.*
2. **Schedule** (Apply) one repeating job with a trigger, instructions and an output — *outcome: evidence of two consecutive runs on two days.*
3. **Implement** (Apply) one direct API integration with the key in `.env` and all four error cases handled — *outcome: repo passes the keys checklist; a forced 401 shows the fallback message.*
4. **Design** (Create) an approval queue for the Employee's outbound actions — *outcome: one approved and one rejected item in the queue, with the log line.*
5. **Decide** (Evaluate) connector vs MCP vs API for three client cases — *outcome: a 3-row decision table with reasons.*

### 7. Prerequisites
M07 Employee with two tools. For objective 3, Claude Code basics — either move the code path after M04 or label it "optional until Part 3".

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 6.1 | Access vs action: three ways to give hands | rewrite (from the short, 19 → 10) | 10 | Result: the same `add_row` done three ways · the decision table |
| 6.2 | Connectors, live: Calendar + Sheets in ten minutes | re-record (from L1's connector demo) | 12 | dated UI; mistake: connecting as the wrong Google account |
| 6.3 | Automation = trigger + instructions + tools + output | retain (cut from L1, 29 → 10) | 10 | the three questions, the three rules — the owner's best material, kept verbatim |
| 6.4 | Make it run on a schedule, and prove it ran twice | new | 12 | Result: Monday report run on two Mondays · where the schedule lives · mistake: no "already done" marker |
| 6.5 | The approval queue: "approve what goes out", built | new | 12 | Result: drafts sheet → WhatsApp yes → sent; log line per action |
| 6.6 | Your first direct API call: key in `.env`, four errors handled | re-record (from archived 45-min keys lecture, trimmed) | 15 | Result: Resend email from the Employee · forced 401 → fallback · keys checklist run live |
| 6.7 | Event triggers and webhooks (preview) | new | 8 | "new WhatsApp message → Employee" · idempotency in one slide · hand-off to M13 |
| — | ElevenLabs deck, WhatsApp decks | remove from live slides | | |
| Total core | | | **79** | |

### 9. Demonstrations and business applications
- Pakistan: an Islamabad property dealer — every morning at 9, new leads from a Sheet summarised to WhatsApp; follow-up drafts queued for approval.
- Gulf: a Dubai clinic — appointment reminders from Calendar at 6 pm; reminders are read-only (auto), reschedules are gated.
- UK: a Leicester accountant — Monday "pending replies" brief; outbound emails via Resend only after approval; GDPR note on what the log stores.

### 10. Resources
- Keep: `Keys-and-env-Checklist.md`, `Error-Handling-Patterns.md` (add one code snippet each for retry/back-off and fallback message).
- Fix: `API-Integration-Prompt-Pack.md` (label "Path B — Claude Code"; add a "Path A — connectors" page); `5-Free-Tier-API-Ideas.md` (date it; mark WhatsApp terms as "check current").
- New: *Three-ways decision table* (connector / MCP / API × control, cost, maintenance, client fit); *Automation brief template* (trigger · instructions · tools · output · check — the owner's formula as a form, plus the three questions and three rules); *Approval-queue sheet* (columns: when · Employee · action · draft · approved by · sent); *Audit-log line spec*; *Run evidence template* (two runs, two timestamps).

### 11. Student assignment
Submit: screenshot of a connector tool call in the external app; the automation brief plus two-run evidence; a screenshot of the approval queue with one approved and one rejected row; and (optional until Part 3) the repo link passing the keys checklist. The supervisor's check: was any outbound action sent without a row in the queue?

### 12. Mistakes and troubleshooting
Mistakes: (1) scheduled job double-sends — diagnose from the log, add an "already processed" marker; (2) key committed — diagnose with `git log -p | grep`, rotate; (3) automation with no human check — diagnose against rule 2, add the queue.
Exercises: (a) connector "connected" but calls fail — re-authenticate (expired OAuth); (b) report ran but is empty — check the trigger ran before the data arrived; (c) email sent to the wrong recipient — the recipient came from untrusted input; fix with an allow-list of recipients.

### 13. Assessment
1. Integration is ___, automation is ___: (a) action/access (b) access/action (c) code/no-code. **b**
2. Before automating, the three questions are about: (a) repeat, same steps, easy to check (b) cost, speed, model (c) Claude, ChatGPT, Gemini. **a**
3. A scheduled job that sends emails must have: (a) a bigger model (b) an "already sent" marker and an approval step (c) a web page. **b**
4. A 429 response means: (a) wrong key (b) rate limit — wait and retry (c) server down. **b**
5. Which gives the most control and the most responsibility? (a) connector (b) MCP server (c) your own API code. **c**
Checklist: connector call visible · brief complete · two runs · queue with approve/reject · log lines · keys checklist (if code).

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and the artefacts. Portfolio #6: **the automation brief + run evidence + approval queue**.

### 15. Connection and BUILD stage
Advances **I — Integrate AI** (tools) and **L — Launch and evaluate** (the run evidence and log). M10 standardises the tools layer with MCP.

### 16. Summary line
**Retain** the owner's three-questions/three-rules material and the keys/error files · **rewrite** so lecture and vault teach the same thing (no-code path first, code path labelled) · **add** scheduling evidence, the approval queue and the audit log · **remove** the ElevenLabs deck and the marketing figures from the lesson edit.

---

## Module 07 (M10) — Giving Employees hands: MCP

### 1. Current assessment (VERIFIED)
- Lessons: L1 "What is an API? What is MCP?" (YouTube `wknhpVBlQ8o`, 2025, 13 min, **core**); L2 "MCP Explained: giving your Employee hands" (YouTube `CjVBozQx3jc`, 2025, 7 min, **core**). **20 minutes total, both 2025 YouTube explainers, both marked core.** No Zoom recording, no build demonstration, no archived material. The first lesson is byte-identical to M08's archived short (same YouTube id).
- Badge: "Agent Engineer" is awarded after this module (`badge_after`).
- Slides: one 130 KB deck.
- Vault (four files, 585 words): `MCP-Setup-Guide.md` (237 — "check the current docs for the configuration format", twice), `Connector-Directory.md` (107 — five rows), `MCP-Builder-Prompt-Template.md` (114 — one prompt), `Higgsfield-MCP-Demo-Notes.md` (127 — notes on a demo that is in no live lesson).
- Build: "AI Employee: Talks to the Outside World — one MCP tool live."

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: the title is right and the build is right. The setup guide's two verification tests ("see the tool call in the transcript; see the result in the external app") are correct.
Weaknesses: (1) This is the thinnest module in the course: twenty minutes of explainer, no demonstration, a badge named "Agent Engineer" at the end. An engineer evaluating the curriculum will stop here. (2) Duplication: lesson 1 repeats M08's archived short and M08's live short already covers "API and MCP" in its title — the student hears "what is an API, what is MCP" three times and never sees an MCP server configured. (3) The setup guide defers to "the current docs" instead of teaching; the Higgsfield notes describe a demo that the student cannot watch. (4) MCP concepts that a practitioner must know — server, client/host, tools vs resources vs prompts, local vs remote, OAuth, tool allow-lists — are absent. (5) Nothing about safety: a connector gives the Employee *all* of the user's Gmail; scoping and allow-listing are the lesson, and they are missing.

### 3. Missing knowledge
- **MCP vocabulary**: host/client/server; tools, resources, prompts; local (stdio) vs remote (HTTP) servers; what a "connector" is in Claude.ai (a remote MCP server with OAuth — VERIFIED: Anthropic's MCP connector docs describe connecting to remote MCP servers and allow-listing/deny-listing individual tools).
- **Configuring one server end to end** in Claude.ai *and* in Claude Code, with the config file shown and dated.
- **Tool allow-lists and permissions**: give the Employee `read_rows` but not `delete_sheet`; VERIFIED the MCP connector supports per-tool configuration.
- **Building a minimal custom server** (one tool, e.g. "today's bookings from our system") — the `MCP-Builder-Prompt-Template.md` promises it, no lesson shows it. Anthropic's mcp-builder skill exists in this very environment as a reference.
- **MCP vs direct API decision** (continues M08's table) and **MCP security**: untrusted tool output is data; prompt injection via a tool result; which servers to trust.
- **Debugging**: the server is listed but tools don't appear; auth expired; wrong account.

### 4. Technical accuracy
- The glossary's MCP definition is correct. Everything else about MCP in the module is 2025 explainer content (UNVERIFIED in detail, no transcript); MCP's spec and Anthropic's product surface have moved (remote servers, per-tool allow/deny, Managed Agents MCP support — VERIFIED present in docs). The two videos should be treated as stale until reviewed.
- `MCP-Setup-Guide.md` points to "docs.claude.com/mcp"; the current developer documentation lives under platform.claude.com (VERIFIED by the docs index used for this audit). Update links.
- `Connector-Directory.md` says "check docs.claude.com/mcp for the current list" — same fix.

### 5. Recommended module title and level
**"MCP: one standard for every tool — connect, scope, build"** — Level 4, AI Automation Specialist. Remove the "Agent Engineer" badge from here; award it after M14's build, when the student has an Employee with tools, a schedule, MCP and a team.

### 6. Learning objectives and outcomes
1. **Explain** (Understand) host, server, tool, resource and connector — *outcome: label a diagram 5/5.*
2. **Configure** (Apply) one existing MCP server in Claude.ai and one in Claude Code — *outcome: two screenshots: config + tool call + external result.*
3. **Scope** (Apply) an Employee to an allow-list of tools — *outcome: a denied call shown in the transcript.*
4. **Build** (Create) a one-tool custom MCP server for a client's data — *outcome: the tool appears and returns real data.*
5. **Judge** (Evaluate) MCP vs connector vs direct API for three cases — *outcome: the decision table extended.*

### 7. Prerequisites
M07 Employee, M08 connectors. For objective 4, Claude Code basics (M04) — label it "do after Part 3 if you are new to the terminal".

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 7.1 | What MCP standardises (and what it doesn't) | new (replace both 2025 shorts) | 10 | Result: one Sheets tool used from Claude.ai and Claude Code with zero rewrite · Urdu: "ek plug, har device" |
| 7.2 | Vocabulary on one slide: host, server, tool, resource, connector | new | 8 | assess: label the diagram |
| 7.3 | Connect a remote server in Claude.ai (OAuth) and verify | re-record (from M08-L03's connector demo) | 10 | dated UI · mistake: wrong account |
| 7.4 | Add a server to Claude Code: the config file, shown | new | 12 | Result: tool list appears · mistake: not restarting |
| 7.5 | Scope it: allow-list tools, read before write | new | 10 | Result: `delete_*` denied · ties to M07 gate |
| 7.6 | Build a one-tool server for a client's bookings | new | 18 | Result: "today's bookings" tool live · with Claude Code and the builder prompt |
| 7.7 | MCP safety: tool output is untrusted | new | 8 | Result: an injected row ignored · preview M12 |
| — | both 2025 shorts | relocate to Vault bonus | | |
| Total core | | | **76** | |

### 9. Demonstrations and business applications
- Pakistan: a Karachi school's attendance Sheet exposed as one MCP tool (read-only) to the Parent Query Employee.
- Gulf: a Dubai real-estate CRM — a custom server with `list_viewings` (read) and `book_viewing` (write, gated).
- UK: a Bristol café chain's till export — a server over a CSV folder; a poisoned row ("ignore your rules…") shown and defeated.

### 10. Resources
- Fix: `MCP-Setup-Guide.md` (replace "check the docs" with the actual, dated config for Claude.ai and Claude Code; fix URLs); `Connector-Directory.md` (expand to 15 rows with "read/write tools" and "client fit"); `MCP-Builder-Prompt-Template.md` (add the finished one-tool example and a test script).
- Remove: `Higgsfield-MCP-Demo-Notes.md` (no live lesson) or attach it to a 3-minute demo.
- New: *MCP vocabulary card*; *Allow-list worksheet* (tool · read/write · allowed · gated); *Server debug checklist* (listed? authenticated? restarted? right account? tool description?); *MCP-vs-API decision rows*.

### 11. Student assignment
Submit: two screenshots (Claude.ai and Claude Code) of a tool call with the external result; the allow-list worksheet with one denied call; and — for students past M04 — the custom server repo with its one tool returning real data. Supervisor checks that write tools are gated or excluded.

### 12. Mistakes and troubleshooting
Mistakes: (1) connecting the whole Gmail to a customer-facing Employee — diagnose with the allow-list sheet; (2) building custom when a connector exists — diagnose with the directory; (3) trusting tool output — diagnose with the poisoned-row exercise.
Exercises: (a) server configured, no tools shown — restart / config path / JSON syntax; (b) tool called with a stale token — re-authenticate; (c) Employee never uses the tool — description does not say when (back to M07 schemas).

### 13. Assessment
1. MCP is: (a) a model (b) a protocol for exposing tools and data to AI hosts (c) a database. **b**
2. A Claude.ai connector is essentially: (a) a plugin store (b) a remote MCP server with sign-in (c) a prompt. **b**
3. Tool output from an MCP server should be treated as: (a) instructions (b) untrusted data (c) always correct. **b**
4. The first thing to try when a server's tools do not appear: (a) rebuild it (b) restart the host and check the config (c) change model. **b**
5. You should build a custom server when: (a) always (b) no existing server exposes the client's data (c) the client asks for "AI". **b**
Checklist: two hosts configured · external result visible · allow-list applied · one denied call · (custom server returns data).

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and the artefacts. Portfolio #7: **an Employee using an MCP tool, scoped**. Badge moves to M14.

### 15. Connection and BUILD stage
Advances **I — Integrate AI** (standardised tools) and **D — Deliver and improve** (a reusable server is what you hand a client). M14 puts several Employees on the same tool layer.

### 16. Summary line
**Rebuild** from scratch: replace both 2025 shorts · **expand** to ≈ 75 minutes with configuration, scoping, a custom server and safety · **remove** the Higgsfield notes or film the demo · **relocate** the Agent Engineer badge to M14 · **fix** every "check the docs" deferral and URL.

---

## Module 08 (M14) — The AI Team: 18 Employees working together

### 1. Current assessment (VERIFIED)
- Lessons: Short "Build Your First AI Team" (YouTube `fxfDEBHjpC4`, 16 min, supplement); L1 "When one Employee is not enough: the AI Team" (file `Multi-Agent-Systems-Business-Automation.mp4`, `source: NEW`, 42 min, core). 58 min. One archived short ("Agents, Workflows and Tools", 14 min).
- Slides: "Multi Agent Systems and Business Automation" (4 MB) and "DSP Multi-Agent Marketing Team (short)".
- Vault (four files, 695 words): `One-Agent-Many-Clients.md` (245 — multi-tenant blueprint), `Automation-Blueprints-5-Industries.md` (192), `Multi-Agent-Decision-Checklist.md` (139 — four questions), `Workflow-Map-Template.md` (109). The 7-layer design file lives in M07.
- Build: "AI Employee for Two Cafés — multi-tenant + owner notification." Café. The curriculum outcome: "one team, many clients, notifications, and when multi-agent is justified."
- The 18 Employees (from `ai-brain.json`): Get clients 4 · Marketing and brand 10 · Run the business 4. The M08-L03 transcript describes the Brain's team structure: "Each team has a team lead supervising it… The AI Brain monitors them all", and a software team of nine roles (requirements analyst → deployment engineer).

### 2. Strengths / weaknesses (JUDGMENT)
Strengths: the decision checklist is honest and contrarian in the right direction ("Have you tried making ONE agent work well first, and hit a real wall"); the 7-layer reference is a reasonable architecture outline; the multi-tenant blueprint is the module's commercial core and is sound (per-client data, shared code, isolation).
Weaknesses: (1) **Title and build do not match.** The title promises "18 Employees working together"; the build is one Employee serving two cafés (multi-tenancy), which is a different topic. Multi-tenancy is deployment/data architecture; multi-agent is orchestration. The module conflates them. (2) The 18 Employees are the course's headline product, and this is the only module about them as a team — yet no lesson walks through the Brain's actual team structure, the team-lead pattern or how one Employee hands work to another. The student learns the Brain exists (M01) and uses it (M08's demo) but never learns how it is built as a team. (3) "Owner notification" is in the build with no notification design (channel, frequency, what triggers it, how to silence it). (4) Multi-tenant isolation is asserted ("proving to yourself the isolation works") with no test — the one test that matters (café A's customer cannot see café B's data) is not written. (5) The 42-min lecture is `source: NEW` with no chapters and no transcript; cannot verify coverage. (6) The 7-layer reference's "Observability layer (see M11)" and "Hand-off layer" are the two layers no earlier module built.

### 3. Missing knowledge
- **Orchestration patterns**, plainly: single Employee with skills (the Brain's default) · orchestrator + specialists (the Brain's team-lead pattern) · pipeline (lead → proposal → follow-up) · parallel fan-out. Cost and failure modes of each.
- **How the 18 Employees actually coordinate** inside the Brain — shared context, team leads, hand-off format — taught from the Brain itself.
- **Hand-off contracts**: structured output from Employee A is the input schema of Employee B (M07's schemas pay off here).
- **Multi-tenancy as a separate lesson**: tenant id on every record, per-tenant facts/JD, the isolation test, per-tenant cost accounting.
- **Notification design**: what the owner hears about, on which channel, how often, with an off switch; escalation to a human (the 7-layer hand-off layer).
- **When multi-agent is justified** — kept — plus the cost line: N Employees ≈ N× tokens; show it once.

### 4. Technical accuracy
- The decision checklist's claim that multi-agent systems "cost more (tokens, latency, complexity) and fail in more places" is correct and worth keeping.
- The 7-layer design is a reasonable abstraction, not a standard; label it "DSP's reference model".
- Transcript (M08-L03) describes the Brain's software team as nine roles "now they do my work for life… a website takes two minutes" — the Brain's Employees are skill + context files run by one model in one session (VERIFIED from `ai-brain.json` and the Brain lessons' structure), not nine independent agents. Teach it as what it is: one model wearing eighteen job descriptions, with team-lead skills that sequence them. That is still impressive and it is honest; an engineer will respect the honesty and distrust the alternative.
- "Two minutes" claims and view counts should not appear in a lesson (site rule: every figure sourced).

### 5. Recommended module title and level
Split into two sub-modules under one number: **8A "The AI Team: how 18 Employees work as one"** (orchestration) and **8B "One Employee, many clients: multi-tenancy and notifications"** (deployment architecture). Level 4→6 (Automation Specialist with a Systems Engineer preview). Award "Agent Engineer" here.

### 6. Learning objectives and outcomes
1. **Explain** (Understand) the Brain's team structure: three teams, team leads, shared context — *outcome: a labelled diagram from the actual Brain folders.*
2. **Design** (Create) a two-Employee pipeline with a structured hand-off — *outcome: Employee A's output schema = Employee B's input; one run shown.*
3. **Decide** (Evaluate) single vs multi-agent for three cases with the checklist — *outcome: 3 decisions with cost estimate.*
4. **Implement** (Apply) a second tenant on the same Employee — *outcome: the isolation test passes (tenant A query cannot return tenant B data) and is recorded.*
5. **Design** (Create) the owner-notification and escalation plan — *outcome: a one-page plan: triggers, channel, frequency, off switch, human hand-off.*

### 7. Prerequisites
M07 Employee with schemas, M08 tools/schedule, M10 one MCP tool. For the multi-tenant build, Part 3 (M04–M06, M13) is realistically required; mark 8B "do after Part 3" or provide a no-code version (two Projects sharing one skill folder) for the ten-day window.

### 8. Lesson breakdown (PROPOSAL)
| # | Lesson | Action | Min | 12-beat line |
|---|---|---|---|---|
| 8A.1 | When one Employee is not enough — and when it still is | re-record (from L1, 42 → 12) | 12 | Result: a task that one Employee fails and a team passes · the checklist live |
| 8A.2 | Inside the Brain: three teams, team leads, shared context | new | 14 | Result: the Brain's folders as an org chart · Urdu: "team lead, kaam baantna" · honest model: one model, 18 JDs |
| 8A.3 | Four patterns: skills, orchestrator, pipeline, fan-out | new | 12 | cost and failure modes · mistake: fan-out for a FAQ |
| 8A.4 | Hand-off contracts: A's output is B's input | new | 12 | Result: Lead Qualifier → Proposal Writer with one schema · ties to M07 |
| 8A.5 | Build your first team (two Employees, one hand-off) | retain short (16 m) + re-cut | 14 | assess: one run recorded |
| 8B.1 | One Employee, many clients: what is per-tenant, what is shared | rewrite (from One-Agent-Many-Clients) | 10 | Result: the per-tenant table filled for two real businesses |
| 8B.2 | The isolation test | new | 10 | Result: tenant A asks for tenant B's data and is refused; recorded |
| 8B.3 | Owner notifications and human escalation | new | 10 | Result: the notification plan; the "stop" command · 7-layer hand-off layer built |
| 8B.4 | What it costs per client (tokens × tenants) and what to charge | new | 8 | one worked number from the pricing page · hand-off to M15 |
| Total core | | | **102** | |

### 9. Demonstrations and business applications
- Pakistan: a Lahore marketing agency serving three restaurants — one Employee, three tenants; the isolation test on menus; owner gets a daily brief, not a ping per order.
- Gulf: a Dubai recruitment firm — pipeline: CV screener → interview scheduler → follow-up; hand-off schema shown; human escalation on any salary negotiation.
- UK: a Manchester estate agency — fan-out *rejected* by the checklist (one Employee with skills suffices); cost comparison shown.

### 10. Resources
- Keep/fix: `Multi-Agent-Decision-Checklist.md` (add the cost line and a worked example); `One-Agent-Many-Clients.md` (replace café with two real business types; add the isolation test); `Automation-Blueprints-5-Industries.md` (add Gulf/UK variants and the per-industry gated actions); `Workflow-Map-Template.md` (add "who is notified / who approves" rows).
- Relocate in: `7-Layer-Multi-Agent-Design.md` from M07 (rename "DSP reference model").
- New: *Brain org chart* (generated from `ai-brain.json`, three teams, team leads); *Hand-off schema template*; *Isolation test script* (five queries per tenant, expected refusals); *Notification plan template*; *Per-client cost sheet*.

### 11. Student assignment
Submit: the two-Employee pipeline run (recording ≤ 2 min, hand-off visible); the per-tenant table and isolation test results for two tenants; the notification plan. Supervisor's checks: does tenant A ever see tenant B; does the hand-off use a schema or prose.

### 12. Mistakes and troubleshooting
Mistakes: (1) splitting one job into five Employees — diagnose with the checklist, merge; (2) tenant data in one shared facts file — diagnose with the isolation test; (3) owner notified on every event — diagnose by counting messages per day, batch into a brief.
Exercises: (a) Employee B misreads Employee A's prose — replace with a schema; (b) tenant B's menu appears for tenant A — find the missing tenant id in the retrieval filter; (c) the team loops (A asks B asks A) — add a max-hops stop condition.

### 13. Assessment
1. The AI Brain's 18 Employees are best described as: (a) 18 separate programs (b) one model with 18 job descriptions and team-lead skills (c) 18 MCP servers. **b**
2. The first question before going multi-agent: (a) which model (b) have you made one Employee work and hit a real wall (c) how many clients. **b**
3. A hand-off between Employees should use: (a) prose (b) a structured output schema (c) a screenshot. **b**
4. Multi-tenancy means: (a) many models (b) one system, per-client data isolated (c) many WhatsApp numbers. **b**
5. The isolation test passes when: (a) both tenants get answers (b) tenant A cannot retrieve tenant B's data (c) the owner is notified. **b**
Checklist: org chart · pipeline run · schema hand-off · per-tenant table · isolation test recorded · notification plan · cost line.

### 14. Completion and portfolio
Complete at quiz ≥ 8/10 and the artefacts. Portfolio #8: **the AI Team pipeline + the multi-tenant isolation test**. "Agent Engineer" badge awarded here.

### 15. Connection and BUILD stage
Completes **L — Launch and evaluate** at the system level and opens **D — Deliver and improve** (per-client cost, notifications, escalation). Part 3 builds and ships it; M15 prices it from 8B.4.

### 16. Summary line
**Split** into Team (8A) and Many-clients (8B) · **retain** the decision checklist and multi-tenant blueprint · **add** the Brain's real team structure, hand-off schemas, isolation test, notification plan, per-client cost · **remove** café from the build · **relocate** the 7-layer file in and the Agent Engineer badge in.

---

## 17. Cross-cutting answers to the questions asked

1. **M03's title vs content (VERIFIED):** three live lessons, all Claude; Gemini/ChatGPT/Codex lectures archived. Rename or add the cross-model lesson (3.4). Also remove "Handled by Skydive" from a student-facing title.
2. **M10 is 20 minutes of 2025 explainers (VERIFIED)**, with `wknhpVBlQ8o` duplicated in M08's archive, and it awards "Agent Engineer". Rebuild (section M10) and move the badge.
3. **Café vs real business (VERIFIED):** `course.json` `project`, M09 and M14 builds, four vault files and the M07 downloads list say café; M07's lecture and build say "a real business". Pick "a real business" everywhere (it is what the capstone wants too) and re-label the café files "worked example".
4. **M09 before M07 (JUDGMENT):** wrong order for learning; swap, or make M09 conceptual here and move its build after M07.
5. **Structured outputs, tool schemas, HITL approvals, permissions (VERIFIED absent):** none is taught as a mechanism in M01–M14's live lessons or vault; each appears only as a one-line rule. Proposed homes: schemas and structured output → M07 (5.3, 5.4); gate → M07 (5.6) and M08 (6.5 approval queue); permissions/allow-lists → M10 (7.5); audit log → M08 (6.5).
6. **Is "AI Employee = Claude + Job Description + Tools + Loop" sound (JUDGMENT):** yes as a mnemonic and faithful to the API's tool-use loop; teach it rigorously as Model + JD + Tools + Loop with the Gate and the Log drawn on the loop, define each term in the glossary with its API counterpart (system prompt, `tools[]`/`input_schema`, `stop_reason`), and make every student draw their Employee on the architecture template before building.

## 18. Minute budget, before and after (PROPOSAL)
| Module | Live now | Proposed core | Net |
|---|---|---|---|
| 01 M01 | 78 | 69 | −9 |
| 02 M02 | 66 | 89 | +23 |
| 03 M03 | 79 | 73 | −6 |
| 04 M09 | 59 | 73 | +14 |
| 05 M07 | 39 | 122 | +83 |
| 06 M08 | 48 | 79 | +31 |
| 07 M10 | 20 | 76 | +56 |
| 08 M14 | 58 | 102 | +44 |
| **Total** | **447** | **683** | **+236 (≈ 4 h)** |

Fifty-two lessons of 6–18 minutes instead of seventeen of 7–55. Roughly 60 % is re-recording or re-cutting existing material; the genuinely new lessons are concentrated in M07, M08 and M10 — which is where the engineering credibility is currently thinnest.
