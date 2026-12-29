import brain from '@/content/mastery/ai-brain.json'
import { EMPLOYEE_DETAIL, cap } from '@/content/mastery/ai-employees'

/** V2 · the AI Employees as a card grid (owner copy, 19 Dec 2026). Names and
 *  teams come from the AI Brain pack (ai-brain.json); the one-line job is the
 *  same line /ai-employees shows. An employee with no job line stops the build
 *  rather than shipping an empty card.
 *  20 Dec 2026 (owner): the Software Engineer leads a "Software team" block on
 *  top, followed by the ten roles it runs (skill dev-team in the AI Brain), each
 *  explained like the marketing cards. It is left out of its pack team below,
 *  so the AI Employee total stays 18. */
const FEATURED = 'Software Engineer'
const DEV_TEAM: [string, string][] = [
  ['Requirements', 'Turns your idea into a clear plan you approve before any code.'],
  ['Architect', 'Picks the right tech and designs how every part fits together.'],
  ['Database', 'Builds where your data lives, safely, with backups first.'],
  ['Backend', 'Builds the logic, logins and links to WhatsApp, payments and AI.'],
  ['Frontend', 'Builds the screens your customers use, phone first.'],
  ['QA', 'Tests everything and sends bugs back before you see it.'],
  ['Code Review', 'Checks every change the way a senior engineer would.'],
  ['Security', 'Finds holes, leaked keys and risky packages before launch.'],
  ['Deploy', 'Puts it live step by step, only after your go, with a way back.'],
  ['Docs', 'Writes the guide so you or your client can run it.'],
]

function Card({ name, job, label = 'working', lead = false }: { name: string; job: string; label?: string; lead?: boolean }) {
  return (
    <li className={lead ? 'lead' : undefined}>
      <span className="emp-i" aria-hidden="true">{name.charAt(0)}</span>
      <b>{name}</b>
      <span className="emp-job">{job}</span>
      <span className="emp-live"><i aria-hidden="true" />{label}</span>
    </li>
  )
}

function jobOf(name: string) {
  const d = EMPLOYEE_DETAIL[name]
  if (!d) throw new Error(`/mastery: no EMPLOYEE_DETAIL entry for AI Employee "${name}"`)
  return cap(d.job)
}

/** `compact` (the 2027 /mastery page, owner 30 Dec 2026): the 18 names in
 *  their three teams, one job line each, no software-team block. The ten
 *  roles the Software Engineer runs are named in one line under its card. */
export default function EmployeeGrid({ compact = false }: { compact?: boolean } = {}) {
  if (!brain.teams.some((t) => t.employees.includes(FEATURED))) {
    throw new Error(`/mastery: featured AI Employee "${FEATURED}" is not in ai-brain.json`)
  }
  if (compact) {
    return (
      <div className="empgrid empgrid-compact" id="employees">
        {brain.teams.map((t) => (
          <div className="empteam" key={t.name}>
            <h3>{t.name} <span>({t.employees.length})</span></h3>
            <ul>
              {t.employees.map((name) => (
                <Card key={name} name={name} job={name === FEATURED ? `${jobOf(name)} Runs ${DEV_TEAM.length} roles: ${DEV_TEAM.map(([r]) => r).join(', ')}.` : jobOf(name)} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  }
  const teams = brain.teams.map((t) => ({ ...t, employees: t.employees.filter((n) => n !== FEATURED) }))
  return (
    <div className="empgrid" id="employees">
      <div className="empteam featured">
        <h3>Software team <span>(1 AI Employee + {DEV_TEAM.length} roles)</span></h3>
        <ul>
          <Card name={FEATURED} job={`${jobOf(FEATURED)} It leads the ${DEV_TEAM.length} roles beside it.`} label="team lead" lead />
          {DEV_TEAM.map(([role, job]) => <Card key={role} name={role} job={job} label="role" />)}
        </ul>
      </div>
      {teams.map((t) => (
        <div className="empteam" key={t.name}>
          <h3>{t.name} <span>({t.employees.length})</span></h3>
          <ul>
            {t.employees.map((name) => <Card key={name} name={name} job={jobOf(name)} />)}
          </ul>
        </div>
      ))}
    </div>
  )
}
