import { levelOf } from '@/content/mastery/levels'
import { notFound, redirect } from 'next/navigation'
import { requireStudent } from '@/lib/mastery/auth'
import { moduleFor, unlockState, titleOf, lessonSlug, lessonLabel, isDone, moduleNo } from '@/lib/mastery/course'
import { unlockAllFor } from '@/lib/mastery/access'
import { autoCompleteWatched } from '@/lib/mastery/progress'

export default async function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params
  const m = moduleFor(moduleId); if (!m) notFound()
  const { sb, user } = await requireStudent()
  await autoCompleteWatched(user.id, user.email)
  const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
  const done = new Set((rows ?? []).map((r) => r.lesson_file))
  const s = unlockState(done, await unlockAllFor(sb, user))[m.id]
  if (!s.unlocked) redirect('/app')

  return (
    <>
      <div className="panel">
        <div className="eyebrow">{(() => { const l = levelOf(m.id); return l ? `Level ${l.n} · ${l.name}` : m.phase_name })()}</div>
        <h1>{moduleNo(m)} · {m.title}</h1>
        <p className="md" style={{ marginTop: 8 }}><b>Outcome:</b> {m.outcome}</p>
        <div className="progress"><i style={{ width: `${s.total ? Math.round((s.doneCount / s.total) * 100) : 0}%` }} /></div>
        <p className="muted">{s.doneCount}/{s.total} core lessons complete</p>
      </div>
      <div className="panel">
        <h2>Lessons</h2>
        {m.lessons.map((l) => {
          const ready = l.bunny?.status === 'ready'
          return (
            <div className="lesson" key={l.file}>
              <div><div className="k">{lessonLabel(m, l)} · {l.kind}</div><div className="n"><a href={`/app/m/${m.id}/${lessonSlug(l.file)}`}>{titleOf(l)}</a>{!ready && <span className="muted"> — video coming soon</span>}</div></div>
              <span className="m">{l.minutes} min</span>
              <span className="tick">{isDone(done, l.file) ? '✓ done' : ''}</span>
            </div>
          )
        })}
      </div>
      <div className="panel">
        <h2>Build project</h2>
        <p className="md">{m.build_project}</p>
        <p className="note">Share a screenshot or link in the DSP group when it works. Lessons tick themselves off once watched — the next module opens automatically.</p>
      </div>
      <div className="panel">
        <h2>Downloads</h2>
        <div className="dl">
          {(m.slides ?? []).length > 0 && (
            <a href={`/api/mastery/slides?m=${m.id}`} className="dl-slides" style={{ display: 'block', fontWeight: 600, border: '1px solid rgba(255,255,255,.18)', borderRadius: 10, padding: '12px 14px', marginBottom: 10, textDecoration: 'none' }}>
              ⬇ Download all slides for this module ({(m.slides ?? []).length} {(m.slides ?? []).length === 1 ? 'deck' : 'decks'} · ZIP)
            </a>
          )}
          {(m.vault_files ?? []).map((f) => <a key={f} href={`/app/m/${m.id}/doc?f=${encodeURIComponent(f)}`}>{f.replace(/\.md$/, '').replace(/-/g, ' ')}</a>)}
        </div>
      </div>
    </>
  )
}
