# B. International competitor benchmark

**Section of the Mastery 2027 audit · research date 30 Dec 2026 · author: research specialist**

Frame: `00-AUDIT-BRIEF.md`. Every statement below is tagged **VERIFIED** (read on the official page on 30 Dec 2026, citation number in brackets), **JUDGMENT** (expert opinion) or **PROPOSAL**. Anything that could not be read on an official page is marked **UNVERIFIED**. Course content is never reproduced; only structure, delivery, assessment and pricing are described.

Two findings matter before anything else:

1. **Anthropic has migrated its courses off Skilljar.** `anthropic.skilljar.com` (and every course URL under it, including `/claude-101`) now redirects to `academy.claude.com`, with a notice that Skilljar certificates "appear as completion badges with their original dates" [1][2]. The three course names DSP shows on `/mastery` — **Claude 101, Claude Code 101, Introduction to Claude Cowork** — all exist today on the Claude Academy catalogue, each with one quiz and a "Completion badge" [3]. DSP's copy and any links to `anthropic.skilljar.com` must be checked (see "Behind the benchmark", item 5).
2. **Harvard does run courses titled "Agentic AI"** — four of them, across three Harvard units [15][16][17][18]. None of them is simply called "Agentic AI course". The founder's credential line can therefore be made precise and linkable, but only if the owner identifies which one he completed and supplies the certificate link (see §Harvard).

---

## 1. Programme-by-programme audit

### 1.1 Anthropic — Claude Academy (formerly Anthropic Academy on Skilljar)

- **Structure (VERIFIED).** One free catalogue at `academy.claude.com/courses`, organised in tracks: "Start your journey" (Claude 101 · Claude Code 101 · Introduction to Claude Cowork · Introduction to Claude Tag · Claude Platform 101), "Learn the products" (Claude Code in action, Build an MCP server, Introduction to Model Context Protocol, MCP: Advanced topics, Introduction to subagents, Introduction to agent skills, The AI-native SDLC playbook, Deploying Claude Enterprise), "Become AI fluent" (AI Fluency: Framework and foundations, AI capabilities and limitations, Building effective human-agent teams, AI Fluency for Scientists), nine audience-specific "AI Fluency, for …" variants, and "Build with the API" (Building with the Claude API — 67 lessons / 8 quizzes / 9 h; Tool use with the Messages API; Give Claude the right context; Introduction to evals; Claude with Amazon Bedrock; Claude on Google Cloud) [3].
- **Delivery (VERIFIED).** Short text-and-video lessons; the three entry courses are 1.5 h / 1.5 h / 2.5 h with 9, 12 and 14 lessons respectively [3]. Claude Code 101 is organised in four sections (what it is → first prompt → daily workflows → customising: CLAUDE.md, subagents, skills, MCP, hooks) and requires a paid Claude plan or API key [4].
- **Assessment (VERIFIED).** One quiz per course; passing yields a "Completion badge". No graded project, no proctoring [3][4]. The site shows no certificate wording any more — old Skilljar certificates are converted to badges [1].
- **Technical depth (JUDGMENT).** Entry courses are tool-literacy; the API track is genuinely technical (tool use, context, evals, cloud deployment) and is the closest public equivalent to DSP Parts 2–3.
- **Community (VERIFIED).** None inside the courses; webinars and tutorials are listed separately [2].
- **Credibility (VERIFIED/UNVERIFIED).** Badge page exists per course [4]; whether badges have a public verification URL like the old `verify.skilljar.com/c/…` pages is **UNVERIFIED** (old Skilljar verification pages still resolve for past completions, but WebFetch was blocked on them).
- **Price (VERIFIED).** Free [2]; Claude Code 101 needs a Claude subscription or API key [4].
- **One thing DSP can learn.** Every course has exactly one quiz and one badge — tiny, consistent, machine-checkable completion. DSP has 16 modules and zero quizzes (brief: `progression: "no quizzes, no grading"`).

### 1.2 OpenAI Academy

