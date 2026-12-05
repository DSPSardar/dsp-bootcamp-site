import { requireStudent } from '@/lib/mastery/auth'
import { modules, unlockState, badges, courseMeta } from '@/lib/mastery/course'
import { unlockAllFor } from '@/lib/mastery/access'
import { autoCompleteWatched } from '@/lib/mastery/progress'
import StartHere from './StartHere'

export default async function Dashboard() {
  const { sb, user } = await requireStudent()
  await autoCompleteWatched(user.id, user.email)
  const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
  const done = new Set((rows ?? []).map((r) => r.lesson_file))
  const state = unlockState(done, await unlockAllFor(sb, user))
  const total = modules.reduce((n, m) => n + state[m.id].total, 0)
  const doneN = modules.reduce((n, m) => n + state[m.id].doneCount, 0)
  const next = modules.find((m) => state[m.id].unlocked && !state[m.id].complete) ?? null
  const earned = badges.filter((b) => state[b.after].complete)

  return (
    <>
      <StartHere started={doneN > 0} />
      <div className="panel">
        <div className="eyebrow">Your journey</div>
        <h1>{doneN === 0 ? 'Start with Module 1, Lesson 1.' : next ? `Next up: ${next.id} · ${next.title}` : 'All modules complete — go build your capstone.'}</h1>
        <div className="progress"><i style={{ width: `${total ? Math.round((doneN / total) * 100) : 0}%` }} /></div>
        <p className="muted">{doneN} of {total} core lessons complete. {courseMeta.formula}</p>
        {next && <a className="btn btn-gold" style={{ marginTop: 16 }} href={`/app/m/${next.id}`}>Open {next.id}</a>}
        {earned.length > 0 && <div style={{ marginTop: 18 }}>{earned.map((b) => <span className="badge" key={b.name}>{b.name}</span>)}</div>}
      </div>
      <div className="panel">
        <div className="eyebrow">New · included with your course</div>
        <h2 style={{ margin: '6px 0 8px' }}>Your AI Brain and 12 AI Employees</h2>
        <p className="md">One folder that makes Claude remember you and your business, with 12 ready AI employees inside. Download it, add it to Claude, and paste one prompt.</p>
        <a className="btn btn-ghost" style={{ marginTop: 14 }} href="/app/ai-brain">Open the AI Brain →</a>
      </div>
      <div className="panel">
        <h2>How this works</h2>
        <p className="md">Watch the lessons. Build the project — every module has a template and copy-paste prompts in its downloads. Share a screenshot in the DSP group. Lessons are marked complete automatically once you have watched them, and the next module opens — and after your first 10 days every module is open to you. No tests. No grades. One build at a time. New here? <a href="#start-here">Watch the 9-minute walkthrough ↑</a></p>
      </div>
    </>
  )
}
