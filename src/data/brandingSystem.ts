// src/data/brandingSystem.ts: the 18 AI Employees and the 15 branding steps,
// as data. Moved word for word out of src/app/ai-brain/page.tsx (14 Dec 2026)
// so /ai-brain and /studio read the same list and can never disagree.
// Copy source: WEBSITE-CONTENT.md section 2.
import brain from '@/content/mastery/ai-brain.json'

const N = brain.pack.employees

// The 18 AI Employees, one line each (WEBSITE-CONTENT.md 2).
export const TEAMS: { name: string; people: [string, string][] }[] = [
  {
    name: 'Get clients',
    people: [
      ['Outreach Expert', 'finds the right prospects and drafts the first message.'],
      ['Competitor Analyst', 'studies your competitors and shows the gap you can win.'],
      ['Proposal Writer', 'turns a call into a clear proposal with a price.'],
      ['Follow-up Manager', 'tracks every lead and drafts the next message, so nobody is forgotten.'],
    ],
  },
  {
    name: 'Marketing and brand',
    people: [
      ['Brand Strategist', 'sets your mission, values, positioning, story and names, and checks every quarter that the brand still matches.'],
      ['Content Creator', 'posts, scripts, captions and emails in your voice.'],
      ['Social Growth Strategist', 'what to post, when, and why.'],
      ['YouTube Growth Strategist', 'video ideas, titles, descriptions and thumbnails.'],
      ['Ads Reviewer', 'reads your ad results and says what to stop, keep and test.'],
      ['SEO & AI Search Specialist', 'helps you get found on Google, Google Maps, and in answers from ChatGPT, Gemini and Perplexity.'],
      ['PR & Reputation Manager', 'replies to reviews, writes press releases, tracks what people say about you, and drafts crisis replies.'],
      ['Brand Designer', 'your logo, colours and brand rules, kept in one place.'],
      ['Poster Designer', 'clean, on-brand posters and social graphics.'],
      ['Video Editor', 'turns raw recordings into clean videos and short clips.'],
    ],
  },
  {
    name: 'Run the business',
    people: [
      ['Personal Assistant', 'plans your day and prepares you for meetings.'],
      ['Customer Support', 'drafts replies to questions and complaints.'],
      ['Website Builder', 'plans, writes and builds your website, page by page.'],
      ['Presentation Designer', 'turns notes into a clear slide deck.'],
    ],
  },
]
// Running number 01–18 across the three teams.
export const ALL = TEAMS.flatMap((t) => t.people)
export const NUM = new Map(ALL.map(([name], i) => [name, String(i + 1).padStart(2, '0')]))
// The list above and the pack students download must agree, or the build stops.
if (ALL.length !== N) {
  throw new Error(`brandingSystem.ts lists a different number of AI Employees than ai-brain.json (${N})`)
}