- **Structure (VERIFIED).** Four learning paths — Apply AI at Work, Build with AI, Lead AI Adoption, Teach and Learn with AI — hosted on Gradual; three certificate "pathways": Foundations (3 courses), Codex (3 courses), API (5 courses: Scope AI Solutions · Evaluate AI Applications · Design and Build Agentic Systems · Build with RAG · Optimize AI Application Performance) [5][6].
- **Delivery (VERIFIED).** Self-paced; courses are 30–180 minutes each [5]. Livestream, in-person and replay events plus communities (Small Business, Builders, Government, Veterans, News) [6].
- **Assessment (VERIFIED).** Every course has a 10–20-question assessment drawn from a 50-question bank; **80 % pass mark** to earn the badge; pathway certificate requires every course + assessment in the pathway. OpenAI states explicitly that badges and certificates "are not certifications" [5].
- **Depth (JUDGMENT).** Business-literacy to intermediate; the API pathway is the first mainstream free curriculum to put "Evaluate AI Applications" before "Design and Build Agentic Systems" — an ordering DSP does not have at all.
- **Credibility (VERIFIED).** Badges issued through Accredible [5].
- **Price (VERIFIED).** Free with a ChatGPT account [5].
- **One thing DSP can learn.** A published pass mark (80 %) and a question bank. Credibility comes from a stated standard, not from the issuer's logo.

### 1.3 DeepLearning.AI

- **Structure (VERIFIED).** 150+ courses on its own platform [8]. *AI Python for Beginners*: 4 modules, 35 videos, 27 code examples, 4 quizzes + 4 code assignments, 11 h 30 min, beginner, Andrew Ng [7]. *Agentic AI*: 5 modules (agentic workflows → reflection → tool use → practical tips incl. evals and error analysis → highly autonomous agents), 31 videos, 7 code examples, 8 graded items (5 quizzes + 3 graded code assignments), ~9 h 55 min, intermediate, prerequisites: intermediate Python and basic LLM/API knowledge [9].
- **Delivery (VERIFIED).** Short videos interleaved with ungraded labs (chart generation, SQL with reflection, email assistant, customer-service agent, multi-agent market-research team) [9].
- **Assessment (VERIFIED).** Quizzes and graded code assignments gated behind PRO; free tier = videos + forum only [8][9].
- **Depth (JUDGMENT).** Agentic AI is the best-sequenced intermediate public course on agent patterns; it treats evals as a first-class module.
- **Credibility (VERIFIED).** Certificate of course completion only with PRO [8].
- **Price (VERIFIED/UNVERIFIED).** Agentic AI page quotes PRO at $25/month annual or $30/month monthly [9]; the membership page itself showed toggles without dollar amounts on 30 Dec 2026, so treat the figure as **UNVERIFIED-current**.
- **One thing DSP can learn.** Each module = concept → ungraded lab → quiz → graded code assignment. The rhythm is identical in every module, which is what lets a beginner predict the effort.

### 1.4 Google — AI Essentials, Google Skills (Cloud Skills Boost), Kaggle 5-Day Agents

- **Google AI Essentials (VERIFIED).** Five modules (Introduction to AI 1 h · Maximize Productivity With AI Tools 2 h · Discover the Art of Prompting 2 h · Use AI Responsibly 1 h · Stay Ahead of the AI Curve 2 h), beginner, "hands-on activities and an applied learning project", graded assessments mentioned without counts, shareable Google career certificate, $49/month after a 7-day trial in the US/Canada, Coursera Plus included, 2,158,115 learners enrolled and a 4.8 average from 26,846 reviews [10]. Time claims conflict on the page (4 h / 8 h / "under 10 hours") [10].
- **Google Skills "Beginner: Introduction to Generative AI" path (VERIFIED).** Cloud Skills Boost now redirects to `skills.google`; the path lists 4 activities managed by Google Cloud [11]. Hours, badge and cost were not visible without sign-in → **UNVERIFIED-current** (the 2023 launch described a free skill badge after a final quiz).
- **Kaggle × Google 5-Day AI Agents Intensive (VERIFIED).** June 15–19 2026 edition ("Intensive Vibe Coding Course"): free; 353,000+ registrants; 392,000+ active on Kaggle's Discord; materials were codelabs and technical whitepapers; 12,000+ active capstone participants and 6,000+ project submissions; content lives on as a self-paced Kaggle Learn guide [12][13]. A Google Developers badge is issued for finishing the course and the capstone [14].
- **Assessment (VERIFIED/JUDGMENT).** AI Essentials: graded assessments. Kaggle: capstone is the assessment, publicly judged, with winners listed on Kaggle [12]. **JUDGMENT:** the capstone-as-competition model is the strongest public example of portfolio-based assessment at scale.
- **Price (VERIFIED).** Kaggle free [13]; AI Essentials subscription [10].
- **One thing DSP can learn.** A time-boxed cohort with a public capstone deadline and a Discord produces 6,000 finished projects. DSP's capstone opens only after M15 and has no deadline, no review UI and no public showcase (brief).

