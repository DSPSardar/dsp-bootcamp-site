import Link from 'next/link'
import brain from '@/content/mastery/ai-brain.json'
import { requireStudent } from '@/lib/mastery/auth'
import { aiBrainUnlocked, brainLessonAlwaysOpen } from '@/lib/mastery/access'
import BunnyPlayer from '@/components/mastery/BunnyPlayer'

type BrainLesson = { id: string; title: string; blurb: string; thumb: string; bunny?: { guid: string; status: string; aspect?: number } | null; slides?: { file: string; count: number } }
const lessons = brain.lessons as BrainLesson[]
const isReady = (l: BrainLesson) => l.bunny?.status === 'ready'

const SETUP_PROMPT = `This is my AI Brain. Read README.md and AGENTS.md.
Then do a read test and a write test and tell me the result.
After that, run the brain-setup skill: interview me one question at a time
and fill in my Context files. Ask in the language I answer in.`

const RECALL_PROMPT = `Read my AI Brain. Tell me in five lines who I am, what my business sells,
who my customers are, and how I like you to write.`

/** AI Brain: a standalone section of the student dashboard. Lock (owner, 11 Dec 2026): the first
 *  and last lessons are open to every student; the other lessons and the download unlock after
 *  Module 1 (admins always). A locked lesson never renders its player, so its video is never
 *  signed, and /api/mastery/ai-brain refuses the download on the server.
 *  It is NOT a course module on purpose —
 *  it sits outside course.json so it never touches progress, unlocking, the capstone gate or the
 *  certificate count. To put a video in a box: upload it to the Bunny library and set that lesson's
 *  `bunny` in src/content/mastery/ai-brain.json to { "guid": "...", "status": "ready" }.
 *  To add a lesson's slide deck: put the PDF in src/content/mastery/downloads/slides and set that
 *  lesson's `slides` to { "file": "...", "count": n }; it follows the same lock as the lesson. */
export default async function AiBrainPage({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { sb, user } = await requireStudent()
  const { v } = await searchParams
  const unlocked = await aiBrainUnlocked(sb, user)
  const canWatch = (l: BrainLesson) => isReady(l) && (unlocked || brainLessonAlwaysOpen(lessons.indexOf(l), lessons.length))
  const current = lessons.find((l) => l.id === v && canWatch(l)) ?? lessons.find(canWatch) ?? null
  const { pack, teams } = brain

  return (
    <>
      <div className="panel">
        <div className="eyebrow">New · included with your course</div>
        <h1>Your AI Brain and {pack.employees} AI Employees</h1>
        <p className="md" style={{ marginTop: 8 }}>
          Your AI Brain holds who you are, how you work and your whole AI team. Add it to Claude once, and every
          chat starts where the last one stopped. All {pack.employees} AI Employees arrive inside your AI Brain, so
          there is nothing to install one by one.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap', alignItems: 'center' }}>
          {unlocked ? (
            <a className="btn btn-gold" href="/api/mastery/ai-brain" download>⬇ Download the AI Brain (ZIP)</a>
          ) : (
            <span className="btn btn-ghost" aria-disabled="true" style={{ opacity: 0.5, cursor: 'not-allowed' }}>🔒 Download the AI Brain (ZIP)</span>
          )}
          <span className="muted">{unlocked ? `${pack.file} · ${pack.files} files · version ${pack.version}` : 'Unlocks after Module 1'}</span>
        </div>
        {!unlocked && <p className="note">Complete every lesson of Module 1 and the full AI Brain with all {pack.employees} AI Employees opens here, with every lesson below. <Link href="/app/m/M01">Open Module 1 →</Link></p>}
      </div>

      <div className="panel" id="lessons">
        <h2>Lessons</h2>
        {current && (
          <div style={{ marginBottom: 8 }}>
            <p className="muted" style={{ margin: '0 0 10px' }}>Now playing · {current.title}</p>
            <BunnyPlayer videoId={current.bunny!.guid} title={current.title} aspect={current.bunny!.aspect} eager />
          </div>
        )}
        <div className="brain-grid">
          {lessons.map((l, i) => {
            const locked = !unlocked && !brainLessonAlwaysOpen(i, lessons.length)
            const ready = isReady(l) && !locked
            const card = (
              <>
                <div className="brain-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.thumb} alt={`Lesson ${i + 1}: ${l.title}`} width={1280} height={720} loading="lazy" />
                  <span className={`brain-tag ${ready ? 'ready' : ''}`}>{locked ? '🔒 Unlocks after Module 1' : ready ? '▶ Watch' : 'Video coming soon'}</span>
                </div>
                <div className="k">Lesson {i + 1} of {lessons.length}</div>
                <div className="n">{l.title}</div>
                <p className="muted" style={{ margin: '6px 0 0' }}>{l.blurb}</p>
              </>
            )
            return (
              <div className="brain-cell" key={l.id}>
                {ready
                  ? <a className={`brain-card ${current?.id === l.id ? 'on' : ''}`} href={`/app/ai-brain?v=${l.id}#lessons`}>{card}</a>
                  : <div className="brain-card" style={locked ? { opacity: 0.55 } : undefined}>{card}</div>}
                {l.slides && !locked && (
                  <a className="brain-slides" href={`/api/mastery/ai-brain/slides?l=${l.id}`} download aria-label={`Download the slides for ${l.title} (PDF)`}>
                    ⬇ Download slides (PDF · {l.slides.count} slides)
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="panel">
        <h2>Install it in three steps</h2>
        <div className="md">
          <ol>
            <li><b>Save your AI Brain.</b> Download the ZIP above, unzip it, and put DSP-AI-Brain somewhere easy to find, such as Documents.</li>
            <li><b>Add it to Claude.</b> In the Claude desktop app, add DSP-AI-Brain to your chat and allow Claude to edit it.</li>
            <li><b>Paste this prompt.</b> Claude tests your AI Brain, then interviews you and fills in your context files.</li>
          </ol>
          <pre><code>{SETUP_PROMPT}</code></pre>
          <p><b>Then prove it works.</b> Open a new chat, add your AI Brain again, and paste this. If Claude answers correctly, your brain is working.</p>
          <pre><code>{RECALL_PROMPT}</code></pre>
        </div>
        <p className="note">All the prompts are inside your AI Brain, in START-HERE-PROMPTS.md. Never save passwords, card numbers or ID numbers in the brain.</p>
      </div>

      <div className="panel">
        <h2>What is inside your AI Brain</h2>
        <div className="brain-cols">
          <div><div className="k">Context</div><p className="muted">Who you are, how you like things done, your business and your brand. Claude fills these in for you.</p></div>
          <div><div className="k">Employees</div><p className="muted">One file per AI employee. Say the name, give the task.</p></div>
          <div><div className="k">Projects</div><p className="muted">A brief and a handoff note per project, so work continues where it stopped.</p></div>
          <div><div className="k">Skills</div><p className="muted">Setup, weekly maintenance, project handoff, the agency starter, corporate collateral and employer branding, run by name.</p></div>
        </div>
      </div>

      <div className="panel">
        <h2>Your {pack.employees} AI employees</h2>
        <div className="brain-cols three">
          {teams.map((t) => (
            <div key={t.name}>
              <div className="k">{t.name}</div>
              <ul className="brain-list">{t.employees.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="note">To use one, say its name and what you want. Example: Outreach Expert, find 10 clinics in Lahore with no WhatsApp booking and draft a first message for each.</p>
      </div>
    </>
  )
}
