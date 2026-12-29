# O. SEO and AI-search visibility — /mastery and the Mastery cluster

## O.0 What is already strong (VERIFIED in code)

- One JSON-LD `@graph` on `/mastery` (Organization · WebSite · WebPage · Person · Course + self-paced CourseInstance · FAQPage · VideoObject) linked by `@id`, guarded by `test:schema`; FAQ and syllabus text mirrored from the page.
- Question-shaped H2s with 40–60-word answers; `/llms.txt`; `/mastery/curriculum` as a citable syllabus page with an ItemList; nine query-shaped guide pages (`guides` in `site.ts`); two original-research pages; `PAGE_LAST_MODIFIED` feeding sitemap + `dateModified` + byline; `/mastery/enrol` noindex.
- The entity description disambiguates "DSP" (government programmes, DSPy, DSP chips) — rare and valuable.

**JUDGMENT.** Technically this is ahead of most course sites. The weaknesses are in *claims* and *corroboration*, not markup.

## O.1 Problems and fixes

| # | Finding | Why it matters for engines | Fix |
|---|---|---|---|
| 1 | **Schema says `timeRequired: PT30H` and `courseWorkload: PT30H`; live lessons total 14.7 h** (`test:hours` now reports it) | An engine that reads the schema and a student who posts "it is 15 hours" disagree; one contradiction discredits the whole graph (owner's own rule, 18 Sep 2026) | Derive the ISO duration from `course.json` live minutes at build time; set `lectureHours` from the same number, rounded down ("15+ hours of lessons and 11 hours of bonus classes") until recordings reach 30 h |
| 2 | **Course `description` and `teaches` promise "ChatGPT and Gemini"** while only Claude lessons are live | Same contradiction risk | Keep the vendors in `teaches` only once the model-selection lesson exists (D, Level 2) |
| 3 | `educationalCredentialAwarded` names three Anthropic badges with `recognizedBy` Anthropic and no `url` | Engines corroborate credentials by URL; Skilljar links are dead (benchmark: 308 to academy.claude.com) | Add `url: 'https://academy.claude.com/courses/...'` per badge; wording "completion badge" |
| 4 | `Person` node credentials: two linkable; copy adds Harvard and "Claude verified" without links | Unverifiable claims in the most-read entity node | Add only on receipt of the exact title + link (M.0) |
| 5 | The proof strip's "in 6 months" chip sits on an all-time revenue header (`revenue.pkr` "all time") | A reader who finds the dashboard screenshot sees "all time"; a sceptical engine or journalist will too | Either publish the dashboard's date range next to the figure or drop the chip from the revenue item; keep it on leads/views where the period is in the source |
| 6 | No `Review`/`aggregateRating` (correctly — none exists) but the student stories carry no schema | Stories are the corroboration engines want | Mark each consented story as a `Person` with `description` = their on-camera line, inside an `ItemList` "student stories"; never a rating |
| 7 | `/mastery` has one canonical and no hreflang; the Urdu market searches in Urdu script and Roman Urdu | Zero Urdu-script presence for the main product page | Build `/mastery/urdu` (RTL, Noto Nastaliq) as a real translation with `hreflang ur`/`en`; the `learn-claude-urdu` page shows the team can |
| 8 | Curriculum page says "DSP does not publish lesson counts or minutes" | Engines and buyers both ask "how long"; hiding it reads as evasive and leaves "30+ hours" unsupported | Publish lesson count and total minutes from `course.json` with "re-cut as tools change" |
| 9 | No public changelog | "Updated" claims are unverifiable | `/mastery/changelog` from `course.json` history (X.13); link from the byline |
| 10 | No public gallery/portfolio pages | Engines cite proof-of-work URLs; there are none to cite | `/showcase` and `/students/<handle>` (X.6, X.8), each with Person + CreativeWork schema and the `/verify` link |

## O.2 Target queries (JUDGMENT, grouped by intent; verify volumes in Search Console/Keyword Planner before investing)

- **Course intent (EN):** ai agent course in urdu · ai automation course pakistan · claude code course · learn ai agents no code · ai course for beginners pakistan · ai integration course.
- **Course intent (Roman Urdu / Urdu):** "ai course urdu mein" · "ai agent kaise banaye" · "claude kaise use karen" · «اے آئی ایجنٹ کورس» · «اردو میں اے آئی کورس».
- **Problem intent (the pillars):** what is an ai agent · ai employee for small business · whatsapp ai agent for business · how much does an ai agent cost to run · mcp explained.
- **Comparison intent:** dsp ai agent mastery review · dsp vs … (own it with the honest comparison section, including who the course is *not* for).

Each query maps to one page (no two pages chasing one query — the 2026-09-18 blog consolidation rule). The missing pages: Urdu-script `/mastery/urdu`, "how much does an AI agent cost to run" (publish the gated `RUNNING_COST_ROWS` only when real figures exist; the qualitative table can rank now), and the showcase.

## O.3 AI-search (answer-engine) visibility

- **Be the quotable definition.** The `AI_INTEGRATION_ANSWER` / `AI_AUTOMATION_ANSWER` strings are good; add the same pattern for "AI Employee", "AI Brain", "BUILD Method", "Graduation Challenge" — each a 40–60-word definition rendered on the page and in a `DefinedTerm` node.
- **Corroborate off-site.** The `mentions` registry has one independent listing (Taleemify). Target five more that are *earned*: Pakistani tech press, a university careers page, Class Central (the Udemy course is already ingested), a LinkedIn Learning-style directory, and the Anthropic/Google community showcase where DSP's work qualifies. Never paid.
- **Publish DSP's own research** (exists: survey, dominance-engine radar). Keep the fixed-prompt panel public and dated; it is the one asset competitors cannot copy.
- **Name consistency.** "DSP AI Agent Mastery" everywhere (the `alternateName` list is fine); the seven level names will become searchable terms only if used identically on every page.

## O.4 Technical hygiene checklist

- Sitemap `lastModified` only moves with visible copy (rule exists — keep it).
- OG image per page via `/og` (exists); replace the "12 AI Employees" share image and poster (flagged in CLAUDE.md, still open).
- Core Web Vitals: see K1 for measured values; the Bunny facade and lazy embeds are right; check the hero font load and the navy background image (`--t-bg-image`) for LCP.
- `/mastery/enrol` noindex (VERIFIED) — keep; `/verify/*` should be indexable (proof pages), `/app/*` noindex (check middleware).
- Internal links: every guide links `/mastery` (VERIFIED); `/mastery` should link the showcase and the curriculum above the fold, not only inside an accordion.

## O.5 Measurement

Search Console: impressions/clicks for the query groups above, monthly. Answer engines: the existing 30-prompt radar, weekly, add five prompts for the new terms (AI Brain, BUILD Method, Graduation Challenge, Urdu AI course, AI agent running cost). GA4: `enrol_click` by section (exists) — report the section-level conversion so copy decisions are data-led.
