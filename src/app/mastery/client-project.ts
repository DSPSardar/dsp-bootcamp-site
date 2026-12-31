// src/app/mastery/client-project.ts: the copy for the international-clients
// sections of /mastery (owner, 1 Jan 2027), as data.
//
// Everything in the example project is an EXAMPLE and is labelled so on the
// page: there is no clinic client, and no output shown was delivered to
// anyone. The example is the one the video beside it shows (a clinic in
// Canada that wants a booking app), so the text and the video tell one story. Never put a DSP figure, a real client name or a real person here.
//
// The ten roles and what each hands over follow the dev-team skill in the AI
// Brain pack (Skills/dev-team/SKILL.md), in the pack's own order, which is
// also the order of the Software Engineer's card on this page. Change the
// three together.

/** The six kinds of solution named under the hero. */
export const SOLUTIONS: readonly string[] = [
  'WhatsApp AI agent that books and sells',
  'Voice agent that answers the phone and takes orders',
  'Website with admin dashboard and CRM',
  'AI customer support',
  'Lead generation and follow-up system',
  'Presence in AI, so ChatGPT and Google recommend the client',
]

export type Role = { name: string; does: string; hands: string }

/** The Software Engineer leads; these are the ten roles it plays, in order. */
export const LEAD = 'Software Engineer'
export const ROLES: readonly Role[] = [
  { name: 'Requirements', does: 'Turns the request into a written spec: who books, what the app asks, what counts as done.', hands: 'The spec, to the Architect, after your approval.' },
  { name: 'Architect', does: 'Decides how the booking app fits together and splits the work into tasks.', hands: 'The plan and task list, to Database.' },
  { name: 'Database', does: 'Sets up where bookings and patients are stored, with sample data.', hands: 'The tables, to Backend.' },
  { name: 'Backend', does: 'Builds and tests the booking logic behind the app.', hands: 'A working, tested service, to Frontend.' },
  { name: 'Frontend', does: 'Builds the booking page for patients and the dashboard for the clinic’s staff.', hands: 'Working screens with screenshots, to QA.' },
  { name: 'QA', does: 'Tests the whole booking flow and sends failures back until every test passes.', hands: 'The testing report, to Code Review.' },
  { name: 'Code Review', does: 'Reads the code and marks what must be fixed.', hands: 'Its review, to Security.' },
  { name: 'Security', does: 'Checks keys, permissions and patient data.', hands: 'The security checklist, to you, with the preview link.' },
  { name: 'Deploy', does: 'After your go, puts the app live.', hands: 'The live link, to Docs.' },
  { name: 'Docs', does: 'Writes the handover guide for the clinic.', hands: 'The guide and support notes, to Customer Support.' },
]

/** The Software Engineer building a booking app, on video (owner's own
 *  recording, "Clinic App Live Build", chosen 1 Jan 2027). It is a demo build
 *  of the same example as the text (a clinic in Canada), in Urdu, and the page
 *  says so.
 *  The copy on Bunny is cut at 48 seconds: the original's end card carries a
 *  private phone number and a retired tagline, and must never be uploaded
 *  whole. The GUID is also in PUBLIC_EMBED_GUIDS (src/lib/mastery/bunny.ts). */
export const BUILD_VIDEO = { guid: 'd21afe70-a96f-4e2e-9ef3-b7490a160997', poster: '/mastery/os/clinic-build-poster.jpg' } as const

/** What the example client ends up holding. */
export const RECEIVES: readonly string[] = ['Working solution', 'Testing report', 'Security checklist', 'Live demo', 'Handover guide']

/** "What clients buy every month": the three AI Employees, Video Editor first. */
export const MONTHLY: readonly { name: string; label?: string; line: string }[] = [
  { name: 'Video Editor', line: 'Turns the client’s raw recordings into clean videos and short clips, every month.' },
  { name: 'Content Creator', line: 'Posts, scripts, captions and emails in the client’s voice.' },
  { name: 'SEO & AI Search Specialist', label: 'Presence in AI', line: 'Helps the client get found on Google, Google Maps and in answers from ChatGPT, Gemini and Perplexity. No ranking or citation is promised.' },
]

/** A real sample made by the Video Editor, as a Bunny video GUID. null until
 *  the owner supplies one: the page then shows nothing in its place. Never
 *  point this at a generated or invented sample. */
export const SAMPLE_VIDEO_GUID: string | null = null

/** The 18 AI Employees under the four client-work headings. Names only: the
 *  job lines stay in ai-employees.ts, and the page stops the build if these
 *  eighteen are not exactly the pack's eighteen. */
export const GROUPS: readonly { name: string; employees: readonly string[] }[] = [
  { name: 'Win the client', employees: ['Outreach Expert', 'Competitor Analyst', 'Proposal Writer', 'Follow-up Manager', 'Presentation Designer'] },
  { name: 'Build the solution', employees: ['Software Engineer', 'Brand Strategist', 'Brand Designer'] },
  { name: 'Grow the client', employees: ['Content Creator', 'Social Growth Strategist', 'YouTube Growth Strategist', 'Ads Reviewer', 'SEO & AI Search Specialist', 'PR & Reputation Manager', 'Poster Designer', 'Video Editor'] },
  { name: 'Run and retain', employees: ['Personal Assistant', 'Customer Support'] },
]
