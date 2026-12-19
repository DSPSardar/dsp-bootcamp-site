import brain from '@/content/mastery/ai-brain.json'
import { EMPLOYEE_DETAIL, cap } from '@/content/mastery/ai-employees'

/** V2 · the AI Employees as a card grid in three teams (owner copy, 19 Dec
 *  2026). Names and teams come from the AI Brain pack (ai-brain.json); the
 *  one-line job is the same line /ai-employees shows. An employee with no job
 *  line stops the build rather than shipping an empty card. */
export default function EmployeeGrid() {
  return (
    <div className="empgrid" id="employees">
      {brain.teams.map((t) => (
        <div className="empteam" key={t.name}>
          <h3>{t.name} <span>({t.employees.length})</span></h3>
          <ul>
            {t.employees.map((name) => {
              const d = EMPLOYEE_DETAIL[name]
              if (!d) throw new Error(`/mastery: no EMPLOYEE_DETAIL entry for AI Employee "${name}"`)
              return (
                <li key={name}>
                  <span className="emp-i" aria-hidden="true">{name.charAt(0)}</span>
                  <b>{name}</b>
                  <span className="emp-job">{cap(d.job)}</span>
                  <span className="emp-live"><i aria-hidden="true" />working</span>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
