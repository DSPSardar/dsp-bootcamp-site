// The one worked example behind all seven levels: Juniper Realty, a made-up property
// agency, and Sara, who wants to see a house. Everything here runs in the browser.
// No message, API call, booking or deployment is real, and every price is an example.
// The teaching terms (Idea Filter, 7-Part Job Description, Memory Ladder, one agent
// many clients, six-section proposal) are the course's own, from src/content/mastery/vault.
export const labels = [
  ['Pick a job', 'Job brief'],
  ['Project files', 'Memory'],
  ['Approval', 'Schedule'],
  ['MCP tool', 'Clients'],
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
  { city: 'Austin', clock: 'Central Time', name: 'Juniper Realty', home: 'Maple House', open: ['11 am', '4 pm'], buyer: 'Sara', record: 'Prefers afternoons' },
  { city: 'London', clock: 'UK time', name: 'Elm & Vale', home: 'Camden flat', open: ['10 am'], buyer: 'Oliver', record: 'Needs bike storage' },
  { city: 'Dubai', clock: 'Gulf Standard Time', name: 'Palm Quay', home: 'Marina apartment', open: ['2 pm'], buyer: 'Omar', record: 'Needs parking' },
] as const

/** M15: example prices in an example proposal. Never the course fee (scripts/check-level-demos.mjs). */
export const work = [
  { key: 'site', name: 'Booking website', fee: 1200, days: 6, gives: 'Four pages, a Saturday time picker and a request inbox', guide: 'Open the request inbox each morning and approve or decline each visit.' },
  { key: 'sync', name: 'Calendar integration', fee: 350, days: 2, gives: 'Open hours read from the office calendar', guide: 'Set your open hours in the calendar. The site shows only those times.' },
  { key: 'training', name: 'Staff training', fee: 150, days: 1, gives: 'One session for two staff members, with a recording', guide: 'Two staff members practice one approval and one cancellation.' },
] as const
export const usd = (n: number) => '$' + n.toLocaleString('en-US')

/** M09: what the build does, in the order it does it. Each stage changes the page you can see. */
export const stages = [
  ['Reading the project', '4 pages found. The Viewing page only says “call the office”.'],
  ['Understanding the request', 'Saturday tours at 11 am and 4 pm Central. Staff confirm each one.'],
  ['Creating the feature', 'A new section on the Viewing page, under the house.'],
  ['Adding the booking interface', 'Two time buttons and a request button.'],
  ['Testing mobile responsiveness', 'Checked at 360 px wide. Every button is easy to tap.'],
  ['Feature ready', 'Now try it yourself on the phone.'],
] as const

/** M13: four protections. Two keep people out, two keep the bill down. */
export const guards = [
  { key: 'privacy', name: 'Staff-only access', kind: 'Security' },
  { key: 'mask', name: 'Hide customer data', kind: 'Security' },
  { key: 'cap', name: 'Spending limit', kind: 'Cost' },
  { key: 'rate', name: 'Usage limit', kind: 'Cost' },
] as const

/** M16: what the client said on the call, and one thing they did not say. */
export const heard = [
  { key: 'night', text: 'Inquiries arrive at night', said: true },
  { key: 'lost', text: 'Staff lose appointments', said: true },
  { key: 'logo', text: 'They want a new logo', said: false },
] as const

// Buyer actions in the released copy never change the version or its original test inputs.
export type Visit = { slot: Slot | null; booked: boolean; tel: string; directions: boolean; page: number; second: boolean }
export type Demo = {
  visitor: Visit | null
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
  /** -1 when nothing is being built, otherwise the stage the build has reached */
  build: number
  version: 'start' | 'new' | 'saved' | 'old'
  /** how many checkpoints exist after version 1 */
  commits: number
  /** went back to version 1 and returned */
  restored: boolean
  slot: Slot | null
  /** the visit was requested on the site, not only chosen */
  booked: boolean
  tel: string
  directions: boolean
  page: number
  /** Level 6 was opened with the ready-made app, not the visitor's own build */
  sample: boolean
  /** idle, two bookings, rule written but not proven, proven */
  run: 'idle' | 'failed' | 'ruled' | 'passed'
  privacy: boolean
  mask: boolean
  cap: boolean
  rate: boolean
  deployed: boolean
  /** the live address is open */
  live: boolean
  specific: boolean
  night: boolean
  lost: boolean
  logo: boolean
  sync: boolean
  training: boolean
  doc: 'discovery' | 'proposal' | 'handover'
  /** the scope the visitor confirmed reading the handover guide for */
  handoverFor: string | null
}
export const start: Demo = {
  visitor: null, job: null, brief: false, listing: false, hours: false, saved: false, session: 1,
  draft: 'waiting', draftNo: 1, nine: false, lookup: false, agency: 0, cross: false, bothClients: false,
  phone: false, map: false, build: -1, version: 'start', commits: 0, restored: false, slot: null, booked: false, tel: '', directions: false, page: 0,
  sample: false, run: 'idle', privacy: false, mask: false, cap: false, rate: false, deployed: false, live: false,
  specific: false, night: false, lost: false, logo: false, sync: false, training: false, doc: 'discovery', handoverFor: null,
}
export type Change = (patch: Partial<Demo>) => void

