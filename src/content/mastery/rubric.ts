// src/content/mastery/rubric.ts — the DSP Graduation Challenge, as data.
//
// ONE source for the twelve deliverables, the eleven rubric criteria (100
// marks), the mandatory pass rules, the result bands and the review procedure.
// Rendered publicly at /mastery/graduation, summarised on /mastery, used by
// the admin marking screen (/app/admin/capstones) and mirrored in the student
// brief in the Module 16 vault (Graduation-Challenge-Brief-and-Rubric.md):
// change the vault file together with this one. docs/mastery-2027/J is the
// design note.
export type Deliverable = { n: number; name: string; accepted: string }

export const DELIVERABLES: readonly Deliverable[] = [
  { n: 1, name: 'Business requirements', accepted: 'One page: who, pain, how often, success metric, out of scope, constraints.' },
  { n: 2, name: 'Workflow diagram', accepted: 'Current and new process in swimlanes (human / AI Employee / tool); human decision points marked; data sources named.' },
  { n: 3, name: 'System architecture', accepted: 'One diagram and one page: model, knowledge, tools, permissions, where it runs.' },
  { n: 4, name: 'Working AI solution', accepted: 'Completes the core task end to end on an input the reviewer chooses.' },
  { n: 5, name: 'Business tool integration', accepted: 'At least one real tool read and written (email, sheet, calendar, CRM, WhatsApp, payment), with proof in that tool.' },
  { n: 6, name: 'Testing and evaluation report', accepted: '30 or more test cases (10 happy, 10 edge, 10 adversarial), results, pass rate, three fixes with before and after.' },
  { n: 7, name: 'Security and privacy checklist', accepted: 'The 15-item checklist signed by you and by one other person who tried to break it; 10 or more injection attempts logged.' },
  { n: 8, name: 'Live demonstration', accepted: 'A 3 to 5 minute recording (problem, solution on a reviewer-style input, one failure handled, the cost figure) and a 10-minute live Q&A at a weekend session.' },
  { n: 9, name: 'Source repository', accepted: 'Public or shared with the reviewer; a README a stranger can follow; 20 or more meaningful commits over 7 or more days; no secrets in history; a .env.example.' },
  { n: 10, name: 'Client proposal', accepted: 'Priced and scoped, with assumptions and exclusions (Proposal Template).' },
  { n: 11, name: 'Operating cost estimate', accepted: 'Measured tokens per interaction times expected volume, plus hosting and channel, as a monthly figure with the working shown.' },
  { n: 12, name: 'Documentation and handover guide', accepted: 'A runbook: run it, update the Job Description, read the logs, what to do when it fails, who to call.' },
]

export type Criterion = { n: number; name: string; max: number; pass: string; good: string; excellent: string }

