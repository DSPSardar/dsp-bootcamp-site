'use client'
// The interactive parts of the "solutions for international clients" story on
// /mastery: Sara's request seen from both sides, the before-and-after switch,
// the gallery of where the skills apply, and the path from prospect to handover.
// Everything is written in advance and runs in the browser. Nothing is sent,
// no model is called, and every business and person here is fictional.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Still, { HeroStill } from './Still'
import { StageAnchor, stage } from './stage'

const Tick = () => <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.4l3.2 3.2L13 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>

/* ---------- Sara's request, from both sides ---------- */
const STEPS = ['Sara asks', 'AI reads the listing', 'Request recorded', 'Availability checked', 'Staff approve', 'Sara hears back'] as const
const NEXT = ['See the AI read the listing', 'Record the request', 'Check the calendar', 'Open it as a staff member'] as const
type Verdict = 'confirmed' | 'declined' | null

export function SaraStory() {
  const [step, setStep] = useState(0)
  const [verdict, setVerdict] = useState<Verdict>(null)
  // On a phone one side shows at a time: the side where the step happens, unless the visitor picks the other.
  const [pick, setPick] = useState<'phone' | 'desk' | null>(null)
  const side = pick ?? (step >= 2 && step <= 4 ? 'desk' : 'phone')
  const move = (n: number) => { setPick(null); setStep(n) }
  const decide = (v: Verdict) => { setVerdict(v); move(5) }
  const again = () => { setVerdict(null); move(0) }
  const status = verdict === 'confirmed' ? 'Confirmed' : verdict === 'declined' ? 'Declined' : step >= 2 ? 'Waiting for staff' : 'No request yet'
  return (
    <div className="sx-story" data-step={step} data-verdict={verdict ?? undefined}>
      <ol className="sx-steps" aria-label="The request, step by step">
        {STEPS.map((s, i) => <li key={s} aria-current={step === i ? 'step' : undefined} data-done={step > i || undefined}><i aria-hidden="true">{step > i ? <Tick /> : i + 1}</i>{s}</li>)}
      </ol>
      <div className="sx-next">
        {step < 4 && <button type="button" className="os-btn solid" onClick={() => move(step + 1)}>{NEXT[step]}</button>}
        {step === 4 && <><p>You are the staff member now. <b>Confirm or decline</b> the request.</p><div className="sx-decide"><button type="button" className="yes" onClick={() => decide('confirmed')}>Confirm the tour</button><button type="button" onClick={() => decide('declined')}>Decline</button></div></>}
        {step === 5 && <><p><b>{verdict === 'confirmed' ? 'Sara has her tour and the agency has a record.' : 'Sara has an honest answer and another time to choose.'}</b> Nobody answered the phone at 9:42 pm.</p><button type="button" className="os-btn line" onClick={again}>Play it again</button></>}
      </div>
      <div className="sx-side" role="group" aria-label="Choose a view">
        <button type="button" aria-pressed={side === 'phone'} onClick={() => setPick('phone')}>Customer</button>
        <button type="button" aria-pressed={side === 'desk'} onClick={() => setPick('desk')}>Business</button>
      </div>
      <div className="sx-two" data-side={side}>
        <section className="sx-phone" aria-label="What the customer sees">
          <h3>What the customer sees</h3>
          <div className="sx-device">
            <p className="sx-bar"><i aria-hidden="true">J</i><span><b>Juniper Realty</b><small>Viewing assistant · Example</small></span></p>
            <div className="sx-chat" aria-live="polite">
              <p className="them">Hi, can I visit Maple House this Saturday at 4 PM?</p>
              {step >= 1 && <p className="us">Hi Sara. Maple House is open for tours on Saturday at 11 am and 4 pm Central, so 4 pm works.</p>}
              {step >= 2 && <p className="us">I have sent your request for Saturday at 4 pm to the Juniper Realty team. A staff member confirms every tour.</p>}
              {verdict === 'confirmed' && <p className="us ok"><b>Confirmed.</b> Saturday, 4 pm at 214 Maple Bend, Austin. Reply here if you need to change it.</p>}
              {verdict === 'declined' && <p className="us no"><b>4 pm is no longer free.</b> 11 am on Saturday is open. Shall I request that instead?</p>}
            </div>
          </div>
        </section>
        <section className="sx-desk" aria-label="What the business receives">
          <h3>What the business receives</h3>
          <div className="sx-board">
            <p className="sx-bar"><span><b>Juniper Realty</b><small>Staff dashboard · Viewing requests</small></span><em data-s={status}>{status}</em></p>
            {step < 2 ? <p className="sx-empty">{step === 0 ? 'Nothing here yet. The office is closed and Sara has just written.' : 'The assistant is reading the approved listing and the Saturday hours. It will not invent a time.'}</p> : (
              <>
                <dl className="sx-record">
                  <div><dt>Customer</dt><dd>Sara <small>512 555 0147</small></dd></div>
                  <div><dt>Property</dt><dd>Maple House <small>214 Maple Bend</small></dd></div>
                  <div><dt>Requested</dt><dd>Saturday, 4 pm CT</dd></div>
                  <div><dt>Received</dt><dd>Thursday, 9:42 pm <small>after office hours</small></dd></div>
                </dl>
                {step >= 3 && <ul className="sx-checks">
                  <li><Tick />4 pm is inside the approved Saturday hours</li>
                  <li><Tick />No other request holds this time</li>
                  <li><Tick />The answer came from the listing file, not from a guess</li>
                </ul>}
                {verdict ? <ul className="sx-log">
                  <li><b>{verdict === 'confirmed' ? 'Confirmed by staff' : 'Declined by staff'}</b> Friday, 9:05 am</li>
                  <li>{verdict === 'confirmed' ? 'Reply sent to Sara. Calendar updated.' : 'Sara was offered 11 am. The request stays open.'}</li>
                  <li>{verdict === 'confirmed' ? 'Follow-up scheduled for Sunday, 10 am.' : 'Follow-up scheduled for Friday, 4 pm.'}</li>
                </ul> : step >= 4 ? <div className="sx-decide"><button type="button" className="yes" onClick={() => decide('confirmed')}>Confirm the tour</button><button type="button" onClick={() => decide('declined')}>Decline</button></div>
                  : <p className="sx-wait">{step === 2 ? 'Recorded. Next the calendar is checked.' : 'A person decides. The assistant never confirms a tour by itself.'}</p>}
              </>
            )}
          </div>
        </section>
      </div>
      <p className="sx-fine">Interactive example. Juniper Realty and Sara are fictional, and nothing is sent.</p>
    </div>
  )
}

