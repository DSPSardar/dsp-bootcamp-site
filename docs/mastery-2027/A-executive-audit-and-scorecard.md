# A. Executive audit and overall scorecard — DSP AI Agent Mastery, 30 Dec 2026

## A.0 One paragraph

DSP AI Agent Mastery has a genuinely differentiated core that almost no competitor at any price offers: a working AI system installed in the first week, a founder who runs his company on it with dashboard numbers behind him, Urdu-first teaching with English terminology, and 30 days of a human supervisor for PKR 30,000. Around that core sits a course that is thinner than its titles (14.7 hours of live lessons against a "30+ hours" claim; eight of twenty-seven professional competencies absent, fifteen only named), a certificate that is currently proof of watching (no assessment anywhere, no review screen, no code issues certificates, three conflicting capstone definitions), and a sales page that is technically elite (Lighthouse 100, valid schema) but commercially weak (31 phone screens, the price at 83 %, two headline credentials nobody can check). None of this is fatal; all of it is visible to the four readers the owner named — the AI engineer, the educator, the beginner and the business owner — within ten minutes. The fix is mostly honesty, structure and assessment, not new technology.

## A.1 Scorecard (0–10; VERIFIED evidence in the section named)

| Area | Score | One-line reason | Detail |
|---|---|---|---|
| Positioning and value proposition | **8** | AI Brain + 18 Employees + "learn how it's made" is distinct and true | K1 §6 |
| Honesty of claims | **4** | 30+ h vs 14.7 h; unlinked Harvard/"Claude verified"; chips not matching sources; "4 credentials" | K1 claims table, `test:hours` |
| Curriculum structure | **6** | 16 modules in five parts; three progression inversions (RAG before agent, websites before Git, builds before coding) | D.0 |
| Technical depth | **4** | 4 of 27 competencies taught well; databases, auth, testing, evaluation, observability, cost, monitoring, handover absent | F |
| Lesson quality and production | **5** | Good content in long Zoom recordings; no chapters, one caption file, mixed 2025/2026 sources | H.0, E1, E2 |
| Practice and assignments | **4** | "Share a screenshot in the group"; no submission, no feedback loop, no rubric | I, X.0 |
| Assessment and certificate | **2** | No quizzes, no gates; capstone openable on day one (fixed in working copy); no review UI or issuing code; rubric file without a rubric | J.0 |
| Student experience / platform | **6** | Clean dashboard, auto-complete, tutor, slides and vault; no portfolio, gallery, gates, feedback | X.0 |
| Support model | **7** | Supervisor + weekend debugging + WhatsApp is above benchmark; unstructured and schema still says 12 months | N.0, B |
| Founder brand and authority | **6** | Demonstrated implementation is strong; credential hygiene weak | M.0 |
| Sales page — content and conversion | **5** | 6.1/10 measured; order, length, CTAs, checkout | K1 |
| Sales page — technical / SEO / AI-search | **9** | Lighthouse 100/100 lab; valid 8-node graph; question-shaped H2s; `/llms.txt`; field mobile INP needs work | K1, O |
| Pricing and checkout | **5** | Price right; manual pay-first flow; no international rail; no SLA | K1 #24 |
| International benchmark position | **5** | Ahead on support, price and the shipped system; behind on assessment, labs, hours, credential verification | B |
| **Overall** | **5.4 / 10** | A strong product idea carried by a course that has not yet been made rigorous | |

## A.2 What is genuinely good (keep, protect)

The AI Brain and the 18 Employees as a shipped artefact · the five frameworks (Idea Filter, 7-Part JD, Memory Ladder, 10-Question Test Sheet, 15-item Security Checklist) · the Proposal/SOW/Pricing templates · the founder's dashboard proof with sources and dates · the `site.ts` single-source-of-truth discipline and `test:schema` · the consented student stories · the weekend debugging habit · the honest refund rule · the price.

## A.3 The five decisions only the owner can make

1. ~~Replace "30+ hours" with the true figure now~~ **Decided 30 Dec 2026:** `mastery.lectureHours` = 15 (live 14.7 h), `bonusHours` = 11; schema derives PT15H; `test:hours` is strict and runs in CI. The recording plan (R) raises the figure as lessons go live.
2. **Make the certificate mean something**: gates and the Graduation Challenge rubric (J) — "no exams" becomes "no exams, real work".
3. ~~Supply or drop the Harvard and "Claude verified" lines~~ **Decided 30 Dec 2026:** Harvard = "Agentic AI Foundations, Harvard Online (2026)" (owner dashboard, 100% complete); "Claude verified" removed everywhere. Applied in the working copy; certificate link to follow when issued.
4. **Allow the four sales-page rule changes in K.0** (soft mid-page actions, h1 largest, new order, levels open) or accept the current page's measured conversion ceiling.
5. ~~Pick one running project~~ **Decided 30 Dec 2026: "your own business" everywhere; café is the lecture demo only.** Applied in course.json, curriculum, /mastery, the curriculum FAQ and every marketing page that described the guided build.

## A.4 What was done in the working copy (nothing published)

Branch `audit/mastery-2027` in `.claude/worktrees/mastery-2027`: seven-level data + `test:levels`; `test:hours` (reports the 30+ vs 14.7 gap); one graduation definition in `site.ts` used by `/app/capstone`, `/verify` and `/mastery/curriculum`; the Graduation Challenge brief and 100-mark rubric replacing the rubric-less file; `/app/admin/capstones` review screen that marks per criterion and issues the certificate; `supabase/mastery-graduation.sql`; level badges with legacy names; capstone gate fixed (was openable on day one); stale schema comment fixed; `price_usd` removed from course.json; tutor index rebuilt. All gates pass (`tsc`, `test:schema`, `test:nav`, `test:links`, `test:levels`). See Q.