### 1.5 Microsoft Learn — Credentials (Certifications + Applied Skills)

- **Structure (VERIFIED).** Two credential types: role-based **Certifications** (exam-based, Fundamentals → Associate → Expert → Specialty, renewable annually at no cost via an online assessment) and scenario-based **Applied Skills** (one skill set each, "lab-based assessment", beginner and intermediate levels, mapped to certifications) [19][20]. Role journeys include AI Engineer and a new "Business Professional" / AI-fluency set using Copilot Studio and Microsoft Foundry [20]. AI-102 is being succeeded by AI-103 "Azure AI Apps and Agents Developer Associate" (search result from Microsoft Tech Community, June 2026 — **UNVERIFIED** on the certification page itself).
- **Assessment (VERIFIED).** Applied Skills lab: a live virtual machine connected to real Azure/M365; tasks delivered as simulated emails; 30 min (beginner) or 45 min (intermediate/expert); single sitting, no save-and-return; actions recorded for quality control; pass/fail with skill-level breakdown, no numeric score [21]. Retake policy applies to any launched lab [21].
- **Depth (JUDGMENT).** The only benchmark here where the *assessment itself* is a real production environment.
- **Credibility (VERIFIED).** "Globally recognized and validated by Microsoft", shareable to LinkedIn [19].
- **Price.** Applied Skills assessment cost not stated on the pages read → **UNVERIFIED** (widely reported as free; not confirmed here). Certification exams are paid (figure not read) → **UNVERIFIED**.
- **One thing DSP can learn.** Assess by *doing the task in the real tool*, time-boxed, pass/fail, with a skill breakdown instead of a mark. DSP's "share a screenshot in the WhatsApp group" is the opposite of this.

### 1.6 NVIDIA Deep Learning Institute (DLI)

- **Structure (VERIFIED).** Learning paths, e.g. the Generative AI / LLM path for developers: 11 courses in six groups — foundational, building apps with LLMs, RAG, data generation, inference/deployment, agentic AI — mixing 8-hour self-paced courses ($90), short self-paced courses ($30, 3–4 h) and 8-hour instructor-led workshops ($500) such as *Building Agentic AI Applications With LLMs* and *Building RAG Agents With LLMs* [22].
- **Delivery (VERIFIED).** Hands-on labs run on NVIDIA-hosted cloud GPU instances; lab time is limited per course and learners are told to pause instances; materials available up to 6 months from start; purchases non-refundable [23].
- **Assessment (VERIFIED).** "Certificate of competency" only for select courses where the learner also passes the course assessment; "certificate of completion" for others; third-party certifications need a proctored exam [23].
- **Depth (JUDGMENT).** Highest technical ceiling of all benchmarks; also the least beginner-friendly.
- **Price (VERIFIED).** Many free; paid self-paced from $30; public workshop from $500; private workshop from $10,000 [23].
- **One thing DSP can learn.** The distinction between *completion* and *competency* certificates is stated in plain words. DSP currently has one "Master certificate" whose basis is undefined (no rubric, no issuing code path — brief).

### 1.7 Harvard (three units) — including the "Agentic AI" check

