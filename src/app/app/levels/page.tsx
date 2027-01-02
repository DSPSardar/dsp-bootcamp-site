import Link from 'next/link'
import { revalidatePath } from 'next/cache'
import { supabaseServer } from '@/lib/supabase/server'
import { requireStudent } from '@/lib/mastery/auth'
import { modules, unlockState, moduleNo } from '@/lib/mastery/course'
import { unlockAllFor } from '@/lib/mastery/access'
import { postAsosEvent } from '@/lib/mastery/asos'
import { LEVELS } from '@/content/mastery/levels'
import { roadmapVideoId } from '@/lib/mastery/course'
import { signedEmbedUrl } from '@/lib/mastery/bunny'
import { gateFor, PASS_MARK } from '@/content/mastery/gates'
import { loadGates, gateOpen, checkPassed, markCheck, levelModulesDone, type GateRow } from '@/lib/mastery/gates'

export const metadata = { title: 'Levels — DSP AI Agent Mastery', robots: { index: false } }

const isHttps = (s: string) => /^https:\/\/\S+$/i.test(s)

/** The 10-question check: marked here, score saved, unlimited attempts. The answer key never
 *  leaves the server; the student sees the score and which question numbers to look at again. */
async function takeCheck(fd: FormData) {
  'use server'
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return
  const level = Number(fd.get('level'))
  const gate = gateFor(level)
  if (!gate) return
  const answers = gate.check.map((_, i) => Number(fd.get(`q${i}`)))
  if (answers.some((a) => !Number.isInteger(a) || a < 0 || a > 2)) return
  const result = markCheck(level, answers)
  if (!result) return
  const { data: existing } = await sb.from('mastery_gates').select('id, status, check_attempts').eq('user_id', user.id).eq('level', level).maybeSingle()
  if (existing?.status === 'approved') return
  const patch = { check_score: result.score, check_answers: answers, check_attempts: (existing?.check_attempts ?? 0) + 1, updated_at: new Date().toISOString() }
  if (existing) await sb.from('mastery_gates').update(patch).eq('id', existing.id)
  else await sb.from('mastery_gates').insert({ user_id: user.id, level, ...patch })
  revalidatePath('/app/levels')
}

async function submitGate(fd: FormData) {
  'use server'
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return
  const level = Number(fd.get('level'))
  const gate = gateFor(level)
  if (!gate) return
  const { data: existing } = await sb.from('mastery_gates').select('*').eq('user_id', user.id).eq('level', level).maybeSingle()
  const row = existing as GateRow | null
  // Server-side rules: the check is passed, every required link is https, every box is ticked.
  if (!checkPassed(row) || row?.status === 'approved' || row?.status === 'submitted') return
  const artefacts: Record<string, string> = {}
  for (const a of gate.artefacts) {
    const v = String(fd.get(a.key) || '').trim()
    if (a.required && !isHttps(v)) return
    if (v) { if (!isHttps(v)) return; artefacts[a.key] = v }
  }
  const checklist = gate.checklist.map((_, i) => fd.get(`c${i}`) === 'on')
  if (!checklist.every(Boolean)) return
  await sb.from('mastery_gates').update({
    artefacts, checklist, notes: String(fd.get('notes') || '').slice(0, 2000) || null,
    status: 'submitted', submitted_at: new Date().toISOString(), updated_at: new Date().toISOString(), feedback: null,
  }).eq('id', row!.id)
  if (user.email) void postAsosEvent('badge_earned', user.email, { stage: 'gate_submitted', level })
  revalidatePath('/app/levels')
}

const STATUS_TEXT: Record<GateRow['status'], string> = {
  draft: 'In progress', submitted: 'Submitted, under review', changes_requested: 'Changes requested', approved: 'Approved, badge earned', declined: 'Declined',
}