/* ---------- the hero's brain, with nothing competing with it ---------- */
export function HeroBrain() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    stage.set({ focus: null })
    const f = () => { const h = box.current?.offsetHeight || 1; stage.set({ leave: Math.min(1, Math.max(0, scrollY / h)) }) }
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  return <div className="hero-stage" ref={box}><StageAnchor act="hero"><HeroStill first alt="A glass brain with copper pathways running out to 18 points, one for each AI Employee" /></StageAnchor></div>
}

/* ---------- the three results, with the reports that back them ---------- */
export type Shot = { key: string; file: string; full: string; title: string; alt: string; w: number; h: number }
export function ProofShots({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<Shot | null>(null)
  const view = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = view.current; if (!open || !d || d.open) return
    d.showModal()
    // A wide report opens on its right-hand end on a phone, where the enrolment and revenue figures are.
    const pane = d.querySelector('div'); if (pane) pane.scrollLeft = pane.scrollWidth
  }, [open])
  if (!shots.length) return null
  return (
    <div className="shots" data-n={shots.length}>
      {shots.map((s) => (
        <figure key={s.key}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.file} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
          <figcaption><span>{s.title}</span><button type="button" onClick={() => setOpen(s)}>View Actual Report</button></figcaption>
        </figure>
      ))}
      {open && (
        <dialog className="shot-view" ref={view} aria-label={open.title} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === view.current) view.current?.close() }}>
          <p><span>{open.title}</span><button type="button" autoFocus onClick={() => view.current?.close()}>Close <span aria-hidden="true">✕</span></button></p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div><img src={open.full} alt={open.alt} data-wide={open.key === 'report' || undefined} /></div>
          <small className="shot-hint">{open.key === 'report' ? 'Swipe sideways to see the rest. Pinch to zoom.' : 'Pinch to zoom.'}</small>
        </dialog>
      )}
    </div>
  )
}