What exists today (all **VERIFIED** on official Harvard pages, 30 Dec 2026):

| Exact title | Unit | Format | Length | Price | Credential |
|---|---|---|---|---|---|
| **Agentic AI: Building Workflows for Business Impact** | Harvard DCE, Professional & Executive Development | On campus, 2 consecutive days | 17 Mar 2027 and 19 Jul 2027 sessions | $3,300 | Certificate of Completion from Harvard DCE; counts toward the Certificate of Leadership Excellence in Strategy and Innovation; "no coding required"; instructor Hanspeter Pfister [15] |
| **Agentic AI Foundations: Business Applications and Risks** | Harvard Online (SEAS), AI Leadership Series | Online, instructor-led, 4 weeks | 3 Feb – 3 Mar 2027 | $595 | Certificate of Completion; instructor Pfister [16] |
| **Agentic AI Skills Builder** | Harvard Online (SEAS) | Online, self-paced, project-based, 2–3 h/week; built on **Claude Cowork**, Claude Pro subscription required | anytime | $250 | "Microcredential"; instructor Pfister [17] |
| **Designing Organizations for Agentic AI** | HBS Online | On-demand, 4 modules, 20–25 h, 90-day access | anytime | $1,949 | HBS Online Certificate of Completion; hands-on exercises incl. building and refining an AI agent [18] |

- **What this means for the founder credential.** "Agentic AI course, Harvard University" is *plausible* — Harvard sells four such courses — but **UNVERIFIED** until the owner states which title, which unit and supplies the certificate/verification link. **PROPOSAL:** rewrite the line to the exact Harvard title and unit (e.g. "Agentic AI Foundations: Business Applications and Risks — Harvard Online, Certificate of Completion, <month year>") with the link in `founder.credentials`; until then show it nowhere a sceptical buyer or answer engine could read it as a Harvard degree. Harvard Extension School: no course with "Agentic AI" in the title was found → **UNVERIFIED/absent**.
- **Assessment (VERIFIED).** None of the four pages describes graded assessment; Skills Builder is tutorial-driven (morning briefing, note-taking, task tracking, email, local wiki) [17]; HBS Online awards the certificate on completion within 90 days [18].
- **One thing DSP can learn.** Harvard's cheapest agentic offer ($250) is *built on Claude Cowork and requires Claude Pro* [17] — the same tooling DSP teaches. The market now prices "build agentic workflows in Cowork, project-based, self-paced" at $250 with a Harvard name on it. DSP's 30,000 PKR (~$107 at prevailing rates; **JUDGMENT**, not a site figure) must out-deliver that on depth, support and Urdu — it cannot compete on prestige.

### 1.8 MIT Professional Education and MIT xPRO

- **Structure (VERIFIED).** *Applied AI for Digital Transformation*: online, 8 weeks, 8–10 h/week, 8 modules + capstone (AI strategy and adoption roadmap, peer-reviewed in a Module 8 workshop), select live webinars, MIT PE Certificate of Completion + CEUs; price not displayed [24]. *Applied AI Bundle – Generative and Agentic AI* (Applied AI for Digital Transformation + Applied Agentic AI for Organizational Transformation): online, 16 weeks, 26 Jan – 18 May 2027, **$5,610**, counts toward several MIT PE professional certificates [25]. MIT xPRO *Generative AI Playbook: Tools, Real-World Applications, and Governance* (with Emeritus): online, 7 weeks, **$3,100**, Professional Certificate + CEUs, starts 25 Feb 2027 [26].
- **Assessment (VERIFIED).** Capstone strategy document with peer review [24]; xPRO lists "simulations, assessments, case studies" without detail [26].
- **Depth (JUDGMENT).** Leadership/strategy, not engineering. Not a technical competitor; it is the price ceiling of the category.
- **Price band (VERIFIED).** $3,100–$5,610 [25][26].
- **One thing DSP can learn.** A capstone that is *peer-reviewed inside a workshop* — a cheap, scalable review mechanism DSP could run in its weekend debugging sessions.

### 1.9 Maven — *AI Evals For Engineers & PMs* (Hamel Husain, Shreya Shankar)