/** Eleven criteria, 100 marks. Bands within a criterion: Fail 0–39% · Pass 40–59% · Good 60–79% · Excellent 80–100%. */
export const RUBRIC: readonly Criterion[] = [
  { n: 1, name: 'Problem and requirements', max: 8,
    pass: 'User and pain named; weak metric.', good: 'Clear metric and scope; constraints listed.', excellent: 'Metric measurable today; scope defensibly small; out-of-scope explicit.' },
  { n: 2, name: 'Workflow understanding', max: 7,
    pass: 'Current process mapped.', good: 'Current and new process; human decision points.', excellent: 'Data inventory; sensitive data flagged; human steps justified.' },
  { n: 3, name: 'Architecture and design', max: 10,
    pass: 'Components named.', good: 'Components, data flow, permissions and hosting correct.', excellent: 'Alternatives considered, with reasons and cost.' },
  { n: 4, name: 'Working solution', max: 15,
    pass: 'Completes the core task on the reviewer\u2019s input.', good: 'Handles two edge cases and one failure gracefully.', excellent: 'Recovers from a tool failure, asks for approval where required, refuses what it should.' },
  { n: 5, name: 'Integration', max: 8,
    pass: 'One tool read.', good: 'One tool read and written, with proof.', excellent: 'Two tools; safe repeated writes; errors shown honestly.' },
  { n: 6, name: 'Testing and evaluation', max: 12,
    pass: '30 or more cases run and recorded.', good: 'Pass rate; three fixes with before and after; adversarial cases.', excellent: 'Method explained (rules and judge); re-run after fixes; known failures listed.' },
  { n: 7, name: 'Security and privacy', max: 10,
    pass: 'Checklist self-signed; .env used.', good: 'Signed by a second person; 10 or more injection attempts.', excellent: 'Least-privilege scopes; spend cap with screenshot; data-retention statement.' },
  { n: 8, name: 'Deployment and reliability', max: 8,
    pass: 'Live HTTPS URL.', good: 'Env vars on the host; timeouts and retries; survives a cold start.', excellent: 'A week of logs; error count reported; rollback described.' },
  { n: 9, name: 'Cost and ROI', max: 6,
    pass: 'Monthly estimate with method.', good: 'Measured tokens; hosting and channel itemised.', excellent: 'Cost against value with the client\u2019s own numbers, stated conservatively.' },
  { n: 10, name: 'Proposal and communication', max: 8,
    pass: 'Proposal and demo exist.', good: 'Priced and scoped; demo shows a failure handled.', excellent: 'A client could sign it; decisions explained; Q&A answered plainly.' },
  { n: 11, name: 'Documentation and handover', max: 8,
    pass: 'README runs the project.', good: 'Runbook covers run, update, logs and failures.', excellent: 'A non-technical owner could run it for a month; tested by a classmate.' },
]

export const RUBRIC_TOTAL = RUBRIC.reduce((n, c) => n + c.max, 0)

/** Any one missing means resubmit, whatever the total. */
export const MANDATORY: readonly string[] = [
  'Total of 60 or more out of 100.',
  'Working solution (criterion 4) at least 9 of 15 on the reviewer\u2019s input.',
  'Security (criterion 7) at least 6 of 10, and no secret anywhere in the repository history.',
  'Repository with 20 or more meaningful commits over 7 or more days.',
  'Live Q&A attended; you can explain any part of your code or configuration when asked.',
  'Your own business problem or a real client\u2019s: not the course\u2019s worked example and not a renamed AI Employee.',
]

export const BANDS: readonly { name: 'Pass' | 'Merit' | 'Distinction'; range: string; note?: string }[] = [
  { name: 'Pass', range: '60 to 74' },
  { name: 'Merit', range: '75 to 89' },
  { name: 'Distinction', range: '90 to 100', note: 'also needs a real external user who confirms they used it' },
]

export const PROCEDURE: readonly string[] = [
  'Submit in the dashboard (Capstone) once every level gate is approved. An incomplete submission is returned without review.',
  'Review within 10 working days. The reviewer runs your live URL with their own input and marks every criterion with a one-to-three-line comment.',
  'Outcomes: approved (with a result band) · changes requested (resubmit any time, no limit, no fee) · declined only for work that is not your own.',
  'On approval your certificate is issued with a code and a public verification page that shows your result, your live project and your repository. If the project goes offline later, the certificate stays valid and the page says so.',
  'One re-review by a second reviewer on request, within 30 days.',
]

/** What the certificate is, in one paragraph; the same honesty as /mastery and /verify. */
export const CERTIFICATE_IS =
  'DSP\u2019s own certificate: proof that a stranger can open a link and see your project run, with the rubric it was marked against. It is not an accredited qualification, a degree or a licence, and DSP never describes it as one.'

/** Pass rules as code, for the admin marking screen. */
export function bandFor(marks: Record<string, number>): { total: number; band: 'Pass' | 'Merit' | 'Distinction' | null } {
  const total = RUBRIC.reduce((n, c) => n + Math.min(c.max, Math.max(0, marks[String(c.n)] ?? 0)), 0)
  if (total < 60 || (marks['4'] ?? 0) < 9 || (marks['7'] ?? 0) < 6) return { total, band: null }
  return { total, band: total >= 90 ? 'Distinction' : total >= 75 ? 'Merit' : 'Pass' }
}