/* ---------- context in, work out ---------- */
export function ContextDemo() {
  const [rich, setRich] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const choose = (v: boolean) => {
    setRich(v)
    // On a phone the draft sits under the prompt: move once so the choice and the draft share the screen.
    const el = box.current
    if (!el || !matchMedia('(max-width: 900px)').matches) return
    const top = el.getBoundingClientRect().top + scrollY - 84
    if (Math.abs(top - scrollY) > 24) scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <div className="ctx" data-rich={rich} ref={box}>
      <div className="ctx-in">
        <div className="ctx-pick" role="group" aria-label="Choose what you tell the AI Employee">
          <button type="button" aria-pressed={!rich} onClick={() => choose(false)}><small>Option A</small>Basic instruction</button>
          <button type="button" aria-pressed={rich} onClick={() => choose(true)}><small>Option B</small>Business context</button>
        </div>
        <blockquote key={String(rich)}>
          {rich
            ? <p>Create a Facebook advertisement for <mark>Maple House</mark>, a modern three-bedroom property in <mark>Austin, Texas</mark>. Target <mark>young families</mark> looking for a weekend viewing. Use <mark>our brand assets</mark> and invite buyers to <mark>request a private home tour</mark>.</p>
            : <p>Create a real estate advertisement.</p>}
        </blockquote>
        {!rich && <button type="button" className="os-btn solid" onClick={() => choose(true)}>Give AI Better Context</button>}
        {rich && <ul className="ctx-got"><li><Tick />The property</li><li><Tick />The audience</li><li><Tick />The brand</li><li><Tick />The next step</li></ul>}
        <p className="ctx-say">You provide the business knowledge. Your AI Employees turn it into work you can review.</p>
      </div>
      <div className="ctx-out" aria-live="polite">
        <p className="ctx-label">{rich ? 'Draft with business context' : 'Draft from a basic instruction'}<span>Example</span></p>
        {rich ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key="b" className="ctx-ad" src="/mastery/os/maple-poster.webp" alt="A finished advertisement for Maple House by Juniper Realty: a photograph of the home, three beds, two baths, and Saturday tours at 11 am and 4 pm" width={1080} height={1350} loading="lazy" decoding="async" />
        ) : (
          <div key="a" className="ctx-plain">
            <i aria-hidden="true">Image goes here</i>
            <b>Beautiful Home For Sale!</b>
            <p>Great location. Spacious rooms. Don&apos;t miss this amazing opportunity. Contact us today!</p>
            <span>Call now</span>
          </div>
        )}
        <p className="ctx-verdict">{rich ? 'One property, one audience, one invitation. Ready for you to review.' : 'It could be any house, in any city, for anyone. Nothing here is wrong, and nothing is useful.'}</p>
      </div>
    </div>
  )
}

