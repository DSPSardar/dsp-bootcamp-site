# H. The DSP lesson production system — one standard for every video lesson

## H.0 Why a standard (VERIFIED problems it fixes)

- Live lessons range from 6 to 60 minutes; eight are whole Zoom recordings (29–60 min) with no chapters (`chapters: []` on every lesson in `course.json`).
- Lessons are 2025 YouTube downloads, 2026 Zoom cuts and new recordings side by side; the student feels three different courses.
- No lesson ends with a task the platform can see; the only completion signal is 80 % watched.
- Captions exist for one lesson (`_SUBTITLES/M08-L03/en.vtt`).

The standard below is the production contract for every new or re-cut lesson. It is written so Sardar can record alone, an editor can cut without asking, and a student knows what to expect at minute 1.

## H.1 The 12-beat lesson (8–20 minutes)

| Beat | Name | Time (of a 14-min lesson) | What the student sees | Script cue (Urdu-first, English term second) |
|---|---|---|---|---|
| 1 | **Finished result** | 0:00–0:45 | The thing working, on screen, before any theory | "Yeh dekhiye — aaj ke end tak yeh aap ke paas hoga." |
| 2 | **Business problem** | 0:45–1:45 | A named person/business, the loss, the success condition (**B** of BUILD) | "Kis ka masla? Kitna waqt ya paisa ja raha hai? Fix hua to kaise pata chalega?" |
| 3 | **Concept in simple Urdu** | 1:45–3:30 | One analogy, one diagram, no jargon | "Aasan lafzon mein…" |
| 4 | **Professional English term** | 3:30–4:00 | The exact term on screen, spelled, with a one-line English definition | "Is ko professional zaban mein kehte hain **tool calling**." |
| 5 | **Step-by-step demo** | 4:00–8:30 | Screen recording; every click narrated; prompts shown in full and pasted into the lesson downloads | "Step 1… step 2…" |
| 6 | **Why each decision** | woven into 5, called out | A pause card: "Decision: … because …" naming the BUILD stage | "Yeh decision I-3 Guardrails ka hai, kyun ke…" |
| 7 | **The common mistake** | 8:30–9:30 | Deliberately do it wrong; show the real failure | "Ab dekhiye jab log yeh galti karte hain…" |
| 8 | **Diagnose and correct** | 9:30–10:45 | Read the error/log, state the hypothesis, fix, re-run | "Error padhiye. Pehla shak… check… fix." |
| 9 | **Independent challenge** | 10:45–11:30 | One task, one sentence, one deliverable, on the student's own business | "Ab aap: apne business ke liye yehi karein aur screenshot upload karein." |
| 10 | **Assess understanding** | 11:30–12:30 | Two questions on screen (answers after the lesson in the platform quiz) | "Do sawal…" |
| 11 | **Summary** | 12:30–13:15 | Three bullets, said and shown | "Teen baatein yaad rakhein…" |
| 12 | **Preview the next milestone** | 13:15–14:00 | What the next lesson adds to the running system | "Agle lesson mein hum is ko … denge." |

Rules: beats 1 and 9 are never skipped. Beat 7–8 is what makes the course feel senior; never cut them for time — cut beat 3 instead. Total speaking pace ≈ 130–150 words/min; the script is ≈ 1,800–2,000 words for 14 minutes.

## H.2 Templates

All templates live in `~/DSP-Mastery/_BUILD/01-Curriculum/templates/` (PROPOSAL) and are copied per lesson into `_NEW-to-record/<Mxx-Lyy>/`.

### H.2.1 Video script template (`SCRIPT.md`)

```markdown
# <Module no.> · <Lesson no.> · <Title>            Level <n> · BUILD stage <letter>
Target length: <min> · Artefact label: Demo | Prototype | Production · Prereqs: <lesson ids>

## 1 Finished result (0:45)   [SCREEN: the result]   
<what is on screen> | <words, Urdu-first>
## 2 Business problem (1:00)   [SLIDE: who/loss/success]
Who: … Loss: … Success condition: …
## 3 Concept in Urdu (1:45)   [SLIDE: one diagram]
Analogy: …
## 4 English term (0:30)   [LOWER THIRD: term + definition]
Term: … Definition: …
## 5–6 Demo with decisions (4:30)   [SCREEN]
Step 1 — do: … | say: … | DECISION card: "… because …" (stage …)
Step 2 — …
## 7 Common mistake (1:00)   [SCREEN: the failure]
Do wrong: … Expected failure: … 
## 8 Diagnose and fix (1:15)
Read: … Hypothesis: … Check: … Fix: … Re-run: …
## 9 Independent challenge (0:45)   [SLIDE: the task]
Task (one sentence): … Deliverable: … Upload where: …
## 10 Two questions (1:00)   [SLIDE]
Q1 … Q2 …
## 11 Summary (0:45)   [SLIDE: three bullets]
## 12 Preview (0:45)
## Downloads referenced: … | Prompts pasted in full in `PROMPTS.md`
```

### H.2.2 Lesson introduction (first 45 seconds) — fixed pattern

"Yeh **[result]** hai. Aaj ke lesson ke end tak aap ke paas yeh hoga, apne business ke liye. Main **[Name]**, DSP. Pehle masla samajhte hain." Nothing else. No course intro, no channel plug, no "in this video we will".

### H.2.3 Screen-recording standard

