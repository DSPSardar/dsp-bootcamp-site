# Audit brief — shared frame for every section of the Mastery 2027 audit

Read this before writing any section. Everything below was verified in the repo on 30 Dec 2026
(worktree `.claude/worktrees/mastery-2027`, branch `audit/mastery-2027`, from `origin/main` 8d9f957).

## Non-negotiable rules
- Separate **VERIFIED FACT** (seen in code/data/live page), **JUDGMENT** (expert opinion) and **PROPOSAL** (what we recommend). Label each.
- Never invent a feature, credential, partnership, testimonial, statistic or guarantee. If a figure is needed and no linkable primary source exists, make the point qualitatively.
- DSP's own figures come only from `src/config/site.ts`. Do not retype them; quote the variable name.
- Never write the private number +92 311 8122222 or the JazzCash number 0325 3966799. The only published contact number is +92 342 0580864.
- Locked facts: Lab sunset 2026-08-30; 537 enrolled (27 Dec 2026); revenue "more than 1 crore (PKR 10 million)"; one month supervised support; refund during Module 1 before the AI Brain download; price `PKR 30,000`; 16 modules; 18 AI Employees; 15 branding steps.
- Marketing says "AI Brain", never "folder". Say "keeps work moving while you're away", never "24/7".
- Distinguish demo / prototype / production-ready honestly.

## The course as it is (course.json v2.1.0)
Teaching order (student-facing number → internal code → title → core+short minutes, lessons live on Bunny):
01 M01 AI Foundations for your AI Brain — 78 min (2 lectures; L05 Zoom 14 Dec 2026 "Master AI Agentic Class"; L01 2025 YouTube "AI and AI Agents: Big Picture")
02 M02 Feeding the Brain: Context Engineering — 66 min (55-min lecture "Context beats Prompts" + 11-min short Tokens & Context Windows)
03 M03 One Brain, any model: Claude, ChatGPT, Gemini — 79 min (What is Claude Now Nov 2026 29m; Claude Complete Guide 2027 43m; short What is Claude 7m). Gemini/ChatGPT lectures ARCHIVED.
04 M09 How your Brain remembers: RAG & Memory — 59 min (Memory Ladder 42m + How RAG Works 17m)
05 M07 Hire your first AI Employee — 39 min (Build Your First AI Employee 31m Zoom 28 Dec; short Idea-to-Live 8m). 7 older lectures archived (287 min).
06 M08 Giving Employees hands: Integrate and Automate — 48 min (AI Automation 29m; short AI Integration API+MCP 19m)
07 M10 Giving Employees hands: MCP — 20 min (What is API/MCP 13m YouTube; MCP Explained 7m YouTube). Badge "Agent Engineer".
08 M14 The AI Team: 18 Employees working together — 58 min (Multi-Agent Systems 42m + short First Multi-Agent 16m)
09 M04 Vibe Coding — 61 min (Claude Code Live: Structuring a Real Project 55m; short 6m)
10 M05 Your home base that AI reads: Websites — 79 min (Build & Publish Live 41m; Golden Rule 38m)
11 M06 Git & GitHub — 26 min (19m + 7m short). Badge "Builder".
12 M11 Testing & Observability — 46 min (39m + 7m short)
13 M12 Security — 24 min (16m cut + 8m short)
14 M13 Deployment — 80 min (Zero to Live 20m; Vercel 60m; one "Coming soon" lesson). Badge "Production-Ready".
15 M16 Presence in AI — 51 min (Dominance Engine 27m; Master Class 24m). Badge "AI Search Dominator".
16 M15 Get paid: Selling AI Solutions — 68 min (Lead Gen Machine 16m; 10 Ways to Find Clients 52m; one "Coming soon"). Badge "AI Solutions Seller".
TOTAL live lesson time: 882 min = 14.7 h in 33 lessons. Welcome videos 114 min. "Vault bonus" 16 older YouTube videos = 11.2 h. Archived lessons ≈ 22 h (still on Bunny, not shown).
Site claims `lectureHours: '30+'` (site.ts), schema `timeRequired: PT30H`. **Only true if bonus/archived videos are counted. DISCREPANCY.**

