# The DSP Graduation Challenge — brief and rubric
The final project. Independently build, test, secure, deploy, document and propose an AI solution for a real business problem you chose, using the DSP BUILD Method. It is not the course's worked example (the café agent) and it is not one of the 18 AI Employees with the name changed. This is what earns the DSP AI Agent Mastery certificate.

## Who can submit
Every level gate passed (Levels 1–7). Until level gates exist in the dashboard: every core lesson complete and the artefacts of Levels 3, 5 and 6 (demo video, repository, live URL) ready.

## The twelve deliverables
| # | Deliverable | Accepted when |
|---|---|---|
| 1 | Business requirements | One page: who, pain, how often, success metric, out of scope, constraints |
| 2 | Workflow diagram | Current and new process in swimlanes (human / AI Employee / tool); human decision points marked; data sources named |
| 3 | System architecture | One diagram and one page: model, knowledge, tools, permissions, where it runs |
| 4 | Working AI solution | Completes the core task end to end on an input the reviewer chooses |
| 5 | Business tool integration | At least one real tool read and written (email, sheet, calendar, CRM, WhatsApp, payment), with proof in that tool |
| 6 | Testing and evaluation report | 30+ test cases (10 happy, 10 edge, 10 adversarial), results, pass rate, three fixes with before/after |
| 7 | Security and privacy checklist | The 15-item checklist signed by you and by one other person who tried to break it; 10+ injection attempts logged |
| 8 | Live demonstration | 3–5-minute recording (problem, solution on a reviewer-style input, one failure handled, the cost figure) and a 10-minute live Q&A at a weekend session |
| 9 | Source repository | Public or shared with the reviewer; README a stranger can follow; 20+ meaningful commits over 7+ days; no secrets in history; `.env.example` |
| 10 | Client proposal | Priced, scoped, with assumptions and exclusions (Proposal Template) |
| 11 | Operating cost estimate | Measured tokens per interaction × expected volume, plus hosting and channel, as a monthly figure with the working shown |
| 12 | Documentation and handover guide | A runbook: run it, update the Job Description, read the logs, what to do when it fails, who to call |

## The 100-mark rubric
| # | Criterion | Marks | Pass (40–59%) | Good (60–79%) | Excellent (80–100%) |
|---|---|---|---|---|---|
| 1 | Problem and requirements | 8 | User and pain named; weak metric | Clear metric and scope; constraints listed | Metric measurable today; scope defensibly small; out-of-scope explicit |
| 2 | Workflow understanding | 7 | Current process mapped | Current and new process; human decision points | Data inventory; sensitive data flagged; human steps justified |
| 3 | Architecture and design | 10 | Components named | Components, data flow, permissions, hosting correct | Alternatives considered with reasons and cost |
| 4 | Working solution | 15 | Completes the core task on the reviewer's input | Handles two edge cases and one failure gracefully | Recovers from a tool failure, asks for approval where required, refuses what it must |
| 5 | Integration | 8 | One tool read | One tool read and written with proof | Two tools, safe repeated writes, errors shown honestly |
| 6 | Testing and evaluation | 12 | 30+ cases run and recorded | Pass rate; three fixes with before/after; adversarial cases | Method explained (rules and judge); re-run after fixes; known failures listed |
| 7 | Security and privacy | 10 | Checklist self-signed; `.env` used | Signed by a second person; 10+ injection attempts | Least-privilege scopes; spend cap with screenshot; data-retention statement |
| 8 | Deployment and reliability | 8 | Live HTTPS URL | Env vars on the host; timeouts and retries; survives a cold start | A week of logs; error count reported; rollback described |
| 9 | Cost and ROI | 6 | Monthly estimate with method | Measured tokens; hosting and channel itemised | Cost against value with the client's own numbers, stated conservatively |
| 10 | Proposal and communication | 8 | Proposal and demo exist | Priced and scoped; demo shows a failure handled | A client could sign it; decisions explained; Q&A answered plainly |
| 11 | Documentation and handover | 8 | README runs the project | Runbook covers run, update, logs, failures | A non-technical owner could run it for a month; tested by a classmate |

Fail band (0–39%) for any criterion: the deliverable is missing or does not do what it claims.

## Mandatory to pass (any one missing = resubmit, whatever the total)
1. Total 60 or more out of 100.
2. Working solution (criterion 4) at least 9 of 15 on the reviewer's input.
3. Security (criterion 7) at least 6 of 10, and no secret anywhere in the repository history.
4. Repository with 20+ meaningful commits over 7+ days.
5. Live Q&A attended; you can explain any part of your code or configuration when asked.
6. Your own business problem or a real client's — not the café example, not a renamed AI Employee.

Results: **Pass** 60–74 · **Merit** 75–89 · **Distinction** 90–100 (Distinction also needs a real external user who confirms they used it).

## Procedure
- Submit in the dashboard (Capstone). An incomplete submission is returned without review.
- Review within 10 working days. The reviewer runs your live URL with their own input and marks every criterion with a one-to-three-line comment.
- Outcomes: approved (with result band) · changes requested (resubmit any time, no limit, no fee) · declined only for work that is not your own.
- On approval your certificate is issued with a code and a public verification page that shows your result, your live project and your repository. If the project goes offline later the certificate stays valid and the page says so.
- One re-review by a second reviewer on request, within 30 days.

## What the certificate is
DSP's own certificate: proof that a stranger can open a link and see your project run, with the rubric it was marked against. It is not an accredited qualification, a degree or a licence, and we never describe it as one.
