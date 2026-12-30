'use client'
// The signature of the page. The visitor gives one instruction, watches named
// Employees work on it, and then nothing happens until they say yes: the
// product's promise ("You give the final yes") is a thing you do with a finger.
import Still from './Still'
import Deliverable from './Deliverable'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BUSINESSES, type Sheet } from '@/content/mastery/os-simulator'
import { track } from '@/lib/track'
import { StageAnchor, stage } from './stage'

type Phase = 'ready' | 'running' | 'review' | 'approved'
const HOLD = 700
const TAB: Record<Sheet['kind'], string> = { ad: 'Post', chat: 'Message', plan: 'Plan', schedule: 'Day', proposal: 'Proposal', site: 'Page' }

export default function Simulator({ names, enrolHref }: { names: string[]; enrolHref: string }) {
  const [biz, setBiz] = useState(0)
  const [taskI, setTask] = useState(0)
  const [phase, setPhase] = useState<Phase>('ready')
  const [step, setStep] = useState(-1)
  const [open, setOpen] = useState(0)
  const [revised, setRevised] = useState(false)
  const [holding, setHolding] = useState(false)
  const [hint, setHint] = useState(false)
  const holdT = useRef(0)
  const presses = useRef(0)
  const floor = useRef<HTMLDivElement>(null)
  const out = useRef<HTMLDivElement>(null)
  const task = BUSINESSES[biz].tasks[taskI], steps = task.steps
  const idx = useCallback((who: string) => names.indexOf(who), [names])

  const reset = (b: number, t: number) => {
    setBiz(b); setTask(t); setPhase('ready'); setStep(-1); setRevised(false); setHint(false)
    stage.set({ active: [], focus: null })
  }
  const bring = (el: HTMLElement | null) => el?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  // Where the finished work sits under the team instead of beside it, take the
  // visitor to it: but only one who is still watching, never one who has left.
  useEffect(() => {
    if (phase !== 'review') return
    const f = floor.current?.getBoundingClientRect(), o = out.current?.getBoundingClientRect()
    if (f && o && o.top >= f.bottom - 4 && f.bottom > 0 && f.top < innerHeight) bring(out.current)
  }, [phase])
  const run = () => {
    setRevised(false); setHint(false); presses.current = 0; setStep(0); setPhase('running')
    stage.pulse(false)
    track('os_sim_run', { business: BUSINESSES[biz].id, task: task.id })
    if (matchMedia('(max-width: 900px)').matches) bring(floor.current)
  }
  // one Employee at a time; whoever has worked stays lit, so the team adds up
  useEffect(() => {
    if (phase !== 'running') return
    stage.set({ active: steps.slice(0, step + 1).map((s) => idx(s.who)) })
    if (steps[step]?.sheet) setOpen(step) // eslint-disable-line react-hooks/set-state-in-effect -- follows the timed run
    const t = setTimeout(() => {
      if (step + 1 < steps.length) setStep(step + 1)
      else { setPhase('review'); setOpen(steps.findIndex((s) => s.sheet)) }
    }, 1500)
    return () => clearTimeout(t)
  }, [phase, step, steps, idx])
  useEffect(() => () => { clearTimeout(holdT.current); stage.set({ active: [] }) }, [])

  const approve = () => {
    clearTimeout(holdT.current); holdT.current = 0; setHolding(false); setHint(false); setPhase('approved'); stage.pulse(true)
    track('os_sim_approve', { business: BUSINESSES[biz].id, task: task.id, revised })
  }
  // A second short press also counts: some switch and screen-reader users cannot
  // hold. It is taken on click, the last event of a tap: approving any earlier
  // puts "Enrol now" under the finger and the same tap follows that link.
  const press = () => { presses.current++; setHolding(true); holdT.current = window.setTimeout(approve, HOLD) }
  const release = () => { if (!holdT.current) return; clearTimeout(holdT.current); holdT.current = 0; setHolding(false); setHint(true) }
  const sendBack = () => {
    setRevised(true); setOpen(task.revise.step); stage.pulse(false)
    if ((out.current?.getBoundingClientRect().top ?? 0) < 0) bring(out.current)
    track('os_sim_revise', { business: BUSINESSES[biz].id, task: task.id })
  }

  // the button that was pressed has gone; hand keyboard focus to what replaced it
  const gate = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if ((phase === 'approved' || revised) && document.activeElement === document.body) gate.current?.focus({ preventScroll: true })
  }, [phase, revised])

  const sheetOf = (i: number): Sheet | undefined => (revised && i === task.revise.step ? task.revise.sheet : steps[i]?.sheet)
  const made = steps.map((s, i) => ({ s, i })).filter(({ s, i }) => s.sheet && (phase === 'review' || phase === 'approved' || i <= step))
  const current = sheetOf(open)
  const status = phase === 'ready' ? 'Your team is waiting for an instruction.'
    : phase === 'running' ? `${steps[step].who}: ${steps[step].does}.`
    : phase === 'review' ? 'Finished. Waiting for you: nothing goes out without your yes.'
    : 'Approved by you. In this simulation, nothing was sent.'

  return (
    <div className="sim" data-phase={phase}>
      <div className="sim-ask">
        <fieldset>
          <legend>Your business</legend>
          {BUSINESSES.map((b, i) => (
            <label key={b.id}><input type="radio" name="os-biz" checked={biz === i} onChange={() => reset(i, 0)} /><span>{b.name}</span></label>
          ))}
        </fieldset>
        <fieldset className="tasks">
          <legend>Your instruction</legend>
          {BUSINESSES[biz].tasks.map((t, i) => (
            <label key={t.id}><input type="radio" name="os-task" checked={taskI === i} onChange={() => reset(biz, i)} /><span>{t.ask}</span></label>
          ))}
        </fieldset>
        <button type="button" className="os-btn solid run" onClick={run} disabled={phase === 'running'}>{phase === 'running' ? 'Working' : phase === 'ready' ? 'Run AI Team' : 'Run it again'}</button>
        <p className="sim-label">Interactive simulation. The outputs are examples written in advance; no message is sent and no AI model is called.</p>
      </div>

      <div className="sim-stage" ref={floor}>
        <StageAnchor act="sim"><Still name="sim" w={1132} h={920} /></StageAnchor>
        <ol className="sim-steps">
          {steps.map((s, i) => {
            const st = phase === 'ready' ? 'idle' : phase === 'running' ? (i < step ? 'done' : i === step ? 'now' : 'idle') : 'done'
            return <li key={s.who} data-st={st}><b>{s.who}</b><span>{s.does}</span></li>
          })}
        </ol>
      </div>

      <div className="sim-out" ref={out}>
        <p className="sim-status" role="status">{status}</p>
        {made.length > 0 && (
          <div className="sim-tabs" role="group" aria-label="Work produced">
            {made.map(({ i }, n) => <button type="button" key={i} aria-pressed={open === i} onClick={() => setOpen(i)}><i>{n + 1}</i>{TAB[sheetOf(i)!.kind]}<span className="sr">: {sheetOf(i)!.title}</span></button>)}
          </div>
        )}
        <div className="sheet-well">
          {made.length > 0 && current ? (
            <>
              {revised && open === task.revise.step && <p className="revnote">{task.revise.note}</p>}
              <Deliverable key={`${task.id}-${open}-${revised}`} sheet={current} by={steps[open].who} approved={phase === 'approved'} biz={BUSINESSES[biz].id} bizName={BUSINESSES[biz].name} />
            </>
          ) : <div className="sheet-empty"><i /><i /><i /><p>Finished work lands here, as drafts for you to read.</p></div>}
        </div>
        {phase === 'review' && (
          <div className="gate" ref={gate} tabIndex={-1}>
            <p><b>Before you say yes:</b> {task.check}</p>
            <div className="gate-row">
              <button type="button" className="os-btn solid hold" data-holding={holding || undefined}
                onPointerDown={(e) => { if (e.button === 0) press() }} onPointerUp={release} onPointerLeave={release} onPointerCancel={release}
                onContextMenu={(e) => e.preventDefault()}
                onClick={(e) => { if (e.detail === 0 || presses.current > 1) approve() }}>
                <span>{hint ? 'Hold, or press again for yes' : 'Hold to give the final yes'}</span>
              </button>
              {!revised && <button type="button" className="os-btn line" onClick={sendBack}>Send it back</button>}
            </div>
          </div>
        )}
        {phase === 'approved' && (
          <div className="gate done" ref={gate} tabIndex={-1}>
            <p><b>That was the whole job.</b> You described the work, your AI team did it, and you decided. With your own AI Brain the drafts use your prices, your voice and your customers.</p>
            <div className="gate-row">
              <a className="os-btn solid" href={enrolHref} onClick={() => { track('enrol_click', { section: 3, location: 'os_simulator' }); track('begin_enrol', { cta: 'enrol_now', location: 'os_simulator' }) }}>Enrol now</a>
              <button type="button" className="os-btn line" onClick={() => reset((biz + 1) % BUSINESSES.length, 0)}>Try another business</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
