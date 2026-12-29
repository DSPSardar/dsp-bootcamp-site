import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { supabaseServer, supabaseAdmin } from '@/lib/supabase/server'
import { postAsosEvent } from '@/lib/mastery/asos'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Graduation Challenge — admin', robots: { index: false } }

/** The eleven rubric criteria and their marks (docs/mastery-2027/J, mirrored in the student brief
 *  Graduation-Challenge-Brief-and-Rubric.md). Change both together. */
export const RUBRIC: readonly { n: number; name: string; max: number }[] = [
  { n: 1, name: 'Problem and requirements', max: 8 },
  { n: 2, name: 'Workflow understanding', max: 7 },
  { n: 3, name: 'Architecture and design', max: 10 },
  { n: 4, name: 'Working solution', max: 15 },
  { n: 5, name: 'Integration', max: 8 },
  { n: 6, name: 'Testing and evaluation', max: 12 },
  { n: 7, name: 'Security and privacy', max: 10 },
  { n: 8, name: 'Deployment and reliability', max: 8 },
  { n: 9, name: 'Cost and ROI', max: 6 },
  { n: 10, name: 'Proposal and communication', max: 8 },
  { n: 11, name: 'Documentation and handover', max: 8 },
]

/** Mandatory pass rules (J.3): total ≥ 60, working solution ≥ 9/15, security ≥ 6/10. */
export function bandFor(marks: Record<string, number>): { total: number; band: 'Pass' | 'Merit' | 'Distinction' | null } {
  const total = RUBRIC.reduce((n, c) => n + Math.min(c.max, Math.max(0, marks[String(c.n)] ?? 0)), 0)
  if (total < 60 || (marks['4'] ?? 0) < 9 || (marks['7'] ?? 0) < 6) return { total, band: null }
  return { total, band: total >= 90 ? 'Distinction' : total >= 75 ? 'Merit' : 'Pass' }
}

const code = () => 'DSP-AM-' + Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')

type Cap = { id: string; user_id: string; live_url: string; repo_url: string; video_url: string | null; proposal_url: string | null; notes: string | null; status: string; feedback: string | null; created_at: string; marks: Record<string, number> | null; total: number | null; band: string | null; mastery_profiles?: { email: string; full_name: string | null } | { email: string; full_name: string | null }[] | null }

async function requireAdmin() {
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user?.email) redirect('/app/login')
  const { data } = await supabaseAdmin().from('mastery_admins').select('email').eq('email', user.email.toLowerCase()).maybeSingle()
  if (!data) redirect('/app')
  return user.email
}

export default async function CapstonesAdminPage() {
  await requireAdmin()
  const admin = supabaseAdmin()
  const { data } = await admin.from('mastery_capstones').select('*, mastery_profiles(email, full_name)').order('created_at', { ascending: false }).limit(500)
  const rows = (data ?? []) as Cap[]
  const profileOf = (r: Cap) => (Array.isArray(r.mastery_profiles) ? r.mastery_profiles[0] : r.mastery_profiles) ?? null

  async function review(fd: FormData) {
    'use server'
    const reviewer = await requireAdmin()
    const admin = supabaseAdmin()
    const id = String(fd.get('id'))
    const action = String(fd.get('action'))
    const feedback = String(fd.get('feedback') || '')
    const marks: Record<string, number> = {}
    for (const c of RUBRIC) marks[String(c.n)] = Math.min(c.max, Math.max(0, Number(fd.get(`m${c.n}`) || 0)))
    const { total, band } = bandFor(marks)
    const { data: cap } = await admin.from('mastery_capstones').select('id, user_id, status').eq('id', id).maybeSingle()
    if (!cap || cap.status === 'approved') return

    if (action === 'approve') {
      // Server-side guard: the rubric's mandatory rules decide, never the button.
      if (!band) return
      await admin.from('mastery_capstones').update({ status: 'approved', marks, total, band, feedback, reviewer_email: reviewer, reviewed_at: new Date().toISOString() }).eq('id', id)
      const { data: profile } = await admin.from('mastery_profiles').select('email, full_name').eq('id', cap.user_id).maybeSingle()
      const { data: existing } = await admin.from('mastery_certificates').select('code').eq('user_id', cap.user_id).maybeSingle()
      if (!existing) {
        await admin.from('mastery_certificates').insert({ code: code(), user_id: cap.user_id, full_name: profile?.full_name ?? profile?.email ?? 'DSP student', capstone_id: id, band })
      }
      if (profile?.email) void postAsosEvent('capstone_approved', profile.email, { band, total })
    } else {
      const status = action === 'decline' ? 'declined' : 'changes_requested'
      await admin.from('mastery_capstones').update({ status, marks, total, feedback, reviewer_email: reviewer, reviewed_at: new Date().toISOString() }).eq('id', id)
    }
    revalidatePath('/app/admin/capstones')
  }

  return (
    <>
      <div className="panel">
        <div className="eyebrow">Admin</div>
        <h1>Graduation Challenge reviews</h1>
        <p className="muted">Run the live URL with your own input before marking. Approval issues the certificate automatically; the band comes from the rubric, not the button (total ≥ 60, working solution ≥ 9, security ≥ 6).</p>
      </div>
      {rows.length === 0 && <div className="panel"><p className="muted">No submissions yet.</p></div>}
      {rows.map((r) => {
        const p = profileOf(r)
        return (
          <div className="panel" key={r.id}>
            <h2 style={{ marginBottom: 4 }}>{p?.full_name ?? p?.email ?? r.user_id} <span className="muted" style={{ fontSize: 14 }}>· {r.status.replace('_', ' ')}{r.band ? ` · ${r.band} (${r.total}/100)` : ''}</span></h2>
            <p className="muted">{p?.email} · submitted {new Date(r.created_at).toLocaleString('en-GB')}</p>
            <p className="md">
              <a href={r.live_url} target="_blank" rel="noreferrer">Live URL</a> · <a href={r.repo_url} target="_blank" rel="noreferrer">Repository</a>
              {r.video_url && <> · <a href={r.video_url} target="_blank" rel="noreferrer">Demo video</a></>}
              {r.proposal_url && <> · <a href={r.proposal_url} target="_blank" rel="noreferrer">Proposal</a></>}
            </p>
            {r.notes && <p className="md">Student notes: {r.notes}</p>}
            {r.feedback && <p className="note">Feedback: {r.feedback}</p>}
            {r.status !== 'approved' && (
              <form action={review}>
                <input type="hidden" name="id" value={r.id} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10, marginTop: 12 }}>
                  {RUBRIC.map((c) => (
                    <label key={c.n} style={{ fontSize: 13 }}>
                      {c.n}. {c.name} <span className="muted">/ {c.max}</span>
                      <input name={`m${c.n}`} type="number" min={0} max={c.max} defaultValue={r.marks?.[String(c.n)] ?? 0} />
                    </label>
                  ))}
                </div>
                <label>Feedback (per criterion, 1–3 lines each)</label>
                <textarea name="feedback" rows={5} defaultValue={r.feedback ?? ''} />
                <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                  <button className="btn btn-gold" name="action" value="approve" type="submit">Approve and issue certificate</button>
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