- **Structure (VERIFIED).** Cohort 30 Jan – 27 Mar 2027; 34 live sessions across 10 lessons (L1 synthetic data → L2–L3 error analysis and automated evaluators → L4 aligning evaluators and CI/CD → L5 voice agents → L6 retrieval → L7 reward hacking/safety/adversarial → L8 agent traces at scale → L9 interview prep → L10 cost optimisation); 3–5 h/week live + 1–2 h optional homework; 8–10 h office hours; lectures recorded [27].
- **Community (VERIFIED).** Private Discord, 3,400+ members, lifetime access to recordings, materials and every future cohort [27].
- **Assessment (VERIFIED).** Certificate of Completion; Maven Guarantee; no graded exam described [27].
- **Credibility (VERIFIED).** 4.7 from 1,198 reviews, ~6,000 students; instructors' current roles stated on the page [27].
- **Price (VERIFIED).** $4,500 [27].
- **One thing DSP can learn.** Lifetime access *including every future cohort and office hours* turns a one-time fee into a standing relationship — DSP already promises lifetime access but only one month of supervision; the Maven model shows how to make "lifetime" mean something without unlimited 1:1 load (recordings + community + periodic open office hours).

### 1.10 Boot.dev (chosen second practical programme — public syllabus, PPP pricing)

- **Structure (VERIFIED).** Gamified self-paced platform; courses by language (Python, Go, TypeScript, JavaScript, SQL) and subject (Linux, Docker, Kubernetes, Git …); learning paths Backend, DevOps, Data Analyst; "Training Grounds" of personalised challenges; "Boots" AI help [28]. *Build an AI Agent in Python*: 20 lessons, 4 chapters, ~12 h, intermediate; learners build a toy coding agent that reads/writes files, runs code and loops on results; prerequisites Python 3.10+, uv, Unix shell; uses free OpenRouter models via the OpenAI SDK; first 3 chapters free; certificate with membership [29].
- **Assessment (VERIFIED/JUDGMENT).** Interactive lessons that cannot be completed in free mode [28]; the agent course page doesn't state how completion is checked (**UNVERIFIED**).
- **Price (VERIFIED).** Shown to a Pakistan visitor as **PKR 28,999/year** (PKR 2,416/month billed yearly) with a "74 % PPP discount" label; student discounts; 30-day full refund; cancel anytime [28].
- **One thing DSP can learn.** Boot.dev's *annual* price in Pakistan is almost exactly DSP's *one-time* price. The comparison a Pakistani buyer will make is not with Harvard; it is with this. DSP's answer has to be the AI Brain, the 18 Employees, Urdu instruction and a human supervisor — and those must be visible in the first screen of `/mastery`.

---

## 2. Comparison table

