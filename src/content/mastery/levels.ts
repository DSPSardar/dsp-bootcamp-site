// src/content/mastery/levels.ts — the seven levels of DSP AI Agent Mastery 2027.
//
// Levels are INTERNAL LEARNING MILESTONES, not professional qualifications: the
// copy must never call them certifications. Each level groups modules in the
// teaching order of course.json (array order) by their internal codes, which
// never change because student progress is keyed on them. A level's badge is
// earned at its GATE (a submitted artefact + a 10-question check), not by
// watch-time — see docs/mastery-2027/D-seven-level-architecture.md.
//
// `legacyBadge` keeps the name a student may already hold from the five old
// phase badges (Builder, Agent Engineer, Production-Ready, AI Solutions Seller,
// AI Search Dominator) so nobody loses a badge on their dashboard.
// `scripts/check-levels.mjs` asserts every module appears in exactly one level.
export type Level = {
  /** 1–7 */
  n: number
  name: string
  /** Internal module codes in teaching order. */
  modules: readonly string[]
  /** "After this level I can…" — one sentence, student-facing. */
  promise: string
  /** Honest label of what the student has made by the end of the level. */
  artefact: string
  /** BUILD-method stages this level advances. */
  build: readonly ('B' | 'U' | 'I' | 'L' | 'D')[]
  /** Badge awarded at the level gate. */
  badge: string
  /** The old phase badge whose holders keep their badge under the new name, if any. */
  legacyBadge?: string
}

export const LEVELS: readonly Level[] = [
  { n: 1, name: 'AI Explorer', modules: ['M01', 'M02'],
    promise: 'explain what an LLM, an agent and an AI Employee are, pick one business problem worth solving, and write a Job Description a model can follow.',
    artefact: 'Problem brief and Job Description v2', build: ['B', 'U'], badge: 'AI Explorer' },
  { n: 2, name: 'AI Operator', modules: ['M03', 'M09'],
    promise: 'set up your toolkit, install and fill your AI Brain, and give it knowledge and memory at the right rung of the Memory Ladder.',
    artefact: 'A working, filled AI Brain', build: ['U', 'I'], badge: 'AI Operator' },
  { n: 3, name: 'AI Agent Builder', modules: ['M07', 'M08'],
    promise: 'build one AI Employee with a Job Description, tools and an approval loop, connect it to a real tool and put it on a schedule.',
    artefact: 'AI Employee v1 (integrated prototype)', build: ['I'], badge: 'AI Agent Builder' },
  { n: 4, name: 'AI Automation Specialist', modules: ['M10', 'M14'],
    promise: 'use MCP properly, map a business workflow before automating it, decide when a second agent is justified, and serve several clients from one Employee.',
    artefact: 'Workflow map and architecture (automated prototype)', build: ['I', 'L'], badge: 'AI Automation Specialist', legacyBadge: 'Agent Engineer' },
  { n: 5, name: 'AI Application Developer', modules: ['M04', 'M05', 'M06'],
    promise: 'rebuild your Employee as real software with Claude Code: a website and a running app, every change on GitHub.',
    artefact: 'Source repository and a running web app', build: ['I'], badge: 'AI Application Developer', legacyBadge: 'Builder' },
  { n: 6, name: 'AI Systems Engineer', modules: ['M11', 'M12', 'M13'],
    promise: 'test it against a written set, secure it against injection and runaway cost, deploy it to a public URL and check it with the go-live QA list.',
    artefact: 'Production system on a live URL', build: ['L'], badge: 'AI Systems Engineer', legacyBadge: 'Production-Ready' },
  { n: 7, name: 'AI Entrepreneur', modules: ['M16', 'M15'],
    promise: 'publish pages built to be found by AI assistants, find and price clients, deliver with a proposal and a handover guide, and get paid.',
    artefact: 'Priced proposal and handover guide, delivered to a client', build: ['D'], badge: 'AI Entrepreneur', legacyBadge: 'AI Solutions Seller' },
] as const

/** The level a module code belongs to. */
export const levelOf = (code: string) => LEVELS.find((l) => l.modules.includes(code))

/** Old badge name → new level badge, for students who already hold one. */
export const LEGACY_BADGE_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  LEVELS.filter((l) => l.legacyBadge).map((l) => [l.legacyBadge as string, l.badge]),
)