/* ---------- four teams around one brain ---------- */
export type TeamView = { key: string; name: string; outcome: string; people: { name: string; i: number; job: string; say: string }[] }
export function Workforce({ teams, work }: { teams: TeamView[]; work: Record<string, ReactNode> }) {
  const [t, setT] = useState(0)
  const [who, setWho] = useState<number | null>(null)
  const [near, setNear] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => stage.onPick((n) => { const ti = teams.findIndex((x) => x.people.some((p) => p.i === n)); if (ti >= 0) { setT(ti); setWho(n) } }), [teams])
  useEffect(() => {
    const el = box.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '-20% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  const team = teams[t], p = team.people.find((x) => x.i === who)
  useEffect(() => { if (near) stage.set({ focus: who ?? team.people[0].i, active: team.people.map((x) => x.i) }); else stage.set({ active: [] }) }, [near, team, who])
  return (
    <div className="wf" ref={box}>
      <div className="wf-teams" role="group" aria-label="Choose a team">
        {teams.map((x, i) => <button type="button" key={x.key} aria-pressed={t === i} onClick={() => { setT(i); setWho(null) }}><i>{x.people.length}</i><span>{x.name}</span></button>)}
      </div>
      <div className="wf-body">
        <div className="wf-stage"><StageAnchor act="team"><Still name="team" w={1132} h={760} /></StageAnchor></div>
        <div className="wf-panel" key={team.key} aria-live="polite">
          <p className="sx-kicker">Team {t + 1} · {team.people.length} AI Employees</p>
          <h3>{team.outcome}</h3>
          <ul className="wf-people">{team.people.map((x) => <li key={x.name}><button type="button" aria-pressed={who === x.i} onClick={() => setWho(who === x.i ? null : x.i)}>{x.name}</button></li>)}</ul>
          {p ? <div className="wf-who"><p><b>{p.name}</b> {p.job}</p><p className="say">You say: <q>{p.say}</q></p></div>
            : <p className="wf-hint">Choose an AI Employee to see what you would ask them.</p>}
          <div className="wf-work">{work[team.key]}</div>
        </div>
      </div>
      <ul className="sr">{teams.map((x) => <li key={x.key}>{x.name}: {x.people.map((e) => `${e.name}, ${e.job}`).join(' ')}</li>)}</ul>
    </div>
  )
}

/* ---------- before and after ---------- */
const CHANGES: [string, string, string, string][] = [
  ['Inquiries', 'Missed after office hours', 'A first reply at any hour', 'Level 3'],
  ['Property questions', 'Answered by hand, from memory', 'Answered from approved business information', 'Level 2'],
  ['Customer messages', 'Scattered across phones and inboxes', 'One organized lead record', 'Level 4'],
  ['Appointments', 'Two people given the same time', 'Availability and duplicate checks', 'Level 6'],
  ['Follow-ups', 'Remembered, or forgotten', 'Scheduled follow-up workflows', 'Level 3'],
  ['Management view', 'Ask each staff member', 'One central business dashboard', 'Level 5'],
]
export function BeforeAfter() {
  const [ai, setAi] = useState(true)
  return (
    <div className="sx-change" data-ai={ai}>
      <div className="sx-switch" role="group" aria-label="Choose which process to see">
        <button type="button" aria-pressed={!ai} onClick={() => setAi(false)}>The process today</button>
        <button type="button" aria-pressed={ai} onClick={() => setAi(true)}>With the AI solution</button>
      </div>
      <ul>
        {CHANGES.map(([what, before, after, level]) => (
          <li key={what}>
            <span className="sx-what">{what}</span>
            <span className="sx-before" aria-hidden={ai}>{before}</span>
            <span className="sx-after" aria-hidden={!ai}><Tick />{after}</span>
            <span className="sx-level">{level}</span>
          </li>
        ))}
      </ul>
      <p className="sx-fine">A description of the workflow, not a measured result. What a business gains depends on the business.</p>
    </div>
  )
}

/* ---------- where the same skills apply ---------- */
export type Solution = { flag: string; where: string; kind: string; name: string; img: string; alt: string; problem: string; solution: string; customer: string; business: string; skills: string[]; flagship?: boolean }
export function Gallery({ items }: { items: Solution[] }) {
  const [on, setOn] = useState(0)
  const x = items[on]
  return (
    <div className="sx-gallery">
      <div className="sx-tiles" role="group" aria-label="Choose a business">
        {items.map((s, i) => (
          <button type="button" key={s.name} aria-pressed={on === i} onClick={() => setOn(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt="" width={640} height={360} loading="lazy" decoding="async" />
            <span><small>{s.where}</small><b>{s.kind}</b></span>
          </button>
        ))}
      </div>
      <article className="sx-case" key={x.name} aria-live="polite">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={x.img} alt={x.alt} width={1600} height={900} loading="lazy" decoding="async" />
        <div>
          <p className="sx-kicker">{x.where} · {x.kind}<em>{x.flagship ? 'The project in the course demo' : 'Illustrative portfolio example'}</em></p>
          <h3>{x.name}</h3>
          <dl>
            <div><dt>The business problem</dt><dd>{x.problem}</dd></div>
            <div><dt>The AI-powered solution</dt><dd>{x.solution}</dd></div>
            <div className="wide"><dt>The finished deliverable</dt><dd>{x.business}</dd></div>
          </dl>
          <p className="sx-skills"><span>Course skills that apply</span>{x.skills.map((s) => <b key={s}>{s}</b>)}</p>
          {x.flagship && <a className="os-btn line" href="#levels">Build this one in seven levels</a>}
        </div>
      </article>
      <ul className="sr">{items.map((s) => <li key={s.name}>{s.where}, {s.kind}: {s.name}. {s.problem} {s.solution}</li>)}</ul>
    </div>
  )
}

/* ---------- from prospect to handover ---------- */
const PATH: { step: string; doc: string; you: string; them: string; note: string }[] = [
  { step: 'Find a prospect', doc: 'Outreach Message Pack', you: 'Hi Daniel, I noticed tour requests on your listings go to a phone number that closes at 6 pm. I build AI assistants that take those requests after hours. May I send a two-minute demo?', them: 'Sure, send it over.', note: 'Under 80 words, one clear ask.' },
  { step: 'Understand the problem', doc: 'Client Discovery Sheet', you: 'Walk me through what happens today when a buyer writes at night.', them: 'It waits until morning. Sometimes two buyers get the same slot.', note: 'You ask about the pain, the process and the volume before you propose anything.' },
  { step: 'Present a demonstration', doc: 'Demonstration Script', you: 'This is the same kind of system I would build for you. Watch a buyer ask for Saturday at 4 pm, and watch what happens when a second buyer asks for the same time.', them: 'And staff still approve each one?', note: 'The normal path, then one edge case handled well.' },
  { step: 'Prepare a proposal', doc: 'Proposal Template', you: 'Six sections on two pages: your problem in your words, the solution, the scope, the timeline, the price and the next step.', them: 'Good. Short is good.', note: 'Clients do not read long proposals.' },
  { step: 'Explain the price', doc: 'Pricing Calculator', you: 'The build is one price. Hosting and AI usage are separate monthly costs that you pay the providers directly, and I will show you the estimate.', them: 'So there are no surprises later.', note: 'Build price, complexity, running costs and the retainer decision.' },
  { step: 'Agree on deliverables', doc: 'Statement of Work', you: 'This page lists what is included, what is not, the delivery date and the payment terms. We both sign before I start.', them: 'Send it. We can start Monday.', note: 'A starting point, not legal advice.' },
  { step: 'Hand over the solution', doc: 'Getting Paid Guide', you: 'Here is the handover guide: how to run it, how to change the hours, and who to call. The final invoice is attached.', them: 'Thank you. The team tried it this morning.', note: 'Written agreement and a part payment before real work begins.' },
]
export function SellPath() {
  const [on, setOn] = useState(0)
  const x = PATH[on]
  return (
    <div className="sx-path">
      <ol className="sx-path-steps">
        {PATH.map((p, i) => <li key={p.step}><button type="button" aria-pressed={on === i} onClick={() => setOn(i)}><i aria-hidden="true">{i + 1}</i>{p.step}</button></li>)}
      </ol>
      <div className="sx-talk" key={on} aria-live="polite">
        <p className="sx-kicker">Step {on + 1} of {PATH.length} · uses the {x.doc}</p>
        <p className="you"><small>You</small>{x.you}</p>
        <p className="them"><small>Daniel, Juniper Realty</small>{x.them}</p>
        <p className="sx-note">{x.note}</p>
        <div className="sx-nav">
          <button type="button" onClick={() => setOn(on - 1)} disabled={on === 0}>← Previous</button>
          <button type="button" onClick={() => setOn(on + 1)} disabled={on === PATH.length - 1}>Next →</button>
        </div>
      </div>
      <p className="sx-fine">An example conversation with a fictional client. The course teaches the method. It does not promise clients, jobs or income.</p>
    </div>
  )
}
