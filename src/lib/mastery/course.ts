import course from '@/content/mastery/course.json'
import { LEVELS } from '@/content/mastery/levels'
import { GATES } from '@/content/mastery/gates'

export type Lesson = { file: string; title?: string; kind: 'core' | 'supplement'; order: string; minutes: number; youtube_id?: string | null; bunny?: { guid: string; status: string }; coming_soon?: boolean; required?: boolean }
export type Module = { id: string; title: string; phase: string; phase_name: string; outcome: string; build_project: string; downloads: string[]; vault_files?: string[]; slides?: { file: string; title: string; type: string; bytes: number }[]; slides_zip?: string | null; badge_after?: string | null; lessons: Lesson[] }

export const modules = course.modules as unknown as Module[]
export const phases = course.phases as { id: string; name: string }[]
export const courseMeta = { name: course.course, project: course.project, formula: course.formula }

export const lessonTitle = (file: string) => file.replace(/\.(mp4|mov|m4v)$/i, '').replace(/^(M\d\d-[LS]\d\d|00-W\d\d|V)_/, '').replace(/_[A-Za-z0-9_-]{11}(_v\d+)?(_[A-Z-]+)?$/, '').replace(/-/g, ' ')
export const lessonSlug = (file: string) => file.slice(0, 7)  // "M07-L01"
/** Display title: the curated `title` from course.json, falling back to the filename. */
export const titleOf = (l: Lesson) => l.title ?? lessonTitle(l.file)
/** Human position label — lessons are listed in teaching order, which is not always the file code order. */
export const lessonLabel = (m: Module, l: Lesson) => `${l.kind === 'core' ? 'Lesson' : 'Short'} ${m.lessons.indexOf(l) + 1} of ${m.lessons.length}`
export const moduleFor = (id: string) => modules.find((m) => m.id === id)
/** Student-facing module number in teaching order (1–16). The internal id (M01…M16) stays in URLs and progress rows. */
export const moduleNo = (m: Module) => `Module ${modules.indexOf(m) + 1}`
/** Lessons that count towards completing a module. `required: false` in course.json marks a core lecture added
 *  later, so nobody who already finished the module loses their tick, certificate or the next module. */
export const coreLessons = (m: Module) => m.lessons.filter((l) => l.kind === 'core' && l.required !== false)

/** Progression rule: module N opens when every core lesson of module N-1 is marked complete. No tests, no grades. */
/** Modules open to every student from day one, regardless of progress — M15 (Selling AI
 *  Solutions) is joined directly by alumni who already did the basics live; M16 (AI Search
 *  Dominance Engine) is a standalone course inside Mastery, open to everyone. */
/** Five-part structure (27 Dec 2026): Part 3 Build it and go live (M04, M05, M06, M11, M12, M13),
 *  Part 4 Presence in AI (M16) and Part 5 Get paid (M15) are open from day one.
 *  Only Parts 1–2 (M01→M02→M03→M09→M07→M08→M10→M14) unlock in order during the first 10 days. */
const ALWAYS_OPEN = new Set(['M15', 'M16', 'M05', 'M04', 'M06', 'M11', 'M12', 'M13'])

// Students Sardar has opened the whole course for (every module unlocked, no order gate).
// Add a lowercase email here to give a student full access.
export const FULL_ACCESS_EMAILS = new Set<string>([
  'claudellc1122@gmail.com', // Fakhar Abbas — opened 13 Oct 2026
])
export function hasFullAccess(email?: string | null) {
  return Boolean(email && FULL_ACCESS_EMAILS.has(email.toLowerCase()))
}

/** When a lesson is cut out of an older recording and the original is archived, a student who
 *  completed the original must not lose the credit — progress rows are keyed on the file name,
 *  so without this every cut re-locks the next module for everyone who had finished it.
 *  Map: new lesson file → the archived file(s) it was cut from. */
const CREDIT_FROM: Record<string, string[]> = {}
for (const m of course.modules as unknown as (Module & { lessons: (Lesson & { cut_from?: string | null })[] })[]) {
  for (const l of m.lessons) if (l.cut_from) CREDIT_FROM[l.file] = [...(CREDIT_FROM[l.file] ?? []), l.cut_from]
}
/** The student's completed set plus every current lesson whose archived source they completed. */
export function withCredit(done: Set<string>) {
  const out = new Set(done)
  for (const [file, sources] of Object.entries(CREDIT_FROM)) if (sources.some((s) => done.has(s))) out.add(file)
  return out
}
export const isDone = (done: Set<string>, file: string) => done.has(file) || (CREDIT_FROM[file] ?? []).some((s) => done.has(s))

export function unlockState(rawDone: Set<string>, unlockAll = false) {
  const done = withCredit(rawDone)
  const state: Record<string, { unlocked: boolean; complete: boolean; doneCount: number; total: number }> = {}
  let prevComplete = true
  for (const m of modules) {
    const core = coreLessons(m)
    const doneCount = core.filter((l) => done.has(l.file)).length
    const complete = core.length > 0 && doneCount === core.length
    state[m.id] = { unlocked: unlockAll || prevComplete || ALWAYS_OPEN.has(m.id), complete, doneCount, total: core.length }
    prevComplete = complete
  }
  return state
}

/** Seven level badges (docs/mastery-2027/D): earned when the LAST module of a level is complete.
 *  Interim rule until level gates (artefact + check) exist in the platform. `legacy` is the old
 *  phase-badge name a student may already hold; it maps onto the new name on the dashboard. */
export const badges = LEVELS.map((l) => ({ after: l.modules[l.modules.length - 1], name: l.badge, legacy: l.legacyBadge ?? null, level: l.n,
  /** A gated level (src/content/mastery/gates.ts) awards its badge on gate approval, not here. */
  gated: GATES.some((g) => g.level === l.n) }))

/** Bunny metadata carried on a welcome lesson. `uploaded_at` / `length_sec`
 *  are written by scripts/bunny-upload.mjs (they would feed a VideoObject
 *  schema once a real thumbnail exists — see src/lib/schema.ts). */
export type WelcomeBunny = { guid: string; status: string; uploaded_at?: string; length_sec?: number }

/** Bunny GUID of the public welcome video (00-W10 "AI Brain, 18 AI Employees and the four-part course walkthrough", since 16 Dec 2026; was 00-W09 "AI Brain with 18 AI Employees: one person runs the business", since 14 Dec 2026; was 00-W08 "AI Brain with 18 AI Employees" (14 Dec), 00-W07 "Build your AI Brain", 00-W06 "Meet your 12 AI employees", 00-W05 "Rs. 8 million with Claude", 00-W03, before that 00-W01) — used on the landing page and the free page. */
export const welcomeVideoId = (course.welcome as { file: string; bunny?: WelcomeBunny }[]).find((l) => l.file.startsWith('00-W10'))?.bunny

/** Bunny metadata of the roadmap video (00-W11 "Your roadmap: AI Explorer to AI Entrepreneur", 2 Jan 2027) — first Start-here video, top of /app/levels and Part 2 of /mastery. */
export const roadmapVideoId = (course.welcome as { file: string; bunny?: WelcomeBunny }[]).find((l) => l.file.startsWith('00-W11'))?.bunny
