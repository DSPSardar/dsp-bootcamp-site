// src/content/message.ts: the one message of the whole site (owner, 1 Jan 2027:
// "every page must be same"). Pages read the heading, the two parts, the
// support line and the four teams from here and never type their own copy of
// them. `npm run test:message` stops the build when a page drifts.
import brain from '@/content/mastery/ai-brain.json'
import { LEVELS } from '@/content/mastery/levels'

export const N = brain.pack.employees
export const HEADING = 'Build AI-Powered Business Solutions for International Clients.'
export const SUBLINE = 'Let Your AI Employees Do the Work.'

export const PART_1 = {
  label: 'Part 1',
  title: 'Download it. Put it to work.',
  // Owner's words, 1 Jan 2027. The 18 solutions are SOLUTION_OF below, one per AI Employee.
  line: `Your AI Brain with ${N} AI-Powered Business Solutions for International Clients, already built. You do not start from zero. You download it, install it, and give your first task the next day.`,
  href: '/ai-employees',
  go: `See the ${N} AI Employees`,
} as const

export const PART_2 = {
  label: 'Part 2',
  title: 'You describe it. AI writes the code. You ship it.',
  // Owner's words, 1 Jan 2027: taught in seven levels, each one named.
  line: `We teach you in seven levels: ${LEVELS.map((l) => l.name).join(', ')}.`,
  href: '/mastery/curriculum',
  go: 'See the seven levels',
} as const

/** What the site already promises on /mastery: the supervisor is for the first 30 days. */
export const SUPPORT = '30 days with a personal supervisor, at every step.'

/** The four client-work teams. The data sits with the pack (ai-brain.json). */
export const TEAMS: readonly { name: string; employees: readonly string[] }[] = brain.teams

/** What a client buys from each AI Employee. Each line is checked against that
 *  employee's skills in the AI Brain (Skills/), so nothing here is a promise
 *  the pack cannot keep. */
export const SOLUTION_OF: Readonly<Record<string, string>> = {
  'Outreach Expert': 'Prospect lists and first messages',
  'Competitor Analyst': 'Competitor and market gap report',
  'Proposal Writer': 'Proposals, quotations and packages',
  'Follow-up Manager': 'Lead tracking and follow-up',
  'Presentation Designer': 'Pitch decks and company profiles',
  'Software Engineer': 'Websites, web apps and business software',
  'Brand Strategist': 'Brand strategy and positioning',
  'Brand Designer': 'Logo and brand kit',
  'Content Creator': 'Posts, scripts, emails and articles',
  'Social Growth Strategist': 'Social media plan and page audit',
  'YouTube Growth Strategist': 'YouTube channel growth',
  'Ads Reviewer': 'Ad review and ad plan',
  'SEO & AI Search Specialist': 'SEO and Presence in AI',
  'PR & Reputation Manager': 'Reviews and reputation',
  'Poster Designer': 'Posters and social graphics',
  'Video Editor': 'Short clips and captions',
  'Personal Assistant': 'Daily plan, inbox and client reports',
  'Customer Support': 'Customer replies and FAQs',
}

if (LEVELS.length !== 7) throw new Error('message.ts says "Seven levels"; levels.ts no longer has seven')
const all = TEAMS.flatMap((t) => t.employees)
if (all.length !== N || new Set(all).size !== N) throw new Error(`message.ts: the four teams must hold the pack's ${N} AI Employees, each once`)
for (const n of all) if (!SOLUTION_OF[n]) throw new Error(`message.ts: no solution line for "${n}"`)
if (Object.keys(SOLUTION_OF).length !== N) throw new Error('message.ts: SOLUTION_OF names an AI Employee who is not in the pack')