/** The time picker is on the site only in the version that has it. */
export const picker = (d: Demo) => d.version === 'new' || d.version === 'saved'
export const building = (d: Demo) => d.build >= 0
export const testSlot = (d: Demo): Slot => d.slot ?? slots[1]
/** The newest checkpoint: version 2, or version 3 once extra requests were saved on top. */
export const latest = (d: Demo) => (d.commits > 1 ? 3 : 2)
export const scope = (d: Demo) => work.filter((w) => w.key === 'site' || (w.key === 'sync' ? d.sync : d.training))
export const scopeKey = (d: Demo) => scope(d).map((w) => w.key).join('+')
export const fee = (d: Demo) => scope(d).reduce((a, w) => a + w.fee, 0)
export const days = (d: Demo) => scope(d).reduce((a, w) => a + w.days, 0)
export const heardRight = (d: Demo) => d.night && d.lost && !d.logo
/** The guide counts as read only for the scope it was read for. */
export const handoverRead = (d: Demo) => d.handoverFor === scopeKey(d)

/** A test result belongs to the exact version, features and time it was run on. */
export function update(d: Demo, patch: Partial<Demo>): Demo {
  const next = { ...d, ...patch }
  const saving = d.version === 'new' && next.version === 'saved'
  if (saving) next.commits = Math.min(d.commits + 1, 2)
  if (d.version === 'old' && next.version === 'saved') next.restored = true
  if (next.version === 'start') { next.commits = 0; next.restored = false; next.slot = null; next.sample = false }
  if (picker(next) && next.commits === 0 && next.version === 'saved') next.commits = 1
  if (next.slot !== d.slot || next.phone !== d.phone || next.map !== d.map) { next.booked = false }
  if (!next.map) next.directions = false
  if (next.slot !== d.slot || next.phone !== d.phone || next.map !== d.map || (next.version !== d.version && !saving)) next.run = 'idle'
  // The 9 am run used whatever was approved at that moment.
  if (next.draft !== d.draft) next.nine = false
  if (next.agency !== d.agency) next.cross = false
  if (next.agency !== start.agency) next.bothClients = true
  if (!ready(next)) next.deployed = false
  if (!next.deployed) {
    next.live = false
    next.visitor = null
  } else if (!d.deployed) {
    next.visitor = { slot: next.slot, booked: next.booked, tel: next.tel, directions: false, page: 2, second: false }
  }
  return next
}
export function visitChange(v: Visit, patch: Partial<Visit>): Visit {
  const next = { ...v, ...patch }
  if (next.slot !== v.slot) next.booked = false
  if (!next.booked) next.second = false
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
export const protections = (d: Demo) => guards.filter((g) => d[g.key]).length
/** Release needs the app that was tested: the booking feature present, not mid-build, proven, and every protection on. */
export const ready = (d: Demo) => picker(d) && !building(d) && d.run === 'passed' && duplicateTest(testSlot(d), true).passed && protections(d) === guards.length && overBudget(d)

/** Which levels the visitor has really finished in this demo. */
export const finished = (d: Demo): boolean[] => [
  d.job === 'clear' && d.brief,
  d.listing && d.hours && d.saved,
  d.draft === 'approved' && d.nine,
  d.lookup && d.bothClients,
  d.version === 'saved' && d.booked,
  d.deployed,
  d.specific && heardRight(d) && handoverRead(d),
]
/** What each finished level leaves behind, in the order the visitor builds it. */
export const outcomes = ['Business problem', 'AI Brain', 'AI Employee', 'Automation', 'Working application', 'Tested system', 'Client-ready solution'] as const

export type Summary = { levels: { n: number; name: string; outcome: string; done: boolean; lines: string[] }[]; todo: string[] }
export function summary(d: Demo, names: string[]): Summary {
  const done = finished(d), levels: Summary['levels'] = [], todo: string[] = []
  const level = (i: number, lines: string[], left: [boolean, string][]) => {
    levels.push({ n: i + 1, name: names[i], outcome: outcomes[i], done: done[i], lines })
    for (const [open, text] of left) if (open) todo.push(`Level ${i + 1}: ${text}`)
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
    d.nine ? (d.draft === 'approved' ? '9 am run: one row written to the sheet.' : '9 am run: nothing written, because nothing was approved.') : 'The 9 am run has not happened yet.',
  ], [[d.draft !== 'approved', 'approve a reply.'], [!d.nine, 'move the clock to 9 am and check the sheet.']])
  level(3, [
    d.lookup ? 'Calendar tool result checked against the calendar: they match.' : 'Calendar tool not run yet.',
    d.bothClients ? 'Switched agencies. Each kept its own calendar and buyer details.' : 'Only one client opened.',
  ], [[!d.lookup, 'run the calendar tool and compare it with the calendar.'], [!d.bothClients, 'switch to another city and compare calendars.']])
  level(4, [
    `Feature: Saturday time picker${d.phone ? ', phone number' : ''}${d.map ? ', directions' : ''}. Version: ${{ start: 'not built', new: 'built, not committed', saved: `committed as version ${latest(d)}`, old: 'version 1 restored' }[d.version]}.`,
    d.booked && d.slot ? `Maple House tour requested for Saturday at ${d.slot} Central.` : d.slot ? `Tour time chosen: Saturday at ${d.slot} Central. Not requested yet.` : 'No viewing time chosen.',
  ], [[d.version === 'start', 'build the time picker.'], [!d.booked, 'request a viewing on the site.'], [d.version === 'new', 'commit the change.'], [d.version === 'old', 'return to the saved version.']])
  level(5, [
    `App under test: ${d.sample ? 'the ready-made sample app' : picker(d) ? 'your own build from Level 5' : 'none, the booking feature is not in the app'}.`,
    `Double booking test at ${testSlot(d)}: ${{ idle: 'not run', failed: 'failed, two bookings for one visit', ruled: 'rule added, test not run again', passed: 'passed, one accepted and one blocked' }[d.run]}.`,
    `Protections on: ${guards.filter((g) => d[g.key]).map((g) => g.name).join(', ') || 'none'}. Release: ${d.deployed ? 'live in the demo' : 'on hold'}.`,
  ], [[!picker(d), 'bring the booking feature back, or load the sample app.'], [d.run !== 'passed', 'break it, fix it and pass the double booking test.'], [protections(d) < guards.length, 'turn on all four protections.'], [!d.deployed, 'deploy once every check passes.']])
  level(6, [
    d.specific ? 'Viewing page answers the buyer\u2019s real question. No ranking or citation is promised.' : 'Viewing page is still vague.',
    heardRight(d) ? 'Client call: both real needs heard, nothing added.' : 'Client call: needs not confirmed yet.',
    `Juniper Realty proposal (USD): ${scope(d).map((w) => w.name).join(', ')}. ${usd(fee(d))} (example price), about ${days(d)} working days. Hosting and AI usage are separate.`,
    `Handover guide (${handoverRead(d) ? 'read for this scope' : 'not read for this scope'}): ${scope(d).map((w, i) => `${i + 1}. ${w.guide}`).join(' ')}`,
  ], [[!d.specific, 'rewrite the page to answer one real question.'], [!heardRight(d), 'tick what the client really said on the call.'], [!handoverRead(d), 'read the handover guide that matches your scope.']])
  return { levels, todo }
}

export function notes(d: Demo, names: string[]) {
  const s = summary(d, names)
  return [
    'DSP AI AGENT MASTERY 2027', 'My practice notes: a tour booking app for Juniper Realty in Austin, Texas', '',
    'This was a simulation. Nothing was sent, booked or deployed, and every price is an example price.', 'These notes are not a certificate.', '',
    ...s.levels.flatMap((l) => [`LEVEL ${l.n}  ${l.name}${l.done ? '  (finished in the demo)' : ''}`, ...l.lines.map((x) => '  ' + x), '']),
    'STILL TO DO', ...(s.todo.length ? s.todo.map((t) => '[ ] ' + t) : ['Nothing. You finished all seven levels of the demo.']), '',
    'YOUR OWN PROJECT', '[ ] Which job happens every day in a business you know?', '[ ] What goes in, and what should come out?', '[ ] Which three messages will you test it with?', '',
    'https://www.digitalservicesprogram.com/mastery', '',
  ].join('\r\n').replaceAll('\u00a0', ' ')
}