// The 15 steps of the AI Branding System, in 4 stages (WEBSITE-CONTENT.md 2).
export type StepRow = [string, string, string, string] // #, step, what you get, AI Employees
export const STAGES: { name: string; rows: StepRow[] }[] = [
  {
    name: 'Stage 1. Foundation: who you are',
    rows: [
      ['1', 'Brand strategy', 'Mission, vision, values, purpose', 'Brand Strategist'],
      ['2', 'Market and competitor research', 'Your customer, your competitors, the gap you can win', 'Competitor Analyst'],
      ['3', 'Positioning and brand story', 'Why you, your promise, your story, tagline', 'Brand Strategist, Content Creator'],
      ['4', 'Naming and brand architecture', 'Names for products and sub-brands, and how they fit together', 'Brand Strategist'],
      ['5', 'Voice and messaging', 'How you sound, key messages, words to use and avoid', 'Brand Strategist, Content Creator'],
    ],
  },
  {
    name: 'Stage 2. Identity: how you look',
    rows: [
      ['6', 'Visual identity', 'Logo, colours, fonts, image style', 'Brand Designer'],
      ['7', 'Brand guidelines', 'A one-page brand guide', 'Brand Designer'],
      ['8', 'Corporate collateral', 'Business card, letterhead, email signature, invoice, company profile, pitch deck, social and WhatsApp profile kit', 'Brand Designer, Presentation Designer'],
    ],
  },
  {
    name: 'Stage 3. Presence: where you are seen and found',
    rows: [
      ['9', 'Digital presence', 'Website, social profiles, Google Business Profile', 'Website Builder, SEO & AI Search Specialist'],
      ['10', 'Content and campaigns', 'Posts, posters, reels, YouTube videos, ads', 'Content Creator, Poster Designer, Video Editor, Social Growth Strategist, YouTube Growth Strategist, Ads Reviewer'],
      ['11', 'AI search visibility', 'Being named when people ask ChatGPT, Gemini or Perplexity', 'SEO & AI Search Specialist'],
    ],
  },
  {
    name: 'Stage 4. Reputation: what people say about you',
    rows: [
      ['12', 'Customer experience', 'On-brand replies and support answers, your day and meetings organised', 'Customer Support, Personal Assistant'],
      ['13', 'PR and reputation', 'Review replies, press releases, media pitches, brand mention tracking, crisis replies', 'PR & Reputation Manager'],
      ['14', 'Employer branding', 'Why work with you, company LinkedIn, job posts, culture posts', 'Content Creator, Brand Strategist'],
      ['15', 'Brand audit', 'A check every quarter that everything is still on brand, and a monthly report', 'Brand Strategist, PR & Reputation Manager'],
    ],
  },
]
// Then: turn the brand into clients. Not a branding step.
export const CLIENT_ROWS: [string, string, string][] = [
  ['Find', 'A prospect list and first messages', 'Outreach Expert'],
  ['Follow up', 'Every lead tracked, the next message drafted', 'Follow-up Manager'],
  ['Close', 'A clear proposal with a price', 'Proposal Writer'],
]
// Every employee named in the steps must be one of the 18, or the build stops.
for (const who of [...STAGES.flatMap((st) => st.rows.map((r) => r[3])), ...CLIENT_ROWS.map((r) => r[2])]) {
  for (const name of who.split(', ')) {
    if (!NUM.has(name)) throw new Error(`brandingSystem.ts names "${name}", who is not one of the AI Employees`)
  }
}
if (STAGES.flatMap((st) => st.rows).length !== 15) throw new Error('brandingSystem.ts STAGES must list exactly 15 steps')

// What each AI Employee reads from the AI Brain before it starts. Taken from
// the employee files in the pack students download (DSP-AI-Brain.zip, v1.2),
// not guessed: recheck it there when the pack changes.
const PART = {
  me: 'who you are',
  work: 'your offers, customers and proof',
  brand: 'your colours, logo and voice',
  prefs: 'how you like to work',
} as const
const READS: Record<string, (keyof typeof PART)[]> = {
  'Outreach Expert': ['work', 'prefs'],
  'Competitor Analyst': ['work'],
  'Proposal Writer': ['work'],
  'Follow-up Manager': ['work', 'prefs'],
  'Brand Strategist': ['me', 'work', 'brand', 'prefs'],
  'Content Creator': ['work', 'brand', 'prefs'],
  'Social Growth Strategist': ['me', 'work', 'brand'],
  'YouTube Growth Strategist': ['work', 'brand'],
  'Ads Reviewer': ['work'],
  'SEO & AI Search Specialist': ['work', 'brand'],
  'PR & Reputation Manager': ['work', 'brand', 'prefs'],
  'Brand Designer': ['work', 'brand', 'prefs'],
  'Poster Designer': ['work', 'brand', 'prefs'],
  'Video Editor': ['work', 'brand', 'prefs'],
  'Personal Assistant': ['me', 'work'],
  'Customer Support': ['work', 'prefs'],
  'Website Builder': ['work', 'brand'],
  'Presentation Designer': ['work', 'brand', 'prefs'],
}
/** One plain line, e.g. "Who you are; your offers, customers and proof." */
export function readsLine(name: string): string {
  const parts = READS[name]
  if (!parts) throw new Error(`brandingSystem.ts has no READS entry for "${name}"`)
  const line = parts.map((p) => PART[p]).join('; ')
  return `${line.charAt(0).toUpperCase()}${line.slice(1)}.`
}
for (const [name] of ALL) readsLine(name)