| Programme | Structure | Delivery | Practice | Assessment | Depth | Credibility | Price |
|---|---|---|---|---|---|---|---|
| Claude Academy [2][3][4] | ~30 courses in tracks; 1–9 h each | Text + short video, self-paced | Product walkthroughs; API track has code | 1 quiz/course → completion badge | Tool-literacy → API-level | Anthropic-issued badge; verification page UNVERIFIED | Free (+ Claude plan) |
| OpenAI Academy [5][6] | 4 paths, 3 certificate pathways | Self-paced 30–180 min; events | Guided exercises | 10–20 Qs from 50-Q bank, 80 % pass → Accredible badge | Literacy → API/agents/evals | Accredible; "not certifications" | Free |
| DeepLearning.AI [7][8][9] | 150+ courses; 4–5 modules each | Video + browser labs | Ungraded labs per module | Quizzes + graded code assignments (PRO) | Beginner → intermediate | Certificate (PRO) | PRO ≈ $25–30/mo (UNVERIFIED-current) |
| Google AI Essentials / Kaggle [10][12][13][14] | 5 modules / 5 days | Self-paced video / cohort codelabs + whitepapers + Discord | Applied project / capstone | Graded assessments / judged capstone | Literacy / intermediate agents | Google certificate; Google Developers badge | $49/mo / free |
| Microsoft Credentials [19][20][21] | Certifications + Applied Skills | Learn modules, self-paced | Labs in Learn | Exam / 30–45-min live-environment lab, pass-fail | Fundamentals → Expert | "Validated by Microsoft"; LinkedIn share | UNVERIFIED here |
| NVIDIA DLI [22][23] | Paths of 8-h courses | Self-paced + instructor-led, cloud GPU labs | Every course lab-based | Completion vs competency certificates | High | NVIDIA certificate | $30–90 self-paced; $500 workshop |
| Harvard (4 courses) [15][16][17][18] | 2 days → 4 weeks → 20–25 h | On-campus / online cohort / self-paced | Cowork projects (Skills Builder); agent exercises (HBS) | None stated (completion) | Business-level | Harvard certificate / microcredential | $250–$3,300 |
| MIT PE / xPRO [24][25][26] | 7–16 weeks | Online, webinars | Capstone strategy, peer review | Capstone | Strategy | MIT certificate + CEUs | $3,100–$5,610 |
| Maven AI Evals [27] | 10 lessons, 34 live sessions, 8 weeks | Live cohort + recordings | Optional homework; office hours | Certificate of Completion | Expert | 1,198 reviews, 4.7; named instructors | $4,500 |
| Boot.dev [28][29] | Gamified paths; 20-lesson agent course | Interactive browser lessons | Coding challenges, project | Lesson completion (membership) | Intermediate | Certificate with membership | PKR 28,999/yr (PPP) |
| **DSP Mastery (brief)** | 16 modules in 5 parts, 14.7 h live lessons | Recorded Urdu/English video on Bunny; weekend live debugging | Build projects → screenshot in WhatsApp | None in platform; capstone form, no review UI, no rubric | Beginner → applied builder | DSP certificate (no issuing code path), 3 Claude Academy badges, 2 linkable founder credentials | PKR 30,000 one-time |

---

## 3. Differentiation opportunities for DSP (PROPOSAL unless marked)

The benchmark leaves real gaps. None of the ten programmes above does all of the following; most do none.

1. **A working AI workforce on day one.** No benchmark ships a ready-to-run system with the course. DSP's AI Brain + 18 AI Employees is unique in this set — but it is currently an *unlock after Module 1*, invisible to the comparison shopper. Lead with a 90-second demo of the Brain running a real task, and name it as the product, in the first screen.
2. **Urdu-first explanation, English-first terminology.** Every benchmark is English-only (Google AI Essentials lists 17 languages but its FAQ says English only [10]). The 12-beat lesson format in the brief ("concept in simple Urdu → English terminology") is a defensible pedagogical position no global player will copy for this market.
3. **Human supervision measured in days, not forum posts.** OpenAI, Anthropic, Google, Microsoft and NVIDIA have no human supervisor at all; DeepLearning.AI has a forum; Maven has office hours at $4,500. A named supervisor for 30 days plus weekend live debugging is a premium feature at a budget price — but only if it is *structured* (see Behind, item 3).
4. **WhatsApp as the support channel.** Kaggle's Discord produced 392,000 active participants [12] because it met developers where they already were. For Pakistan that channel is WhatsApp. Make the debugging channel a documented feature with response-time norms, not an informal group.
5. **Competency, not completion.** Adopt NVIDIA's wording [23]: a *completion* badge per module (auto, like Claude Academy) and a *competency* certificate only for a reviewed capstone. This single distinction would put DSP's certificate above every free badge in the table.
6. **A real-environment practical assessment, DSP-style.** Microsoft's Applied Skills lab (tasks delivered as emails, done in the live tool, 30–45 min, pass/fail) [21] is the model. DSP's version: a timed "client brief" delivered on WhatsApp, executed with the student's own AI Brain, judged on a published 100-mark rubric (brief).
7. **Evals and error analysis taught to beginners.** OpenAI's API pathway puts *Evaluate AI Applications* before *Design and Build Agentic Systems* [5]; DeepLearning.AI dedicates a module to evals and error analysis [9]; Maven charges $4,500 for it [27]. DSP teaches none of it (brief: "Not taught anywhere … evaluation datasets"). An Urdu "Does my Employee actually work? — 10 test cases before you ship" lesson would be the only one in the market.
8. **Cost accounting of a running agent.** Maven's L10 is "Cost Optimization" [27]; DeepLearning.AI covers latency and cost [9]. DSP has the section gated to null. Publishing a real monthly-cost table for the 18 Employees (from DSP's own dashboards, with as-of dates) would be a proof point no benchmark offers.
9. **Public, deadline-driven capstone showcase.** Kaggle's judged capstone produced 6,000 submissions [12]. A quarterly "DSP Build Week" with a public gallery of student agents and a named winner is cheap and turns graduates into marketing.
10. **Lifetime access that includes future cohorts.** Maven's lifetime access covers every future cohort and its office hours [27]. DSP already re-records lectures (M03, M05, M07 refreshed in Dec 2026 — brief); say so as a feature: "every lecture re-recorded as the tools change, free, forever".
11. **Portfolio with a client-ready handover pack.** No benchmark ends with documentation the learner can hand to a paying client. The brief's 12-deliverable graduation portfolio, if it includes a handover document and a maintenance checklist, is a unique "deliver to a real client" outcome.
12. **Price positioning against the right comparator.** Against Boot.dev at PKR 28,999/year [28] and Harvard's $250 Cowork course [17], PKR 30,000 one-time with a human supervisor and the AI Brain is a strong story — but only if the page quantifies hours honestly (see Behind, item 1).

