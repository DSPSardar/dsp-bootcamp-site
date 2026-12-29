import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'
import { modules, unlockState, hasFullAccess, moduleNo } from '@/lib/mastery/course'
import { LEVELS } from '@/content/mastery/levels'
import { enrolledLongEnough, aiBrainModuleDone } from '@/lib/mastery/access'
import brain from '@/content/mastery/ai-brain.json'
import '../mastery/mastery.css'
import './app.css'

// Fonts cascade from the root layout's next/font trio — no local loads.
export const metadata = { title: 'DSP AI Agent Mastery — Dashboard', robots: { index: false, follow: false } }

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  const fonts = "page-mastery app"

  if (!user) return <div className={fonts}>{children}</div>  // /app/login renders here

  const { data: profile } = await sb.from('mastery_profiles').select('status, full_name, enrolled_at, created_at').eq('id', user.id).single()
  const { data: adminRow } = await sb.from('mastery_admins').select('email').eq('email', (user.email ?? '').toLowerCase()).maybeSingle()
  const isAdmin = Boolean(adminRow)
  if (profile?.status !== 'active') redirect('/app/login?pending=1')

  const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
  const done = new Set((rows ?? []).map((r) => r.lesson_file))
  const state = unlockState(done, isAdmin || hasFullAccess(user.email) || enrolledLongEnough(profile?.enrolled_at, profile?.created_at))
  const totalCore = modules.reduce((n, m) => n + state[m.id].total, 0)
  const doneCore = modules.reduce((n, m) => n + state[m.id].doneCount, 0)
  // AI Brain card: greyed with a lock until every Module 1 lesson is done (admins always open).
  // The download route enforces the same rule on the server.
  const brainOpen = isAdmin || aiBrainModuleDone(done)

  return (
    <div className={fonts}>
      <header className="topbar"><div className="wrap">
        <a className="logo" href="/app">DSP <span>·</span> AI Agent Mastery</a>
        <span className="who">{profile?.full_name ?? user.email} · {doneCore}/{totalCore} lessons · <a href="/app/logout">sign out</a></span>
      </div></header>
      <main><div className="wrap grid">
        <nav className="side">
          <div className="ph">New</div>
          {brainOpen
            ? <a href="/app/ai-brain" className="mod"><span className="id">NEW</span><span className="t">AI Brain + {brain.pack.employees} AI Employees</span><span className="c">→</span></a>
            : <a href="/app/ai-brain" className="mod locked" aria-disabled="true"><span className="id">🔒</span><span className="t">AI Brain + {brain.pack.employees} AI Employees<br /><small>Unlocks after Module 1</small></span><span className="c" /></a>}
          {LEVELS.map((l) => (
            <div key={l.n}>
              <div className="ph">Level {l.n} · {l.name}</div>
              {modules.filter((m) => l.modules.includes(m.id)).map((m) => {
                const s = state[m.id]
                return (
                  <a key={m.id} href={`/app/m/${m.id}`} className={`mod ${s.unlocked ? '' : 'locked'} ${s.complete ? 'done' : ''}`}>
                    <span className="id">{'M' + String(modules.indexOf(m) + 1).padStart(2, '0')}</span><span className="t">{m.title}</span>
                    <span className="c">{s.complete ? '✓' : `${s.doneCount}/${s.total}`}</span>
                  </a>
                )
              })}
            </div>
          ))}
          <div className="ph">Finish</div>
          <a href="/app/levels" className="mod"><span className="id">LVL</span><span className="t">Levels and badges</span><span className="c">→</span></a>
          <a href="/app/capstone" className={`mod ${modules.every((m) => state[m.id].complete) ? '' : 'locked'}`}><span className="id">CAP</span><span className="t">Capstone</span><span className="c">→</span></a>
          <a href="/app/certificate" className="mod"><span className="id">CERT</span><span className="t">Certificate</span><span className="c">→</span></a>
          <a href="/app/account" className="mod"><span className="id">ACC</span><span className="t">Password</span><span className="c">→</span></a>
          {isAdmin && <a href="/app/admin" className="mod"><span className="id">ADM</span><span className="t">Enrolments</span><span className="c">→</span></a>}
          {isAdmin && <a href="/app/admin/students" className="mod"><span className="id">STU</span><span className="t">Students</span><span className="c">→</span></a>}
          {isAdmin && <a href="/app/admin/gates" className="mod"><span className="id">GTE</span><span className="t">Level gate reviews</span><span className="c">→</span></a>}
          {isAdmin && <a href="/app/admin/capstones" className="mod"><span className="id">GRD</span><span className="t">Graduation reviews</span><span className="c">→</span></a>}
          {isAdmin && <a href="/app/admin/tutor" className="mod"><span className="id">TUT</span><span className="t">Tutor activity</span><span className="c">→</span></a>}
        </nav>
        <section>{children}</section>
      </div></main>
    </div>
  )
}
