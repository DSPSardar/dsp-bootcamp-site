import type { SupabaseClient } from '@supabase/supabase-js'
import { LEVELS } from '@/content/mastery/levels'
import { GATES, PASS_MARK, gateFor } from '@/content/mastery/gates'
import type { unlockState } from '@/lib/mastery/course'

/** A student's row in mastery_gates (supabase/mastery-level-gates.sql). */
export type GateRow = {
  id: string
  user_id: string
  level: number
  artefacts: Record<string, string>
  checklist: boolean[] | null
  notes: string | null
  check_score: number | null
  check_answers: number[] | null
  check_attempts: number
  status: 'draft' | 'submitted' | 'changes_requested' | 'approved' | 'declined'
  feedback: string | null
  reviewer_email: string | null
  reviewed_at: string | null
  submitted_at: string | null
  created_at: string
  updated_at: string
}

export type ModuleState = ReturnType<typeof unlockState>

export async function loadGates(sb: SupabaseClient, userId: string): Promise<Map<number, GateRow>> {
  const { data } = await sb.from('mastery_gates').select('*').eq('user_id', userId)
  return new Map(((data ?? []) as GateRow[]).map((g) => [g.level, g]))
}

/** Modules of a level all complete (the watch-time condition). */
export const levelModulesDone = (n: number, state: ModuleState) => {
  const l = LEVELS.find((x) => x.n === n)
  return Boolean(l && l.modules.every((m) => state[m]?.complete))
}

/** Levels are taken in order (D §"Open from day one… Gated for badges: every level in order"):
 *  gate N opens once its modules are complete and gate N-1 has at least been submitted. */
export function gateOpen(n: number, state: ModuleState, gates: Map<number, GateRow>, unlockAll = false) {
  if (!gateFor(n)) return false
  if (!levelModulesDone(n, state) && !unlockAll) return false
  if (n === 1) return true
  const prev = gates.get(n - 1)
  // A previous level without a live gate cannot block this one.
  if (!gateFor(n - 1)) return true
  return Boolean(prev && prev.status !== 'draft' && prev.status !== 'declined') || unlockAll
}

export const checkPassed = (g?: GateRow | null) => (g?.check_score ?? -1) >= PASS_MARK

/** Mark a check attempt on the server. Returns the score and which questions were wrong (indexes),
 *  never the right answers. */
export function markCheck(level: number, answers: number[]) {
  const gate = gateFor(level)
  if (!gate) return null
  const wrong: number[] = []
  gate.check.forEach((q, i) => { if (answers[i] !== q.answer) wrong.push(i) })
  return { score: gate.check.length - wrong.length, wrong, passed: gate.check.length - wrong.length >= PASS_MARK }
}

export type LevelBadge = { n: number; name: string; status: 'earned' | 'pending_gate' | 'locked' }

/** What to show as badges. A level with a live gate awards its badge on APPROVAL; a level
 *  without one still awards it on module completion, until its gate exists. A completed
 *  level whose gate is not yet approved shows as "pending_gate" so nobody loses a badge
 *  they could already see (D, legacy rule). */
export function levelBadges(state: ModuleState, gates: Map<number, GateRow>): LevelBadge[] {
  return LEVELS.map((l) => {
    const done = levelModulesDone(l.n, state)
    if (gateFor(l.n)) {
      if (gates.get(l.n)?.status === 'approved') return { n: l.n, name: l.badge, status: 'earned' }
      return { n: l.n, name: l.badge, status: done ? 'pending_gate' : 'locked' }
    }
    return { n: l.n, name: l.badge, status: done ? 'earned' : 'locked' }
  })
}

export const LIVE_GATE_LEVELS = GATES.map((g) => g.level)
