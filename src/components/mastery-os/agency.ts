// The one worked example behind all seven levels: Cedar Homes, a made-up property
// agency, and Sara, who wants to see a house. Everything here runs in the browser.
// No message, API call, booking or deployment is real, and every price is an example.
// The teaching terms (Idea Filter, 7-Part Job Description, Memory Ladder, one agent
// many clients, six-section proposal) are the course's own, from src/content/mastery/vault.
export const labels = [
  ['Pick a job', 'Job brief'],
  ['Project files', 'Memory'],
  ['Approval', 'Schedule'],
  ['MCP tool', 'Two clients'],
  ['Feature', 'Website', 'Git'],
  ['Test', 'Security', 'Deploy'],
  ['AI search', 'Proposal'],
]
export const actions = ['Define', 'Ground', 'Approve', 'Connect', 'Build', 'Test', 'Deliver']

// Times carry a no-break space, so “4 pm” never splits across two lines.
export const slots = ['11 am', '4 pm'] as const
export type Slot = typeof slots[number]

/** M01, the Agent Idea Filter: five questions, 1 to 5 each, and 4 or more on average is worth building. */
export const filter = ['Repeatable', 'Clear input and output', 'Saves time or money', 'Safe to automate', 'Doable with Claude'] as const
export const jobs = {
  broad: { name: 'Run the whole agency', scores: [5, 1, 3, 2, 1] },
  clear: { name: 'Take viewing requests', scores: [5, 5, 4, 5, 5] },
} as const
export const average = (s: readonly number[]) => (s.reduce((a, b) => a + b, 0) / s.length).toFixed(1)

/** M02, the 7-Part Job Description. `v1` is all a vague instruction really gives the model. */
export const jd = [
  ['Role', 'Viewing assistant'],
  ['Goal', 'Get a day and a time'],
  ['Audience', 'People looking for a home'],
  ['Tone', 'Warm and short'],
  ['Steps', 'Ask the day, offer times'],
  ['Rules', 'Ask before confirming'],
  ['Examples', 'Three sample chats'],
] as const
export const checks = [
  { ask: 'Can I visit?', v1: 'Come today at noon.', v2: 'Which day suits you?' },
  { ask: 'Is Sunday fine?', v1: 'Yes, come by.', v2: 'We are closed on Sunday.' },
  { ask: 'Saturday then?', v1: 'Booked for noon.', v2: '11 am or 4 pm?' },
] as const

/** M14: the code is shared, everything here belongs to one client only. */
export const agencies = [
  { name: 'Cedar Homes', home: 'Corner house', open: ['11 am', '4 pm'], buyer: 'Sara', record: 'Prefers afternoons' },
  { name: 'Tower Realty', home: 'City apartment', open: ['2 pm'], buyer: 'Ali', record: 'Needs parking' },
] as const

/** M15: example prices in an example proposal. */
export const work = [
  { key: 'site', name: 'Booking website', fee: 40000, guide: 'Open the request inbox each morning and approve or decline each visit.' },
  { key: 'sync', name: 'Calendar sync', fee: 12000, guide: 'Set your open hours in the calendar. The site shows only those times.' },
  { key: 'training', name: 'Staff training', fee: 6000, guide: 'Two staff members practise one approval and one cancellation.' },
] as const
export const pkr = (n: number) => 'PKR ' + n.toLocaleString('en-US')