Five parts (27 Dec 2026): P1 Brain (M01 M02 M03 M09) · P2 Employees (M07 M08 M10 M14) · P3 Build & go live (M04 M05 M06 M11 M12 M13) · P4 Presence (M16) · P5 Get paid (M15). Parts 3–5 open from day one; Parts 1–2 unlock in order for the first 10 days, then everything opens (`OPEN_ALL_AFTER_DAYS = 10`).
Progression: lesson auto-completes at 80 % watched. `progression: "no quizzes, no grading"`. No assignment submission, no rubric, no feedback loop in the platform. Build projects are "share a screenshot in the WhatsApp group".
Capstone: `/app/capstone` form (live URL, repo, video link, proposal link) → `mastery_capstones` table. Opens only when M15 is complete. **No admin review UI exists in the codebase and no code issues `mastery_certificates`**: the certificate and `/verify/[code]` page work only if someone inserts rows by hand in Supabase. "Capstone-Brief-and-Rubric.md" contains a brief but no rubric.
Conflict: `/mastery/curriculum` FAQ says "The capstone is Presence in AI for one real business"; the capstone brief says "an original agent, not the café project"; the dashboard says "an original agent of your own". Three definitions.
Running project drift: vault/templates still say café ordering agent (M05 "Café Website", M14 "two cafés"), M07's new lecture says "a real business".
Vault: 71 markdown resources (~16 k words), 7 of which are duplicated between M15 and `_Client-Acquisition-Kit`. Slide decks per module. Tutor index (Ustad) built from vault + transcripts.
AI Brain: zip v1.6, 162 files, 18 employees in 3 teams (Get clients 4 · Marketing & brand 10 · Run the business 4); 4 AI Brain lessons; unlocks after every M01 lesson.
Credentials shown: 3 Claude Academy badges (Claude 101, Claude Code 101, Introduction to Claude Cowork; issued by Anthropic, student completes them) + DSP Master certificate. Founder: `founder.credentials` lists two linkable credentials (Gemini Certified Educator; Google/Kaggle AI Agents Intensive). "Agentic AI course, Harvard University" and "Claude-verified trainer" appear in copy with NO verification link in config → treat as UNVERIFIED on the site until a link exists.
Support: one month supervised (supervisor, WhatsApp group, weekend live debugging). `supabase/mastery-schema.sql` still comments `support_until = enrolled_at + 12 months` (stale).
Price: PKR 30,000, bank/JazzCash/Easypaisa, manual approval. `course.json` still carries `price_usd: 100` and the SARDAR launcher CTA says "Enrol now – PKR 30,000" (reads priceDisplay — fine).
Not taught anywhere: databases, authentication/authorisation, structured outputs, evaluation datasets, cost accounting of a running agent (RUNNING_COST_ROWS gated null), human-in-the-loop approval design as a lesson, logging/observability beyond "read logs", client documentation/handover.

## The frame we are writing toward
Seven levels (internal milestones, not qualifications): L1 AI Explorer · L2 AI Operator · L3 AI Agent Builder · L4 AI Automation Specialist · L5 AI Application Developer · L6 AI Systems Engineer · L7 AI Entrepreneur.
Methodology: the DSP BUILD Method — Business problem · Understand the workflow · Integrate AI · Launch and evaluate · Deliver and improve.
Lesson format (12 beats): finished result → business problem → concept in simple Urdu → English terminology → step-by-step demo → why each decision → common mistake → diagnose & fix → independent challenge → assess → summary → preview.
Graduation: portfolio-based, 12 deliverables, 100-mark rubric.
Principle: students graduate with something they can demonstrate, explain, test, maintain and deliver to a real client.
