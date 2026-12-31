'use client'
// Modules 09 to 16: build it, break it, protect it, deploy it, sell it.
import { useEffect, useRef, useState } from 'react'
import { budget, duplicateTest, fee, overBudget, picker, pkr, ready, scope, slots, testSlot, work, type Change, type Demo } from './agency'
import { Act, cx, Mark, Row, Surface, Task, Toggle, type DemoProps } from './demo-kit'

const pages = ['Home', 'Listing', 'Viewing', 'Contact']
/** The Cedar Homes site itself. Modules 09, 10, 11 and 14 all show this one component, so a change made in one shows in the others. */
function Site({ d, change, page, nav, still }: { d: Demo; change: Change; page: number; nav?: boolean; still?: boolean }) {
  const has = picker(d)
  const house = <div className="site-pic" aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/mastery/os/levels/5-house.webp" alt="" width={443} height={443} loading="lazy" decoding="async" /></div>
  return <div className="site">
    <div className="site-top"><b>Cedar Homes</b>{nav && <div role="group" aria-label="Website pages">{pages.map((p, i) => <button key={p} type="button" aria-pressed={page === i} onClick={() => change({ page: i })}>{p}</button>)}</div>}</div>
    <div className="site-body" key={page}>
      {page === 0 && <>{house}<div><h5>Find a home in Lahore</h5><p>See inside before you decide.</p><button type="button" className="site-btn" onClick={() => change({ page: 1 })}>See the Corner house</button></div></>}
      {page === 1 && <>{house}<div><h5>Corner house</h5><p>Three bedrooms and a courtyard.</p><button type="button" className="site-btn" onClick={() => change({ page: 2 })}>Request a visit</button></div></>}
      {page === 2 && <>{house}<div><h5>Visit the Corner house</h5>
        {has ? <div className="picker"><p>Saturday</p><div role="group" aria-label="Viewing time">{slots.map((s) => still ? <span key={s} className={cx(d.slot === s && 'on')}>{s}</span>
          : <button key={s} type="button" aria-pressed={d.slot === s} onClick={() => change({ slot: s })}>{s}</button>)}</div>
          {(d.phone || d.map) && <div className="fields">{d.phone && <p className="field">Phone</p>}{d.map && <p className="field">Directions</p>}</div>}
          <p className="site-note">{d.slot ? `${d.slot} requested. Staff will confirm.` : 'Choose a time.'}</p></div>
          : <><p>Call the office to arrange a visit.</p><p className="site-note">Open 10 am to 6 pm.</p></>}</div></>}
      {page === 3 && <div><h5>Talk to us</h5><p>{d.slot && has ? `Your request: Saturday, ${d.slot}. Staff will confirm.` : 'Ask about a home or a visit.'}</p><p>The office replies from 10 am to 6 pm.</p></div>}
    </div>
  </div>
}

const steps = ['Read the project', 'Add the time picker', 'Check it on a phone']
export function Feature({ d, change }: DemoProps) {
  const [step, setStep] = useState(-1)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const has = picker(d), busy = step >= 0
  const build = () => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return change({ version: 'new' })
    const tick = (i: number) => {
      if (i === steps.length) { setStep(-1); change({ version: 'new' }); return }
      setStep(i); timer.current = setTimeout(() => tick(i + 1), 620)
    }
    tick(0)
  }
  // Adding to a saved version is a new, uncommitted change.
  const extra = (p: Partial<Demo>) => change(has ? { ...p, version: 'new' } : p)
  return <Task title="Describe it. Watch it become an app." say="Choose what to ask for, then build it."
    why="You write the request in plain English. Claude Code writes the code. You check the result.">
    <Row label="What to ask for"><Toggle on={d.phone} onClick={() => extra({ phone: !d.phone })}>Phone number</Toggle><Toggle on={d.map} onClick={() => extra({ map: !d.map })}>Directions</Toggle></Row>
    <Surface kind="build" label="Claude Code demo" state={has ? 'ok' : busy ? 'wait' : undefined} say={has ? (d.slot ? `${d.slot} requested` : 'Built. Choose a time') : busy ? steps[step] : 'Ready to build'}>
      <div className="split">
        <div className="prompt"><p>“Add a Saturday <mark>time picker</mark> with 11 am and 4 pm.{d.phone && <> Ask for a <mark>phone number</mark>.</>}{d.map && <> Show <mark>directions</mark>.</>} Staff confirm every request.”</p>
          <ol>{steps.map((s, i) => <li key={s} className={cx(has || i < step ? 'done' : i === step && 'now')}>{s}</li>)}</ol>
          {has ? <Act quiet onClick={() => change({ version: 'start', slot: null })}>Start again</Act> : <Act disabled={busy} onClick={build}>{busy ? 'Building…' : 'Build it'}</Act>}</div>
        <div className={cx('phone', busy && 'busy')}><Site d={d} change={change} page={2} /></div>
      </div>
    </Surface>
  </Task>
}