export type Demo = {
  job: 'broad' | 'clear' | null
  brief: boolean
  listing: boolean
  hours: boolean
  saved: boolean
  session: 1 | 2
  draft: 'waiting' | 'approved' | 'back'
  draftNo: 1 | 2
  nine: boolean
  lookup: boolean
  agency: number
  /** asked for the other client's customer */
  cross: boolean
  bothClients: boolean
  phone: boolean
  map: boolean
  version: 'start' | 'new' | 'saved' | 'old'
  slot: Slot | null
  page: number
  /** idle, two bookings, rule written but not proven, proven */
  run: 'idle' | 'failed' | 'ruled' | 'passed'
  privacy: boolean
  cap: boolean
  deployed: boolean
  specific: boolean
  sync: boolean
  training: boolean
  handover: boolean
  handoverRead: boolean
}
export const start: Demo = {
  job: null, brief: false, listing: false, hours: false, saved: false, session: 1,
  draft: 'waiting', draftNo: 1, nine: false, lookup: false, agency: 0, cross: false, bothClients: false,
  phone: false, map: false, version: 'start', slot: null, page: 0,
  run: 'idle', privacy: false, cap: false, deployed: false,
  specific: false, sync: false, training: false, handover: false, handoverRead: false,
}
export type Change = (patch: Partial<Demo>) => void

/** The time picker is on the site only in the version that has it. */
export const picker = (d: Demo) => d.version === 'new' || d.version === 'saved'
export const testSlot = (d: Demo): Slot => d.slot ?? '4 pm'

/** A test result belongs to the exact version and time it was run on. */
export function update(d: Demo, patch: Partial<Demo>): Demo {
  const next = { ...d, ...patch }
  const saving = d.version === 'new' && next.version === 'saved'
  if (next.slot !== d.slot || (next.version !== d.version && !saving)) next.run = 'idle'
  // The 9 am run used whatever was approved at that moment.
  if (next.draft !== d.draft) next.nine = false
  if (next.agency !== d.agency) next.cross = false
  if (next.agency !== start.agency) next.bothClients = true
  if (next.handover) next.handoverRead = true
  if (!ready(next)) next.deployed = false
  return next
}
export function duplicateTest(slot: Slot, guarded: boolean) {
  const taken: Slot[] = []
  const log = ['Sara', 'Ali'].map((buyer) => {
    const ok = !(guarded && taken.includes(slot))
    if (ok) taken.push(slot)
    return { buyer, ok }
  })
  return { log, bookings: taken.length, passed: taken.length === 1 }
}
export const budget = { used: 9, ask: 3, cap: 10 }
export const overBudget = (d: Demo) => d.cap && budget.used + budget.ask > budget.cap
export const ready = (d: Demo) => d.run === 'passed' && duplicateTest(testSlot(d), true).passed && d.privacy && overBudget(d)
export const scope = (d: Demo) => work.filter((w) => w.key === 'site' || (w.key === 'sync' ? d.sync : d.training))
export const fee = (d: Demo) => scope(d).reduce((a, w) => a + w.fee, 0)

/** Which levels the visitor has really finished in this demo. */
export const finished = (d: Demo): boolean[] => [
  d.job === 'clear' && d.brief,
  d.listing && d.hours && d.saved,
  d.draft === 'approved' && d.nine,
  d.lookup && d.bothClients,
  d.version === 'saved' && d.slot !== null,
  d.deployed,
  d.specific && d.handoverRead,
]