---

## 4. Behind the benchmark — five blunt gaps

1. **Hours claim does not survive scrutiny.** Live lesson time is 14.7 h in 33 lessons; the site claims "30+" hours and schema `PT30H` (brief). DeepLearning.AI, Claude Academy and OpenAI all print exact lesson counts and durations [3][5][7]. A serious buyer will add up the curriculum accordion and find the gap. Fix the number or add the vault/archived material to the visible curriculum.
2. **Zero assessment inside the platform.** Every benchmark except Harvard/MIT (which assess by capstone) has at least a quiz; OpenAI publishes a pass mark; Microsoft runs a live lab. DSP auto-completes a lesson at 80 % watched and has no quiz, no graded project and no rubric (brief). The "Master certificate" is therefore a watch-time certificate — and the code to issue it does not exist (`mastery_certificates` has no writer; brief).
3. **Supervision is unstructured.** "One month supervised support" has no published cadence, deliverables or response norms; the schema still says 12 months (brief). Maven publishes office-hour counts and weekly hours [27]; Kaggle publishes a daily structure and a capstone deadline [12][13]. State what a supervised month contains, day by day.
4. **Three capstone definitions and no review path.** `/mastery/curriculum` FAQ, the capstone brief and the dashboard disagree on what the capstone is (brief). MIT's capstone has a defined artefact and a peer-review workshop [24]; Kaggle's has public judging [12]. Pick one definition, publish the rubric, build the review UI.
5. **Credential hygiene.** (a) The three Claude Academy badges are real and current [3], but Anthropic now calls them *completion badges*, not certificates, and the Skilljar URLs redirect [1] — DSP's copy must say "completion badges from Claude Academy (Anthropic)" and link to `academy.claude.com`. (b) "Agentic AI course, Harvard University" and "Claude-verified trainer" have no link in config (brief); Harvard sells four differently titled courses [15–18] and Anthropic's site shows no public "verified trainer" programme on the pages read (**UNVERIFIED**; the "Anthropic Partner Academy" for Claude Partner Network companies exists [1] but was not readable). Until linked, both lines are liabilities under the owner's own 18 Sep 2026 "every statistic needs a linkable primary source" ruling.

---

## 5. Citations (all accessed 30 Dec 2026)