export function Website({ d, change }: DemoProps) {
  return <Task title="Four pages, one clear path" say="Use the site as Sara would. Start at Home and reach a Saturday time."
    why="Give each page one job. Write the plan for every page before you build.">
    <Surface kind="browser" label={'cedar.example/' + pages[d.page].toLowerCase()} state={d.slot && picker(d) ? 'ok' : undefined} say={d.slot && picker(d) ? `${d.slot} requested` : `Page ${d.page + 1} of 4`}>
      <Site d={d} change={change} page={d.page} nav />
    </Surface>
    {!picker(d) && <Row><Act quiet onClick={() => change({ version: d.version === 'old' ? 'saved' : 'new', page: 2 })}>{d.version === 'old' ? 'Bring back the time picker' : 'Add the time picker'}</Act></Row>}
  </Task>
}

export function Git({ d, change }: DemoProps) {
  const v = d.version, one = v === 'start' || v === 'old'
  const cmd = { start: 'git log', new: 'git commit -m "Add time picker"', saved: 'git restore --source v1 .', old: 'git restore --source v2 .' }[v]
  return <Task title="Go back. Then come forward again." say={{ start: 'Only version 1 exists. Add the time picker first.', new: 'The time picker works, but it isn’t saved yet.', saved: 'Both versions are safe. Restore version 1 and watch the page.', old: 'The time picker is gone from the page. Version 2 is still safe.' }[v]}
    why="A commit is a checkpoint. With one saved, you can try anything and still come back.">
    <Row>{v === 'start' ? <Act onClick={() => change({ version: 'new' })}>Add the time picker</Act> : v === 'new' ? <Act onClick={() => change({ version: 'saved' })}>Commit version 2</Act>
      : v === 'saved' ? <Act onClick={() => change({ version: 'old' })}>Restore version 1</Act> : <Act onClick={() => change({ version: 'saved' })}>Restore version 2</Act>}</Row>
    <Surface kind="git" label="Git demo" state={v === 'new' ? 'wait' : 'ok'} say={{ start: 'Version 1', new: 'Not committed', saved: 'Version 2 committed', old: 'Version 1 restored' }[v]}>
      <div className="split">
        <div><ol className="line"><li className={cx('done', one && 'here')}><b>Version 1</b><span>Call the office</span></li>
          <li className={cx((v === 'saved' || v === 'old') && 'done', !one && 'here')}><b>Version 2</b><span>{v === 'start' ? 'Not made yet' : v === 'new' ? 'Time picker, not saved' : 'Time picker'}</span></li></ol>
          <code key={cmd}>{cmd}</code></div>
        <div className="phone"><Site d={d} change={change} page={2} /></div>
      </div>
    </Surface>
  </Task>
}

