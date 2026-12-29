import { notFound, redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { supabaseServer } from '@/lib/supabase/server'
import { requireStudent } from '@/lib/mastery/auth'
import { moduleFor, modules, unlockState, titleOf, lessonSlug, lessonLabel, isDone, moduleNo } from '@/lib/mastery/course'
import { unlockAllFor } from '@/lib/mastery/access'
import BunnyPlayer from '@/components/mastery/BunnyPlayer'
import WatchTracker from '@/components/mastery/WatchTracker'
import { postAsosEvent } from '@/lib/mastery/asos'
import { badges } from '@/lib/mastery/course'
import { autoCompleteWatched, lessonLength } from '@/lib/mastery/progress'

export default async function LessonPage({ params }: { params: Promise<{ moduleId: string; lesson: string }> }) {
  const { moduleId, lesson } = await params
  const foundModule = moduleFor(moduleId); if (!foundModule) notFound()
  const m = foundModule
  const moduleId_ = m.id
  const found = m.lessons.find((x) => lessonSlug(x.file) === lesson)
  // An archived or renamed lesson (old bookmark, "continue" link, WhatsApp link) must never 404:
  // send the student to the lesson cut from it if one exists, otherwise to the module page.
  if (!found) {
    const successor = m.lessons.find((x) => (x as { cut_from?: string | null }).cut_from?.slice(0, 7) === lesson)
    redirect(successor ? `/app/m/${m.id}/${lessonSlug(successor.file)}` : `/app/m/${m.id}`)
  }
  const l = found
  const lessonFile = l.file
  const { sb, user } = await requireStudent()
  await autoCompleteWatched(user.id, user.email)
  const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
  const done = new Set((rows ?? []).map((r) => r.lesson_file))
  const st = unlockState(done, await unlockAllFor(sb, user))
  if (!st[m.id].unlocked) redirect('/app')
  const lessonDone = isDone(done, l.file)

  // A lesson only counts once the player says they watched most of it. Stops
  // click-through completion and makes the progress record defensible.
  const WATCH_THRESHOLD = 0.8
  const { data: view } = await sb.from('mastery_views').select('seconds, duration')
    .eq('user_id', user.id).eq('lesson_file', l.file).maybeSingle()
  const lessonSecs = lessonLength(l.file, view?.duration)
  const watchedSecs = view?.seconds ?? 0
  const watchedFrac = lessonSecs > 0 ? watchedSecs / lessonSecs : 0
  const hasVideo = l.bunny?.status === 'ready'
  const canComplete = lessonDone || !hasVideo || watchedFrac >= WATCH_THRESHOLD
  const idx = m.lessons.findIndex((x) => x.file === l.file)
  const nextL = m.lessons.slice(idx + 1).find((x) => x.bunny?.status === 'ready')
  // Last lesson of a module: offer the next module (only once it is open to this student).
  const nextM = nextL ? undefined : modules[modules.findIndex((x) => x.id === m.id) + 1]
  const nextMOpen = Boolean(nextM && st[nextM.id]?.unlocked)

  async function toggle() {
    'use server'
    const sb = await supabaseServer()
    const { data: { user } } = await sb.auth.getUser(); if (!user) return
    const { data: ex } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id).eq('lesson_file', lessonFile).maybeSingle()
    if (ex) await sb.from('mastery_progress').delete().eq('user_id', user.id).eq('lesson_file', lessonFile)
    else {
      // Re-check server-side: never trust the button being visible.
      const { data: v } = await sb.from('mastery_views').select('seconds, duration').eq('user_id', user.id).eq('lesson_file', lessonFile).maybeSingle()
      const secs = lessonLength(lessonFile, v?.duration)
      if (l.bunny?.status === 'ready' && secs > 0 && (v?.seconds ?? 0) / secs < 0.8) return
      await sb.from('mastery_progress').insert({ user_id: user.id, lesson_file: lessonFile })
      // Did this complete the module / a phase? Tell ASOS so the WhatsApp nudge can fire.
      const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
      const st = unlockState(new Set((rows ?? []).map((r) => r.lesson_file)))
      if (st[moduleId_]?.complete && user.email) {
        void postAsosEvent('module_complete', user.email, { module: moduleId_ })
        const badge = badges.find((b) => b.after === moduleId_)
        if (badge && !badge.gated) void postAsosEvent('badge_earned', user.email, { badge: badge.name, module: moduleId_ })
        if (badge?.gated) void postAsosEvent('module_complete', user.email, { module: moduleId_, gate_open: badge.level })
      }
    }
    revalidatePath('/app', 'layout')
  }

  return (
    <>
      <div className="panel">
        <a className="muted" href={`/app/m/${m.id}`}>← {moduleNo(m)} · {m.title}</a>
        <h1 style={{ marginTop: 8 }}>{titleOf(l)}</h1>
        <p className="muted">{lessonLabel(m, l)} · {l.kind} · {l.minutes} min{(l as { instructor?: string }).instructor ? ` · with ${(l as { instructor?: string }).instructor}` : ''}</p>
        <div style={{ marginTop: 18 }}>
          {l.bunny?.status === 'ready' ? <><WatchTracker lesson={l.file} unlockAt={WATCH_THRESHOLD} initialFrac={lessonDone ? 1 : watchedFrac} /><BunnyPlayer videoId={l.bunny.guid} title={titleOf(l)} aspect={(l.bunny as { aspect?: number }).aspect} eager /></> : <p className="note">This lesson is being prepared and will appear here soon.</p>}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
          <form action={toggle} className="inline">
            <button className={`btn ${lessonDone ? 'btn-ghost' : 'btn-gold'}`} type="submit" disabled={!canComplete}
              title={canComplete ? undefined : 'Watch the lesson through to mark it complete — this button unlocks by itself at 80%'}>
              {lessonDone ? '✓ Complete — undo' : canComplete ? 'Mark lesson complete' : `Watched ${Math.round(watchedFrac * 100)}% — completes itself at 80%`}
            </button>
          </form>
          {!canComplete && <a className="btn btn-ghost" href={`/app/m/${m.id}/${lessonSlug(l.file)}`}>Already watched it? Refresh ↻</a>}
          {nextL && <a className="btn btn-ghost" href={`/app/m/${m.id}/${lessonSlug(nextL.file)}`}>Next: {titleOf(nextL)} →</a>}
          {nextM && nextMOpen && <a className="btn btn-ghost" href={`/app/m/${nextM.id}`}>Next: {moduleNo(nextM)} · {nextM.title} →</a>}
          {nextM && !nextMOpen && <a className="btn btn-ghost" href={`/app/m/${m.id}`}>Back to {moduleNo(m)} — finish it to open {moduleNo(nextM)} →</a>}
        </div>
      </div>
      {/* Stuck at 1am with nobody to ask — this is the answer to that. */}
    </>
  )
}