- 1920×1080, 30 fps, system font scale 125 %, editor font ≥ 16 px, terminal ≥ 18 px, browser zoom 125 %.
- One window at a time; close notifications; a clean demo account (never the DSP tenant with real client names — VERIFIED risk: the private AI Brain in `~/Documents/DSP-AI-Brain` holds other businesses' data).
- Cursor highlight on; click sound off; every pasted prompt also appears in `PROMPTS.md`.
- Errors are recorded, not edited out: beat 7–8 depends on them.
- Captions: English VTT (`--task translate`) and Urdu VTT via the existing mlx_whisper pipeline; both uploaded to Bunny (the pipeline is already specified in `_BUILD/codex-spec-2026-11-04` PR 3).
- Chapters: write the 12 beat timestamps into `course.json` `chapters` (the field exists and is empty everywhere).

### H.2.4 Instructor explanation style sheet

- Urdu sentence first, English term second, always; never translate the term itself ("tool calling" stays "tool calling").
- One analogy per concept, reused across the course (Brain = office file, Employee = staff member, Tool = hands, Loop = checking the work, Approval = "sir, bhej doon?").
- Say "I don't know; let's check the docs" on camera at least once per module — it models the behaviour the course teaches.
- No prices, dates, seat counts or promises inside a lesson (they age; `site.ts` owns them).
- Confidence without hype: "yeh kaam karta hai, aur yahan fail hota hai" every time a limit exists.

### H.2.5 Presentation slides (per lesson, 6–9 slides)

1 Title + BUILD stage strip · 2 Who/loss/success · 3 The one diagram · 4 The term and definition · 5 Decision card(s) · 6 The common mistake · 7 Independent challenge · 8 Two questions · 9 Three-bullet summary + next milestone. Navy background, terracotta accent (site tokens), Inter for English, Noto Nastaliq Urdu for Urdu lines. Export PDF into the module's slide zip (existing `upload-slides.mjs` flow).

### H.2.6 Practical exercise template (`EXERCISE.md`)

```markdown
# Exercise — <lesson>            Time: <15–40 min>   Level <n>   BUILD <stage>
Goal (one sentence):
You need: <accounts / files / previous artefact>
Steps: 1… 2… 3… (each with "you should now see …")
Checkpoint: <the screenshot or output that proves it worked>
If it fails: <two most likely causes and where to look>
Stretch (optional): <one harder variation>
Submit: <what to upload, where>
```

### H.2.7 Assignment template (`ASSIGNMENT.md`) — one per module

```markdown
# Assignment — Module <no.> <title>
Context: your own business (from your Idea Filter) — never the café example
Deliverable: <one artefact, named exactly as the level gate expects>
Acceptance criteria (tick all): [ ] … [ ] … [ ] …
Self-check (10 questions): …
Submit: upload/link in /app → Module <no.> → Assignment. Supervisor feedback within 3 working days (first 30 days) or at the weekend session (after).
Rubric (20 marks): Correct (8) · Complete (6) · Explained in your own words (6)
```

### H.2.8 Quiz template (per module, 10 questions)

- 4 recall (terms, Urdu→English), 3 application ("which rung of the Memory Ladder for…"), 2 diagnosis ("the agent did X — which part of the JD is wrong?"), 1 BUILD stage question (always).
- Pass mark 7/10, unlimited attempts, each attempt shuffles answers; the explanation shows after each answer (learning, not policing).
- Stored as `quiz.json` next to the module in `src/content/mastery/quizzes/<Mxx>.json` (PROPOSAL schema in Q).

### H.2.9 Downloadable resource standard

Every vault file gets a 4-line header: **Use this when** · **Module/lesson** · **Fill in** (what the student edits) · **Last updated** (date). Templates use `[SQUARE BRACKETS]` for fields and never contain DSP's real client data or any phone number.

### H.2.10 Student progress tracking (platform)

Per lesson: watched % (exists), quiz score (new), exercise submitted (new). Per module: assignment status (new: not started / submitted / feedback / accepted). Per level: gate passed (new) → badge. Dashboard shows the seven-level rail with the current level highlighted and "what unlocks your next badge" in one line.

### H.2.11 Lesson completion checklist (shown under every video)

- [ ] Watched to the end (auto)
- [ ] Did the independent challenge on my own business
- [ ] Uploaded the checkpoint screenshot
- [ ] Answered the two questions (quiz)
- [ ] Can explain the English term in one Urdu sentence (self-tick)

## H.3 Production pipeline (per lesson, ~6 hours of work)

1. **Script** from H.2.1 (90 min) → reviewed against the module's learning objectives in E1/E2.
2. **Dry run** of the demo on the clean account; capture the real error for beat 7 (30 min).
3. **Record** in one pass per beat; re-record a beat, never the lesson (60 min).
4. **Edit**: cuts at beat boundaries, decision cards, lower thirds for English terms, chapter markers (90 min).
5. **Captions** EN + UR via mlx_whisper; spot-check the technical terms (30 min).
6. **Package**: slides PDF, `PROMPTS.md`, `EXERCISE.md`, quiz questions → `course.json` entry with `chapters`, `minutes`, `bunny` (30 min).
7. **QA** by one non-technical person: can they do beat 9 from the lesson alone? If not, the lesson is not done.

## H.4 Priority order for re-cutting what exists (PROPOSAL)

Cut, do not re-record, these long recordings into 12-beat lessons first — the content is good and the length is the only problem: M02-L01 (55 m → 4 lessons), M04-L02 (55 m → 4), M13-L03 (60 m → 4), M15-L02 (52 m → 4), M09-L02 (42 m → 3), M14-L01 (42 m → 3), M03-L06 (43 m → 3). That alone turns 7 lectures into ~25 lessons with chapters, challenges and quizzes, without a camera.
