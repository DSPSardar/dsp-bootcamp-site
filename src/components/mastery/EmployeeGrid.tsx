import brain from '@/content/mastery/ai-brain.json'
import { EMPLOYEE_DETAIL, cap } from '@/content/mastery/ai-employees'

/** V2 · the AI Employees as a card grid (owner copy, 19 Dec 2026). Names and
 *  teams come from the AI Brain pack (ai-brain.json); the one-line job is the
 *  same line /ai-employees shows. An employee with no job line stops the build
 *  rather than shipping an empty card.
 *  20 Dec 2026 (owner): the Software Engineer and its dev team sit on top, in
 *  their own block; it is left out of its pack team below, so the total stays 18. */
const FEATURED = 'Software Engineer'
const DEV_TEAM = ['Requirements', 'Architect', 'Database', 'Backend', 'Frontend', 'QA', 'Code Review', 'Security', 'Deploy', 'Docs']

function Card({ name, extra }: { name: string; extra?: string }) {
  const d = EMPLOYEE_DETAIL[name]
  if (!d) throw new Error(`/mastery: no EMPLOYEE_DETAIL entry for AI Employee "${name}"`)
  return (
    <li>
      <span className="emp-i" aria-hidden="true">{name.charAt(0)}</span>
      <b>{name}</b>
      <span className="emp-job">{cap(d.job)}{extra ? <> {extra}</> : null}</span>
      <span className="emp-live"><i aria-hidden="true" />working</span>
    </li>
  )
}

export default function EmployeeGrid() {
  if (!brain.teams.some((t) => t.employees.includes(FEATURED))) {
    throw new Error(`/mastery: featured AI Employee "${FEATURED}" is not in ai-brain.json`)
  }
  const teams = brain.teams.map((t) => ({ ...t, employees: t.employees.filter((n) => n !== FEATURED) }))
  return (
    <div className="empgrid" id="employees">
      <div className="empteam featured">
        <h3>Software team <span>(1 AI Employee, {DEV_TEAM.length} roles)</span></h3>
        <ul>
          <Card name={FEATURED} extra={`Its team: ${DEV_TEAM.join(', ')}.`} />
        </ul>
      </div>
      {teams.map((t) => (
        <div className="empteam" key={t.name}>
          <h3>{t.name} <span>({t.employees.length})</span></h3>
          <ul>
            {t.employees.map((name) => <Card key={name} name={name} />)}
          </ul>
        </div>
      ))}
    </div>
  )
}
