import type { SupabaseClient } from '@supabase/supabase-js'
import { hasFullAccess, moduleFor, withCredit } from '@/lib/mastery/course'
import { isAdminUser } from '@/lib/mastery/auth'

/** Rule (Sardar, 4 Nov 2026): once a student has been enrolled this many days, every module
 *  opens — the in-order gate only applies during their first days on the course. */
export const OPEN_ALL_AFTER_DAYS = 10

export function enrolledLongEnough(enrolledAt?: string | null, createdAt?: string | null, now = Date.now()) {
  const since = enrolledAt ?? createdAt
  if (!since) return false
  const t = new Date(since).getTime()
  return Number.isFinite(t) && now - t >= OPEN_ALL_AFTER_DAYS * 86_400_000
}

/** True when the order gate should be switched off for this user: admin, hand-opened email,
 *  or enrolled at least OPEN_ALL_AFTER_DAYS ago. */
export async function unlockAllFor(sb: SupabaseClient, user: { id: string; email?: string | null }) {
  if (hasFullAccess(user.email) || (await isAdminUser(user.email))) return true
  const { data } = await sb.from('mastery_profiles').select('enrolled_at, created_at').eq('id', user.id).maybeSingle()
  return enrolledLongEnough(data?.enrolled_at, data?.created_at)
}

/** AI Branding System rule (owner, 11 Dec 2026): the full AI Brain download, with all
 *  18 AI Employees, and every AI Brain lesson except the first and the last unlock once
 *  the student has completed EVERY lesson of Module 1, core lessons and shorts alike.
 *  Admins are always unlocked.
 *  Deliberately NOT switched off by the 10-day rule or FULL_ACCESS_EMAILS: those open
 *  course modules, this gate is about having started the course. The download route
 *  checks it on the server, so a hidden button is never the only lock. */
export const AI_BRAIN_UNLOCK_MODULE = 'M01'

/** The first and the last AI Brain lessons are open to every enrolled student. */
export const brainLessonAlwaysOpen = (index: number, count: number) => index === 0 || index === count - 1

/** True when every lesson of Module 1 (core and short) is in the completed set. Pure, so the
 *  dashboard layout can use the progress rows it already loaded. */
export function aiBrainModuleDone(rawDone: Set<string>) {
  const m = moduleFor(AI_BRAIN_UNLOCK_MODULE)
  const done = withCredit(rawDone)
  return Boolean(m && m.lessons.length > 0 && m.lessons.every((l) => done.has(l.file)))
}

export async function aiBrainUnlocked(sb: SupabaseClient, user: { id: string; email?: string | null }) {
  if (await isAdminUser(user.email)) return true
  const { data: rows } = await sb.from('mastery_progress').select('lesson_file').eq('user_id', user.id)
  return aiBrainModuleDone(new Set((rows ?? []).map((r) => r.lesson_file as string)))
}