/** Break, fix, test, deploy: one line across all three modules of Level 6. */
function Path({ d }: { d: Demo }) {
  const at = d.deployed ? 4 : d.run === 'passed' ? 3 : d.run === 'ruled' ? 2 : d.run === 'failed' ? 1 : 0
  return <ol className="path" aria-label="Break, fix, test, deploy">{['Break', 'Fix', 'Test', 'Deploy'].map((s, i) => <li key={s} className={cx(i < at ? 'done' : i === at && 'now')} aria-current={i === at ? 'step' : undefined}>{i < at ? <Mark ok /> : <i>{i + 1}</i>}{s}</li>)}</ol>
}
export function Break({ d, change }: DemoProps) {
  const t = testSlot(d), r = duplicateTest(t, d.run === 'passed'), ran = d.run === 'failed' || d.run === 'passed'
  return <Task title={`Two buyers want Saturday, ${t}`} say={{ idle: d.slot ? 'This is the time you chose in Level 5. Can the app take two requests at once?' : 'Can the app take two requests for one visit?', failed: 'The app accepted both. Two families will arrive at one door.', ruled: 'The rule is written. It isn’t proven until you test it again.', passed: 'Same test, new result. Keep it and run it after every change.' }[d.run]}
    why="Break it yourself before a customer does. Fix the one cause, then run the same test again.">
    <Row>{d.run === 'idle' ? <Act onClick={() => change({ run: 'failed' })}>Send both requests</Act> : d.run === 'failed' ? <Act onClick={() => change({ run: 'ruled' })}>Add a booking rule</Act>
      : d.run === 'ruled' ? <Act onClick={() => change({ run: 'passed' })}>Run the test again</Act> : <Act quiet onClick={() => change({ run: 'idle' })}>Remove the rule</Act>}</Row>
    <Surface kind="rig" label="Booking test" state={d.run === 'failed' ? 'bad' : d.run === 'passed' ? 'ok' : d.run === 'ruled' ? 'wait' : undefined} say={{ idle: 'Not run yet', failed: 'Failed: 2 bookings', ruled: 'Rule added, not tested', passed: 'Passed: 1 booking' }[d.run]}>
      <Path d={d} />
      <div className={cx('race', d.run)} key={d.run}>{['Sara', 'Ali'].map((b, i) => <div key={b} className={cx('req', ran && (r.log[i].ok ? (d.run === 'passed' ? 'ok' : 'clash') : 'no'))}><b>{b}</b><span>{ran ? (r.log[i].ok ? 'Accepted' : 'Blocked') : 'Sat, ' + t}</span></div>)}
        <div className="gate"><span>Saturday, {t}</span><b>{ran ? r.bookings : 0}</b><span>{ran && r.bookings === 1 ? 'booking' : 'bookings'}</span></div></div>
      <pre className={cx('rule', (d.run === 'ruled' || d.run === 'passed') && 'on')}>{d.run === 'ruled' || d.run === 'passed' ? '+ if (slotTaken(house, day, time))\n+   return "Choose another time"' : '  saveBooking(house, day, time)\n\u00a0'}</pre>
    </Surface>
  </Task>
}

export function Limits({ d, change }: DemoProps) {
  const over = budget.used + budget.ask, safe = d.privacy && d.cap
  return <Task title="Who can look? How much can it spend?" say="A stranger opens the buyer list. A busy night wants more AI credits."
    why="Give each person only the access they need, and stop spending before it surprises you.">
    <Row label="Protection"><Toggle on={d.privacy} onClick={() => change({ privacy: !d.privacy })}>Staff-only list</Toggle><Toggle on={d.cap} onClick={() => change({ cap: !d.cap })}>Spending limit</Toggle></Row>
    <Surface kind="rig" label="Security check" state={safe ? 'ok' : 'bad'} say={`${Number(d.privacy) + Number(d.cap)} of 2 protected`}>
      <Path d={d} />
      <div className="split guard">
        <div key={'p' + d.privacy}><b>A stranger opens /buyers</b>{d.privacy ? <p className="deny"><Mark ok />403. Staff only.</p> : <ul><li><Mark ok={false} />Sara, phone number</li><li><Mark ok={false} />Ali, phone number</li></ul>}</div>
        <div><b>{budget.used} credits used, {budget.ask} more wanted</b>
          <div className="meter" role="img" aria-label={d.cap ? `Stopped at ${budget.used} of ${budget.cap} credits` : `${over} credits spent, no limit`}><i style={{ width: `${((d.cap ? budget.used : over) / 14) * 100}%` }} className={cx(!d.cap && 'over')} /><s className={cx(d.cap && 'on')} style={{ left: `${(budget.cap / 14) * 100}%` }} /></div>
          <p><Mark ok={overBudget(d)} />{d.cap ? `Paused. The limit is ${budget.cap}.` : `${over} spent. Nobody was asked.`}</p></div>
      </div>
    </Surface>
  </Task>
}

