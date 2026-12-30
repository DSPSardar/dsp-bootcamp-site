// src/content/mastery/tools-costs.ts — every tool the course uses, what it
// costs, and whether a student needs it (owner QA pass, 30 Dec 2026).
//
// Three groups: REQUIRED to finish the course, OPTIONAL (a paid shortcut or a
// nice-to-have), and PRODUCTION (what a client's live system pays for, which a
// student only meets at Level 6 and in the Graduation cost estimate). Every
// price was read from the vendor's own pricing or docs page on `CHECKED`, with
// the URL kept here so it can be re-read. When a vendor changes a price, change
// the row AND the date. Never round a free tier up to "free for everything":
// the Vercel Hobby and Twilio sandbox rows exist because both are commonly
// misdescribed as free for client work.
export type ToolCost = {
  tool: string
  use: string
  /** What the student pays, in the vendor's own terms. */
  cost: string
  /** The official page the row was read from. */
  source: string
}

export const CHECKED = '30 December 2026'

export const REQUIRED: readonly ToolCost[] = [
  { tool: 'Claude (claude.ai), free plan', use: 'Your AI Brain and 18 AI Employees run in a Claude Project; Levels 1 to 4.',
    cost: 'Free. Up to five Projects with instructions and uploaded knowledge files.', source: 'https://claude.com/pricing' },
  { tool: 'GitHub, Free plan', use: 'Every project\u2019s code and history; Level 5 onwards.',
    cost: 'Free. Unlimited public and private repositories.', source: 'https://github.com/pricing' },
  { tool: 'Vercel, Hobby plan', use: 'Your own website and the course projects; Levels 5 and 6.',
    cost: 'Free for personal, non-commercial use. A client\u2019s or a business\u2019s site belongs on Pro, $20 per developer seat a month.', source: 'https://vercel.com/docs/plans/hobby' },
  { tool: 'Google Sheets and Google Calendar APIs', use: 'Order logs, lead lists and bookings through connectors; Levels 3 and 4.',
    cost: 'Free with a Google account within the default quotas (Sheets 300 requests a minute per project; Calendar 10,000 a minute per project).', source: 'https://developers.google.com/sheets/api/limits' },
]

export const OPTIONAL: readonly ToolCost[] = [
  { tool: 'Claude Pro', use: 'Needed for Claude Code, the tool Level 5 builds with. Not needed for the AI Brain or the AI Employees.',
    cost: '$20 a month, or $17 a month billed yearly. Claude Code is not on the free plan.', source: 'https://claude.com/pricing' },
  { tool: 'Claude API (prepaid credit)', use: 'The alternative way to run Claude Code, and what your own deployed agent calls at Level 6.',
    cost: 'No free tier or signup credit. Minimum top-up $5. Claude Haiku 5.5: $0.10 per million input tokens and $0.50 per million output; Claude Sonnet 5.6: $2 and $10.', source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { tool: 'Railway', use: 'A backend or database that must keep running; Level 6, when Vercel alone is not enough.',
    cost: 'Free plan with $5 of usage credit a month and no card; Hobby $5 a month including $5 of usage.', source: 'https://railway.com/pricing' },
  { tool: 'Resend', use: 'Transactional email from your Employee; the Level 3 external-API exercise.',
    cost: 'Free: 3,000 emails a month, 100 a day, three domains. Pro $20 a month.', source: 'https://resend.com/pricing' },
  { tool: 'OpenWeatherMap', use: 'A simple "fetch external data" tool to practise with; Level 3.',
    cost: 'Free: 60 calls a minute and 1,000,000 a month for current weather and the 5-day forecast. The One Call API is a separate paid product.', source: 'https://openweathermap.org/price' },
  { tool: 'A .com domain', use: 'Your own address instead of a vercel.app one; Level 6, recommended for client work.',
    cost: 'Roughly $10 to $16 for the first year and about $20 a year to renew at Namecheap, plus a $0.20 ICANN fee; Cloudflare Registrar sells at registry cost with no markup.', source: 'https://www.cloudflare.com/products/registrar/' },
]

export const PRODUCTION: readonly ToolCost[] = [
  { tool: 'Claude API usage of a live agent', use: 'The one bill that grows with conversations. Level 6 measures it per conversation and sets a spending cap; the Graduation cost estimate shows the working.',
    cost: 'Per token at the prices above. A small agent on Haiku 5.5 is cents to a few dollars a month; the course never quotes a figure it has not measured.', source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { tool: 'WhatsApp for a client (Twilio sandbox, then a real sender)', use: 'Only when a client\u2019s use case needs a WhatsApp channel; Level 4 and Level 7.',
    cost: 'The Twilio sandbox is for testing only: messages are billed at Twilio\u2019s standard WhatsApp rates (a trial account includes 100 free WhatsApp messages), the join expires every three days, and only Twilio\u2019s three built-in templates work. Going live needs your own WhatsApp sender.', source: 'https://www.twilio.com/docs/whatsapp/sandbox' },
  { tool: 'Getting paid from abroad', use: 'Level 7: how a Pakistani freelancer receives international payment.',
    cost: 'Payoneer opens accounts for Pakistani freelancers and withdraws in PKR to a local bank or JazzCash; fees depend on the method. Wise does not open accounts for residents of Pakistan, but a client abroad can pay your Pakistani bank account through their own Wise account.', source: 'https://wise.com/pk/blog/receive-international-payments-in-pakistan' },
]

/** The lines shown right beside the course fee (/mastery price block and
 *  /mastery/enrol). A summary of the rows above: change them together. */
export const AT_A_GLANCE = [
  { when: 'Levels 1 to 4', cost: 'Free plans are enough', what: 'Your AI Brain and 18 AI Employees run in a free Claude Project.' },
  { when: 'Level 5', cost: 'Claude Pro at $20 a month, or prepaid API credit from $5', what: 'Claude Code has no free plan.' },
  { when: 'Level 6', cost: 'Prepaid API credit, minimum $5', what: 'Your own live agent runs on it, even if you have Claude Pro.' },
  { when: 'A client\u2019s live system', cost: 'Paid by the client', what: 'You learn to estimate it at Level 6, before you quote.' },
] as const