1. Claude Academy, "We've moved to Claude Academy" (redirect target of anthropic.skilljar.com and anthropic.skilljar.com/claude-101) — https://academy.claude.com/help/skilljar
2. Claude Academy home — https://academy.claude.com/
3. Claude Academy course catalogue — https://academy.claude.com/courses
4. Claude Academy, *Claude Code 101* — https://academy.claude.com/courses/claude-code-101
5. OpenAI Help Center, "OpenAI Academy courses" — https://help.openai.com/en/articles/20001270-openai-academy-courses
6. OpenAI Academy home — https://academy.openai.com/
7. DeepLearning.AI, *AI Python for Beginners* — https://www.deeplearning.ai/short-courses/ai-python-for-beginners/
8. DeepLearning.AI, Membership — https://www.deeplearning.ai/membership/
9. DeepLearning.AI, *Agentic AI* — https://www.deeplearning.ai/courses/agentic-ai/
10. Coursera, *Google AI Essentials* — https://www.coursera.org/learn/google-ai-essentials
11. Google Skills, path 118 "Beginner: Introduction to Generative AI" (redirect from cloudskillsboost.google/paths/118) — https://www.skills.google/paths/118
12. Google Keyword blog, "Inside our 353,000-person vibe coding course" (3 Aug 2026) — https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap-2026/
13. Google Keyword blog, "Join the new AI Agents Vibe Coding Course from Google and Kaggle" — https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-genai-intensive-course-vibe-coding-june-2026
14. Google Developers badge, "5-Day AI Agents: Intensive Vibe Coding Course With Google" — https://developers.google.com/profile/badges/events/cloud/five-day-ai-agents
15. Harvard DCE Professional & Executive Development, *Agentic AI: Building Workflows for Business Impact* — https://professional.dce.harvard.edu/programs/agentic-ai/
16. Harvard PLL / Harvard Online, *Agentic AI Foundations: Business Applications and Risks* — https://pll.harvard.edu/course/agentic-ai-foundations-business-applications-and-risks
17. Harvard PLL / Harvard Online, *Agentic AI Skills Builder* — https://pll.harvard.edu/course/agentic-ai-skills-builder
18. HBS Online, *Designing Organizations for Agentic AI* — https://online.hbs.edu/courses/designing-organizations-agentic-ai/
19. Microsoft Learn, Microsoft Credentials — https://learn.microsoft.com/en-us/credentials/
20. Microsoft Learn, Applied Skills — https://learn.microsoft.com/en-us/credentials/applied-skills/
21. Microsoft Learn, Assessment lab FAQ — https://learn.microsoft.com/en-us/credentials/support/assessment-lab-frequently-asked-questions
22. NVIDIA DLI, Generative AI / LLM learning path — https://www.nvidia.com/en-us/learn/learning-path/generative-ai-llm/
23. NVIDIA DLI, Training support (pricing, certificates, labs, refunds) — https://www.nvidia.com/en-us/learn/training/support/
24. MIT Professional Education, *Applied AI for Digital Transformation* — https://professionalprograms.mit.edu/online-program-applied-ai/
25. MIT Professional Education, *Applied AI Bundle – Generative and Agentic AI* — https://professional.mit.edu/course-catalog/applied-ai-bundle-generative-and-agentic-ai
26. MIT xPRO, *Generative AI Playbook* — https://xpro.mit.edu/courses/course-v1:xPRO+GAI/
27. Maven, *AI Evals For Engineers & PMs* — https://maven.com/parlance-labs/evals
28. Boot.dev, Pricing (viewed from Pakistan; PPP pricing shown) — https://www.boot.dev/pricing
29. Boot.dev, *Build an AI Agent in Python* — https://www.boot.dev/courses/build-ai-agent-python

**Not readable on 30 Dec 2026 (recorded for transparency):** anthropic.skilljar.com (all paths redirect to [1]); verify.skilljar.com certificate pages (HTTP 403 to automated fetch — they appeared in search results as still live for past completions); kaggle.com/learn-guide pages (JavaScript-only, title visible but no body); harvardonline.harvard.edu course pages (HTTP 429; the pll.harvard.edu mirrors [16][17] were used instead); learn.nvidia.com course-detail pages (fields blank); Microsoft Applied Skills pricing; DeepLearning.AI PRO price on the membership page.
