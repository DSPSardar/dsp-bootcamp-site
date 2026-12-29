// src/app/mastery/curriculum.ts — the 16 modules of the visible curriculum, as data.
//
// Feeds `syllabusSections` on the Course node in ./schema.ts, the module
// table on /ai-agent-course-in-urdu, the full curriculum page at
// /mastery/curriculum and /llms.txt. Each entry MUST mirror the module's
// <summary> title and its "Outcome" line in the #curriculum accordion of
// ./page.tsx (schema may only describe what a visitor can read) — the
// outcomes here are the page's, not course.json's, which is worded
// differently. `build` mirrors the accordion's "You build" line and `phase`
// the phase names of the /mastery journey rail. The capstone (CAP) is
// deliberately not a syllabus section — it is exported separately for
// /mastery/curriculum. `npm run test:schema` diffs this file against the
// page, so edit both together. Lesson counts and minutes are NOT published
// here or anywhere on the site.
export type CurriculumPhase = { id: string; name: string; span: string }

export const MASTERY_PHASES: readonly CurriculumPhase[] = [
  { id: '1', name: 'Part 1 — Build your AI Brain', span: 'Modules 1–4' },
  { id: '2', name: 'Part 2 — Hire your 18 AI Employees', span: 'Modules 5–8' },
  { id: '3', name: 'Part 3 — Build it and go live', span: 'Modules 9–14 — open from day one' },
  { id: '4', name: 'Part 4 — Presence in AI', span: 'Module 15 — open from day one' },
  { id: '5', name: 'Part 5 — Get paid', span: 'Module 16 + capstone — open from day one' },
]

/** Student-facing number in teaching order ('01'…'16'); `code` stays the internal id used in URLs and progress. */
export const moduleLabel = (code: string) => { const i = MASTERY_CURRICULUM.findIndex((m) => m.code === code); return i < 0 ? code : String(i + 1).padStart(2, '0') }

export type CurriculumModule = { code: string; title: string; outcome: string; build: string; phase: string }

export const MASTERY_CURRICULUM: readonly CurriculumModule[] = [
  { code: 'M01', title: 'AI Foundations for your AI Brain', phase: '1',
    outcome: 'Understand what an LLM and an AI Employee are, what each can\'t do, and why one AI Brain matters more than any single tool.',
    build: '5 ideas through the Agent Idea Filter, one chosen with a clear user and success condition.' },
  { code: 'M02', title: 'Feeding the Brain: Context Engineering', phase: '1',
    outcome: 'Write the Context files your AI Brain runs on and explain why context, not prompts, decides whether an AI Employee works.',
    build: 'Your JD v2 with three real test inputs and a note on what you changed.' },
  { code: 'M03', title: 'One Brain, any model: Claude, ChatGPT, Gemini', phase: '1',
    outcome: 'Know the models your AI Brain can run on and why the Brain stays the same whichever you pick.',
    build: 'A working Claude Project and a completed setup checklist.' },
  { code: 'M09', title: 'How your Brain remembers: RAG & Memory', phase: '1',
    outcome: 'Give your AI Brain knowledge and memory using the Memory Ladder; pick the right rung.',
    build: 'Five grounded answers from a knowledge base and memory across two sessions.' },
  { code: 'M07', title: 'Hire your first AI Employee', phase: '2',
    outcome: 'Build a real AI Employee with a Job Description, tools and a loop that completes a multi-step task and asks for your yes.',
    build: 'A demo of your AI Employee doing its real job for your business, end to end, plus its architecture on one page.' },
  { code: 'M08', title: 'Giving Employees hands: Integrate and Automate', phase: '2',
    outcome: 'Connect your AI Brain to your tools with APIs and MCP, then put your AI Employees on a schedule.',
    build: 'A real action sent by email/Sheets from your agent, with a clean repo history.' },
  { code: 'M10', title: 'Giving Employees hands: MCP', phase: '2',
    outcome: 'Connect an AI Employee to real tools via MCP and explain what MCP standardises.',
    build: 'An MCP tool executing from the agent, result visible in the external app.' },
  { code: 'M14', title: 'The AI Team: 18 Employees working together', phase: '2',
    outcome: 'Turn one Employee into a business system: one team, many clients, notifications, and when multi-agent is justified.',
    build: 'Your AI Employee serving two businesses from one deployment.' },
  { code: 'M04', title: 'Vibe Coding', phase: '3',
    outcome: 'Build working software by describing it with Claude Code: PLAN → BUILD ONE FEATURE → TEST → COMMIT → NEXT.',
    build: 'Your AI Employee running locally, on video.' },
  { code: 'M05', title: 'Your home base that AI reads: Websites', phase: '3',
    outcome: 'Ship the website AI reads and cites, from a one-page spec, no hand-written code.',
    build: 'Your business\'s four pages, desktop and mobile screenshots.' },
  { code: 'M06', title: 'Git & GitHub', phase: '3',
    outcome: 'Version-control every project: commit, push, branch, recover a mistake, fix permission errors.',
    build: 'A public repo with ten meaningful commits.' },
  { code: 'M11', title: 'Testing & Observability', phase: '3',
    outcome: 'Test systematically with the DSP 10-Question Test Sheet and read logs to diagnose.',
    build: 'The completed sheet, three fixes with before/after, and a log.' },
  { code: 'M12', title: 'Security', phase: '3',
    outcome: 'Protect keys, block prompt injection, limit what the agent can do and spend, handle data responsibly.',
    build: 'A 15-point checklist signed off and ten injection attempts logged.' },
  { code: 'M13', title: 'Deployment', phase: '3',
    outcome: 'Put your AI Employee on a public HTTPS URL with hosted backend, env vars and go-live QA.',
    build: 'The live URL — share it in the group.' },
  { code: 'M16', title: 'Presence in AI', phase: '4',
    outcome: 'When someone asks ChatGPT, Gemini, Claude or Google AI for your service, your brand is the one it names. Build it for yourself, then run it for clients.',
    build: 'Your first Dominance page: one query → live URL → SEO Win Score. Open from day one, no prerequisites.' },
  { code: 'M15', title: 'Get paid: Selling AI Solutions', phase: '5',
    outcome: 'Two paths, same system: sell Presence in AI as a monthly retainer, or be the person companies hire to run their AI team.',
    build: 'A discovery sheet and a proposal for a real business.' },
]

/** The capstone — shown on /mastery and /mastery/curriculum, never a syllabus section. */
export const MASTERY_CAPSTONE: CurriculumModule = {
  code: 'CAP', title: 'Capstone — your own agent', phase: '5',
  outcome: 'Build, test, secure, deploy and pitch an original AI solution for a real business problem you chose — not the course\'s café worked example.',
  build: 'Live URL, repo, 3-minute demo, 1-page proposal — reviewed by the DSP team. This earns the certificate.',
}