export function Deploy({ d, change, go }: DemoProps) {
  const ok = ready(d), list: [string, boolean, number][] = [['One visit, one booking', d.run === 'passed', 0], ['Buyer list is staff-only', d.privacy, 1], ['Spending limit is on', d.cap, 1]]
  const miss = list.find((x) => !x[1])
  return <Task title={d.deployed ? 'It’s live. In the demo.' : ok ? 'Every check passed' : 'Not yet. A check is missing.'} say={d.deployed ? 'Open the address and test one full booking on your phone.' : ok ? 'Now the app may go to a public address.' : 'Deploy stays locked until all three checks pass.'}
    why="A real release also needs hosting, private keys kept out of the page, and a last test on the live address.">
    <Row>{d.deployed ? <Act quiet onClick={() => change({ deployed: false })}>Take it offline</Act> : <><Act disabled={!ok} onClick={() => change({ deployed: true })}>{ok ? 'Deploy' : 'Locked'}</Act>
      {miss && <Act quiet onClick={() => go(miss[2])}>{miss[2] ? 'Turn on protection' : 'Open the booking test'}</Act>}</>}</Row>
    <Surface kind="rig" label="Release" state={d.deployed || ok ? 'ok' : 'wait'} say={d.deployed ? 'Live in the demo' : `${list.filter((x) => x[1]).length} of 3 checks pass`}>
      <Path d={d} />
      <div className="split"><ul className="gates">{list.map(([t, p]) => <li key={t} className={cx(p && 'ok')}><Mark ok={p ? true : null} />{t}</li>)}</ul>
        <div className={cx('live', d.deployed && 'on')}><span className="url">{d.deployed ? 'https://cedar.example' : 'No public address'}</span>
          {d.deployed ? <p><b>Visit the Corner house</b>Saturday, {testSlot(d)}<br />Staff will confirm.</p> : <p>The page appears here after you deploy.</p>}</div></div>
    </Surface>
  </Task>
}

export function Search({ d, change }: DemoProps) {
  const has: [string, boolean][] = [['Answers the question', d.specific], ['Names the place', d.specific], ['Gives the times', d.specific]]
  return <Task title="Would AI find an answer on your page?" say={<>A buyer asks: <b>“Who shows three-bedroom houses in Lahore on Saturday?”</b></>}
    why="Answer one real question clearly, using facts you can prove. Nobody can promise a ranking or a citation.">
    <Row>{d.specific ? <Act quiet onClick={() => change({ specific: false })}>Show the old page</Act> : <Act onClick={() => change({ specific: true })}>Rewrite the page</Act>}</Row>
    <Surface kind="browser" label="cedar.example/viewing" state={d.specific ? 'ok' : 'bad'} say={d.specific ? 'A clear answer' : 'No answer here'}>
      <div className="page" key={String(d.specific)}>{d.specific ? <><h5>Saturday viewings in Lahore</h5><p>Cedar Homes shows the <mark>three-bedroom</mark> Corner house in <mark>Lahore</mark> every <mark>Saturday at 11 am and 4 pm</mark>. Request a time online. Staff confirm it.</p></>
        : <><h5>Welcome to Cedar Homes</h5><p>We make dreams come true. Quality, trust and excellence in everything we do. Your perfect home is waiting for you.</p></>}</div>
      <ul className="facts">{has.map(([t, p]) => <li key={t}><Mark ok={p} />{t}</li>)}</ul>
    </Surface>
  </Task>
}

export function Proposal({ d, change }: DemoProps) {
  const s = scope(d), g = d.handover
  return <Task title="Agree the work, then the price" say="Choose what Cedar Homes needs. The price and the handover guide follow."
    why="Write down what is not included too. It keeps the project the size you both agreed.">
    <Row label="Scope"><Toggle on={d.sync} onClick={() => change({ sync: !d.sync })}>Calendar sync</Toggle><Toggle on={d.training} onClick={() => change({ training: !d.training })}>Staff training</Toggle></Row>
    <Surface kind="paper" label={g ? 'Handover guide' : 'For Cedar Homes'} say={g ? `${s.length} ${s.length === 1 ? 'step' : 'steps'}, same scope` : `${pkr(fee(d))}, example`}>
      <div className="tabs" role="group" aria-label="Document"><button type="button" aria-pressed={!g} onClick={() => change({ handover: false })}>Proposal</button><button type="button" aria-pressed={g} onClick={() => change({ handover: true })}>Handover guide</button></div>
      {g ? <ol className="guide" key="g">{s.map((w) => <li key={w.key}><b>{w.name}</b>{w.guide}</li>)}</ol>
        : <div className="offer" key="p"><p>Buyers message at night. Staff lose track of requests.</p>
          <ul>{work.map((w) => { const on = s.includes(w); return <li key={w.key} className={cx(!on && 'off')}><span>{w.name}</span><b>{on ? pkr(w.fee) : 'Not included'}</b></li> })}<li className="off"><span>Hosting and AI usage</span><b>Billed separately</b></li></ul>
          <p className="total"><span>Example total</span><b key={fee(d)}>{pkr(fee(d))}</b></p></div>}
    </Surface>
  </Task>
}