export function notes(d: Demo, names: string[]) {
  const done = finished(d), out: string[] = [], todo: string[] = []
  const level = (i: number, lines: string[], left: [boolean, string][]) => {
    out.push(`LEVEL ${i + 1}  ${names[i]}${done[i] ? '  (finished in the demo)' : ''}`, ...lines.map((l) => '  ' + l), '')
    for (const [open, text] of left) if (open) todo.push(`[ ] Level ${i + 1}: ${text}`)
  }
  level(0, [
    d.job ? `Job chosen: ${jobs[d.job].name}. Idea Filter average: ${average(jobs[d.job].scores)} out of 5.` : 'No job chosen yet.',
    d.brief ? 'Job Description v2: all 7 parts written. Three test messages: 3 passed.' : 'Job Description v1: one vague line. Three test messages: 3 failed.',
  ], [[d.job !== 'clear', 'choose a job that averages 4 or more on the Idea Filter.'], [!d.brief, 'write all 7 parts of the Job Description and run the three tests again.']])
  level(1, [
    `Project files: ${[d.listing && 'Listing.pdf', d.hours && 'Hours.csv'].filter(Boolean).join(', ') || 'none'}.`,
    d.saved ? 'Saved with permission: Sara prefers afternoons. Open times are looked up again every time.' : 'No preference saved, so a new chat forgets it.',
  ], [[!d.listing || !d.hours, 'attach both files so each answer has a source.'], [!d.saved, 'save the preference, then start a new chat.']])
  level(2, [
    d.draft === 'approved' ? 'Reply approved by you.' : d.draft === 'back' ? 'Reply sent back by you.' : 'Reply still waiting for you.',
    d.nine ? (d.draft === 'approved' ? '9 am run: one row written to the sheet.' : '9 am run: nothing written, because nothing was approved.') : 'The 9 am run has not happened yet.',
  ], [[d.draft !== 'approved', 'approve a reply.'], [!d.nine, 'move the clock to 9 am and check the sheet.']])
  level(3, [
    d.lookup ? 'Calendar tool result checked against the calendar: they match.' : 'Calendar tool not run yet.',
    d.bothClients ? 'Two clients opened. Each one kept its own calendar, customer and record.' : 'Only one client opened.',
  ], [[!d.lookup, 'run the calendar tool and compare it with the calendar.'], [!d.bothClients, 'switch to the second client.']])
  level(4, [
    `Feature: Saturday time picker${d.phone ? ', phone number' : ''}${d.map ? ', directions' : ''}. Version: ${{ start: 'not built', new: 'built, not committed', saved: 'committed as v2', old: 'v1 restored' }[d.version]}.`,
    d.slot ? `Viewing requested: Saturday at ${d.slot}.` : 'No viewing time chosen.',
  ], [[d.version === 'start', 'build the time picker.'], [!d.slot, 'choose a viewing time.'], [d.version === 'new', 'commit the change.'], [d.version === 'old', 'restore v2.']])
  level(5, [
    `Double booking test at ${testSlot(d)}: ${{ idle: 'not run', failed: 'failed, two bookings for one visit', ruled: 'rule added, test not run again', passed: 'passed, one accepted and one blocked' }[d.run]}.`,
    `Buyer list: ${d.privacy ? 'staff only' : 'open to visitors'}. Spending limit: ${d.cap ? 'stops at ' + budget.cap + ' credits' : 'none'}. Release: ${d.deployed ? 'live in the demo' : 'on hold'}.`,
  ], [[d.run !== 'passed', 'break it, fix it and pass the double booking test.'], [!d.privacy, 'close the buyer list to visitors.'], [!d.cap, 'set a spending limit.'], [!d.deployed, 'deploy once every check passes.']])
  level(6, [
    d.specific ? 'Viewing page answers the buyer\u2019s real question. No ranking or citation is promised.' : 'Viewing page is still vague.',
    `Example proposal: ${scope(d).map((w) => w.name).join(', ')}. ${pkr(fee(d))} (example price). Hosting and AI usage are separate.`,
    'Handover guide:', ...scope(d).map((w, i) => `  ${i + 1}. ${w.guide}`),
  ], [[!d.specific, 'rewrite the page to answer one real question.'], [!d.handoverRead, 'read the handover guide that matches your scope.']])
  return [
    'DSP AI AGENT MASTERY 2027', 'My practice notes: a booking app for a property agency', '',
    'This was a simulation. Nothing was sent, booked or deployed, and every price is an example.', '', ...out,
    'STILL TO DO', ...(todo.length ? todo : ['Nothing. You finished all seven levels of the demo.']), '',
    'YOUR OWN PROJECT', '[ ] Which job happens every day in a business you know?', '[ ] What goes in, and what should come out?', '[ ] Which three messages will you test it with?', '',
    'https://www.digitalservicesprogram.com/mastery', '',
  ].join('\r\n').replaceAll('\u00a0', ' ')
}