export default async function LevelsPage() {
  const { sb, user } = await requireStudent()
  const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
  const unlockAll = await unlockAllFor(sb, user)
  const state = unlockState(new Set((rows ?? []).map((r) => r.lesson_file)), unlockAll)
  const gates = await loadGates(sb, user.id)
  const roadmapSrc = roadmapVideoId?.status === 'ready' ? signedEmbedUrl(roadmapVideoId.guid) : null

  return (
    <>
      <div className="panel">
        <div className="eyebrow">Seven levels</div>
        <h1>Your levels and badges</h1>
        <p className="md">Watching a lesson unlocks the next one. A level badge is earned at its <b>gate</b>: a ten-question check (pass {PASS_MARK}/10, retake any time), your level artefacts as links, and a short checklist. The DSP team reviews the artefacts and approves. Levels are learning milestones, not formal qualifications; the certificate comes at the end, from the <Link href="/app/capstone">Graduation Challenge</Link>.</p>
        <p className="muted">All seven gates are open, in order: finish a level’s modules and submit the previous gate, and its gate opens. Every check answer is in the module’s downloads.</p>
      </div>

      {roadmapSrc && (
        <div className="panel" id="roadmap">
          <div className="eyebrow">The complete roadmap</div>
          <h2 style={{ margin: '6px 0 0' }}>AI Explorer to AI Entrepreneur in seven levels <span className="muted">· 15 min</span></h2>
          <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 12, overflow: 'hidden', marginTop: 12 }}>
            <iframe
              src={roadmapSrc}
              title="Your roadmap: AI Explorer to AI Entrepreneur"
              loading="lazy"
              allow="accelerometer; gyroscope; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        </div>
      )}

      {LEVELS.map((l) => {
        const gate = gateFor(l.n)
        const g = gates.get(l.n) ?? null
        const done = levelModulesDone(l.n, state)
        const open = gateOpen(l.n, state, gates, unlockAll)
        const doneCount = l.modules.filter((m) => state[m]?.complete).length
        const passed = checkPassed(g)
        const editable = !g || g.status === 'draft' || g.status === 'changes_requested' || g.status === 'declined'
        return (
          <div className="panel" key={l.n} id={`level-${l.n}`}>
            <div className="eyebrow">Level {l.n} · {l.modules.map((m) => moduleNo(modules.find((x) => x.id === m)!)).join(' + ')}</div>
            <h2 style={{ marginBottom: 6 }}>{l.name} {g?.status === 'approved' && <span className="badge">{l.badge}</span>}</h2>
            <p className="md">After this level you can {l.promise}</p>
            <p className="muted">You have made: {l.artefact} · Modules complete: {doneCount}/{l.modules.length}{g ? ` · Gate: ${STATUS_TEXT[g.status]}` : ''}</p>

            {!gate && done && <p className="note">Badge earned on completion: <b>{l.badge}</b>. This level&apos;s gate opens later; your badge stays.</p>}
            {!gate && !done && <p className="muted" style={{ marginTop: 8 }}>Finish the modules of this level to earn <b>{l.badge}</b>. Its gate opens later.</p>}

            {gate && !open && (
              <p className="muted" style={{ marginTop: 8 }}>
                {done ? `Submit Level ${l.n - 1}\u2019s gate first.` : `Finish ${l.modules.map((m) => moduleNo(modules.find((x) => x.id === m)!)).join(' and ')} to open this gate.`}
              </p>
            )}

            {gate && open && g?.status === 'approved' && (
              <p className="note">Approved{g.reviewed_at ? ` on ${new Date(g.reviewed_at).toLocaleDateString('en-GB')}` : ''}. {g.feedback ? `Reviewer: ${g.feedback}` : ''}</p>
            )}

            {gate && open && g?.status === 'submitted' && (
              <p className="note">Submitted{g.submitted_at ? ` on ${new Date(g.submitted_at).toLocaleDateString('en-GB')}` : ''}. The DSP team reviews gates within a few days and you will see the result here.</p>
            )}

            {gate && open && (g?.status === 'changes_requested' || g?.status === 'declined') && g.feedback && (
              <p className="note"><b>{STATUS_TEXT[g.status]}.</b> {g.feedback}</p>
            )}

            {gate && open && editable && (
              <>
                {/* Step 1: the check */}
                <h3 style={{ marginTop: 22 }}>Step 1 · The ten-question check {passed && <span className="tick">PASSED {g!.check_score}/10</span>}</h3>
                {g?.check_score != null && !passed && (
                  <p className="note">Score {g.check_score}/10. You need {PASS_MARK}. Look again at {(markCheck(l.n, g.check_answers ?? [])?.wrong ?? []).map((i) => `Q${i + 1}`).join(', ')} and retake; every answer is in the module&apos;s downloads.</p>
                )}
                {!passed && (
                  <form action={takeCheck}>
                    <input type="hidden" name="level" value={l.n} />
                    <ol style={{ paddingLeft: 20 }}>
                      {gate.check.map((q, i) => (
                        <li key={i} style={{ margin: '14px 0' }}>
                          <div style={{ marginBottom: 6 }}>{q.q} <span className="muted" style={{ fontSize: 12 }}>· {q.src}</span></div>
                          {q.options.map((o, j) => (
                            <label key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontWeight: 400, margin: '4px 0' }}>
                              <input type="radio" name={`q${i}`} value={j} required style={{ width: 'auto', margin: '4px 0 0' }} defaultChecked={g?.check_answers?.[i] === j} />
                              <span>{o}</span>
                            </label>
                          ))}
                        </li>
                      ))}
                    </ol>
                    <button className="btn btn-gold" type="submit">Mark my answers</button>
                    {g?.check_attempts ? <span className="muted" style={{ marginLeft: 12, fontSize: 13 }}>Attempts: {g.check_attempts}</span> : null}
                  </form>
                )}

                {/* Step 2: artefacts + checklist */}
                <h3 style={{ marginTop: 26 }}>Step 2 · Your artefacts</h3>
                {!passed && <p className="muted">Pass the check to submit your artefacts.</p>}
                {passed && (
                  <form action={submitGate}>
                    <input type="hidden" name="level" value={l.n} />
                    {gate.artefacts.map((a) => (
                      <div key={a.key}>
                        <label>{a.label}{a.required ? '' : ' (optional)'}</label>
                        <p className="muted" style={{ fontSize: 13, margin: '0 0 6px' }}>{a.hint}</p>
                        <input name={a.key} type="url" required={a.required} placeholder="https://…" defaultValue={g?.artefacts?.[a.key] ?? ''} pattern="https://.*" />
                      </div>
                    ))}
                    <label style={{ marginTop: 14 }}>Before you submit, tick each line that is true</label>
                    {gate.checklist.map((c, i) => (
                      <label key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontWeight: 400, margin: '6px 0' }}>
                        <input type="checkbox" name={`c${i}`} required style={{ width: 'auto', margin: '4px 0 0' }} defaultChecked={g?.checklist?.[i] ?? false} />
                        <span>{c}</span>
                      </label>
                    ))}
                    <label>Anything the reviewer should know (optional)</label>
                    <textarea name="notes" rows={3} defaultValue={g?.notes ?? ''} />
                    <button className="btn btn-gold" style={{ marginTop: 14 }} type="submit">{g?.status === 'changes_requested' ? 'Resubmit gate' : 'Submit gate'}</button>
                  </form>
                )}
              </>
            )}
          </div>
        )
      })}
    </>
  )
}
