import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { supabaseServer, supabaseAdmin } from '@/lib/supabase/server'
import { postAsosEvent } from '@/lib/mastery/asos'
import { LEVELS } from '@/content/mastery/levels'
import { gateFor } from '@/content/mastery/gates'
import type { GateRow } from '@/lib/mastery/gates'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Level gates — admin', robots: { index: false } }

type Row = GateRow & { mastery_profiles?: { email: string; full_name: string | null } | { email: string; full_name: string | null }[] | null }

async function requireAdmin() {
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user?.email) redirect('/app/login')
  const { data } = await supabaseAdmin().from('mastery_admins').select('email').eq('email', user.email.toLowerCase()).maybeSingle()
  if (!data) redirect('/app')
  return user.email
}

export default async function GatesAdminPage({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  await requireAdmin()
  const { all } = await searchParams
  const admin = supabaseAdmin()
  let q = admin.from('mastery_gates').select('*, mastery_profiles(email, full_name)').order('submitted_at', { ascending: false, nullsFirst: false }).limit(500)
  if (!all) q = q.in('status', ['submitted', 'changes_requested'])
  const { data } = await q
  const rows = (data ?? []) as Row[]
  const profileOf = (r: Row) => (Array.isArray(r.mastery_profiles) ? r.mastery_profiles[0] : r.mastery_profiles) ?? null
  const levelOf = (n: number) => LEVELS.find((l) => l.n === n)

  async function review(fd: FormData) {
    'use server'
    const reviewer = await requireAdmin()
    const admin = supabaseAdmin()
    const id = String(fd.get('id'))
    const action = String(fd.get('action'))
    const feedback = String(fd.get('feedback') || '').slice(0, 2000)
    const { data: g } = await admin.from('mastery_gates').select('id, user_id, level, status, check_score').eq('id', id).maybeSingle()
    if (!g || g.status === 'approved') return
    const status = action === 'approve' ? 'approved' : action === 'decline' ? 'declined' : 'changes_requested'
    // Server-side guard: a gate is approved only with a passed check, whatever button was pressed.
    if (status === 'approved' && (g.check_score ?? 0) < 7) return
    if (status !== 'approved' && !feedback) return
    await admin.from('mastery_gates').update({ status, feedback: feedback || null, reviewer_email: reviewer, reviewed_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('id', id)
    if (status === 'approved') {
      const { data: profile } = await admin.from('mastery_profiles').select('email').eq('id', g.user_id).maybeSingle()
      const badge = LEVELS.find((l) => l.n === g.level)?.badge
      if (profile?.email) void postAsosEvent('badge_earned', profile.email, { level: g.level, badge })
    }
    revalidatePath('/app/admin/gates')
  }

  return (
    <>
      <div className="panel">
        <div className="eyebrow">Admin</div>
        <h1>Level gate reviews</h1>
        <p className="muted">Open every link before deciding. The check is already marked (pass is 7/10); you review the artefacts against the level&apos;s checklist. Approve awards the level badge. Request changes or decline needs a line of feedback the student will read.</p>
        <p className="muted">{all ? <a href="/app/admin/gates">Show only open reviews</a> : <a href="/app/admin/gates?all=1">Show every gate, including approved</a>}</p>
      </div>
      {rows.length === 0 && <div className="panel"><p className="muted">Nothing waiting.</p></div>}
      {rows.map((r) => {
        const p = profileOf(r)
        const l = levelOf(r.level)
        const gate = gateFor(r.level)
        return (
          <div className="panel" key={r.id}>
            <h2 style={{ marginBottom: 4 }}>{p?.full_name ?? p?.email ?? r.user_id} <span className="muted" style={{ fontSize: 14 }}>· Level {r.level} {l?.name} · {r.status.replace('_', ' ')}</span></h2>
            <p className="muted">{p?.email}{r.submitted_at ? ` · submitted ${new Date(r.submitted_at).toLocaleString('en-GB')}` : ''} · check {r.check_score ?? '–'}/10 in {r.check_attempts} attempt{r.check_attempts === 1 ? '' : 's'}</p>
            <p className="md">
              {(gate?.artefacts ?? []).map((a) => r.artefacts?.[a.key] ? <span key={a.key}><a href={r.artefacts[a.key]} target="_blank" rel="noreferrer">{a.label}</a> · </span> : null)}
            </p>
            {gate && (
              <ul className="muted" style={{ fontSize: 13, paddingLeft: 18 }}>
                {gate.checklist.map((c, i) => <li key={i}>{r.checklist?.[i] ? '☑' : '☐'} {c}</li>)}
              </ul>
            )}
            {r.notes && <p className="md">Student notes: {r.notes}</p>}
            {r.feedback && <p className="note">Feedback: {r.feedback}</p>}
            {r.status !== 'approved' && (
              <form action={review}>
                <input type="hidden" name="id" value={r.id} />
                <label>Feedback to the student</label>
                <textarea name="feedback" rows={3} defaultValue={r.feedback ?? ''} placeholder="One or two lines per artefact: what is good, what to fix." />
                <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                  <button className="btn btn-gold" name="action" value="approve" type="submit">Approve and award {l?.badge}</button>
                  <button className="btn btn-ghost" name="action" value="changes" type="submit">Request changes</button>
                  <button className="btn btn-ghost" name="action" value="decline" type="submit">Decline (not the student’s own work)</button>
                </div>
              </form>
            )}
          </div>
        )
      })}
    </>
  )
}
