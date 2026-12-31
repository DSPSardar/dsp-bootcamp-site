'use client'
// Modules 09 to 16: build it, break it, protect it, deploy it, sell it.
import { useId } from 'react'
import { budget, building, days, duplicateTest, fee, guards, handoverRead, heard, heardRight, latest, picker, usd, protections, ready, scope, scopeKey, slots, stages, testSlot, visitChange, work, type Change, type Demo, type Visit } from './agency'
import { Act, cx, Mark, Row, Surface, Task, Toggle, type DemoProps } from './demo-kit'

const pages = ['Home', 'Listing', 'Viewing', 'Contact']
const facts = [['Bedrooms', '3'], ['Bathrooms', '2'], ['Size', '1,850 sq ft'], ['City', 'Austin, TX']]

/** A drawn map, labelled as one. No map service is called. */
function Route() {
  return <figure className="site-map">
    <svg viewBox="0 0 280 96" role="img" aria-label="Example map: a route to 214 Maple Bend">
      <rect width="280" height="96" fill="#E9E2D6" /><path d="M0 62h280M96 0v96M196 0v96M0 22h280" stroke="#fff" strokeWidth="9" /><path d="M0 62h280M96 0v96M196 0v96M0 22h280" stroke="#D5CCBD" strokeWidth="1" />
      <path d="M24 62h72V22h100" fill="none" stroke="#C15F3C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 8" />
      <circle cx="24" cy="62" r="6" fill="#17204A" /><path d="M196 3c-7 0-12 5-12 12 0 8 12 19 12 19s12-11 12-19c0-7-5-12-12-12z" fill="#C15F3C" /><circle cx="196" cy="15" r="4" fill="#fff" />
    </svg>
    <figcaption>214 Maple Bend, Austin, TX. Example map.</figcaption>
  </figure>
}

/** The booking part of the Viewing page. It is the feature the visitor builds, saves, restores, tests and deploys. */
function Booking({ d, change }: { d: Demo; change: Change }) {
  const id = useId(), locked = building(d)
  if (d.booked && d.slot) return <div className="site-done" role="status"><Mark ok /><div><b>Request received</b><p>Saturday, {d.slot} Central. {d.phone && d.tel.replace(/\D/g, '').length > 3 ? `Staff will call the number ending ${d.tel.replace(/\D/g, '').slice(-2)}.` : 'Staff will confirm it.'}</p></div>
    <button type="button" className="site-link" onClick={() => change({ booked: false })}>Change</button></div>
  return <div className="picker">
    <p id={id}>Saturday · Central Time</p>
    <div role="group" aria-labelledby={id}>{slots.map((s) => <button key={s} type="button" aria-pressed={d.slot === s} disabled={locked} onClick={() => change({ slot: s })}>{s}</button>)}</div>
    {d.phone && <label className="site-field"><span>Phone, sample only</span><input type="tel" inputMode="tel" autoComplete="off" placeholder="512 555 0100" maxLength={17} disabled={locked} value={d.tel} onChange={(e) => change({ tel: e.target.value.replace(/[^\d +()-]/g, '') })} /></label>}
    {d.map && <><button type="button" className="site-link" aria-expanded={d.directions} disabled={locked} onClick={() => change({ directions: !d.directions })}>{d.directions ? 'Hide directions' : 'Show directions'}</button>{d.directions && <Route />}</>}
    <button type="button" className="site-btn" aria-disabled={!d.slot || locked || undefined} onClick={() => { if (d.slot && !locked) change({ booked: true }) }}>{d.slot ? `Request Saturday, ${d.slot}` : 'Choose a time first'}</button>
    <p className="site-note">Example only. Nothing is sent or stored.</p>
  </div>
}

/** The Juniper Realty site itself. Modules 09, 10, 11 and 14 all show this one component, so a change made in one shows in the others. */
function Site({ d, change, page, nav }: { d: Demo; change: Change; page: number; nav?: boolean }) {
  const has = picker(d) || d.build >= 3
  const house = <div className="site-pic" aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/mastery/os/maple-house.webp" alt="" width={1672} height={941} loading="lazy" decoding="async" /></div>
  return <div className="site" data-stage={building(d) ? d.build : undefined}>
    <div className="site-top"><b>Juniper Realty</b>{nav && <div role="group" aria-label="Website pages">{pages.map((p, i) => <button key={p} type="button" aria-pressed={page === i} onClick={() => change({ page: i })}>{p}</button>)}</div>}</div>
    <div className={cx('site-body', 'p' + page)} key={page}>
      {page === 0 && <>{house}<div><h5>Austin, Texas</h5><p>Maple House · 3 beds · 2 baths</p><button type="button" className="site-btn" onClick={() => change({ page: 1 })}>See Maple House</button></div></>}
      {page === 1 && <>{house}<div><h5>Maple House</h5><dl className="site-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><button type="button" className="site-btn" onClick={() => change({ page: 2 })}>Request a visit</button></div></>}
      {page === 2 && <>{nav && house}<div><h5>Tour Maple House</h5>
        {has ? <Booking d={d} change={change} /> : d.build === 2 ? <div className="site-ghost" aria-hidden="true"><i /><i /><i /></div>
          : <><p>Call the office to arrange a visit.</p><p className="site-note">Open 10 am to 6 pm.</p></>}</div></>}
      {page === 3 && <div><h5>Talk to us</h5><p>{d.booked && d.slot && picker(d) ? `Your request: Saturday, ${d.slot}. Staff will confirm it.` : 'Ask about a home or a visit.'}</p><p>The office replies from 10 am to 6 pm.</p><p className="site-note">214 Maple Bend, Austin, TX</p></div>}
    </div>
  </div>
}

/** Plan, build, test, commit, restore: one line across all three modules of Level 5. */
function Steps({ d }: { d: Demo }) {
  const at = building(d) ? 1 : !picker(d) ? (d.version === 'old' ? 4 : 0) : !d.booked ? 2 : d.version === 'new' ? 3 : d.restored ? 5 : 4
  return <ol className="path five" aria-label="Plan, build, test, commit, restore">{['Plan', 'Build', 'Test', 'Commit', 'Restore'].map((s, i) => <li key={s} className={cx(i < at ? 'done' : i === at && 'now')} aria-current={i === at ? 'step' : undefined}>{i < at ? <Mark ok /> : <i>{i + 1}</i>}{s}</li>)}</ol>
}

export function Feature({ d, change }: DemoProps) {
  const has = picker(d), busy = building(d)
  // Adding to a saved version is a new, uncommitted change.
  const extra = (p: Partial<Demo>) => { if (!busy) change(has ? { ...p, version: 'new' } : p) }
  const more = d.phone && d.map ? ', phone details and directions' : d.phone ? ' and phone details' : d.map ? ' and directions' : ''
  const note = (i: number) => (i === 3 ? `Two time buttons${d.phone ? ', a phone field' : ''}${d.map ? ', a directions link' : ''} and a request button.` : stages[i][1])
  return <Task title="Build a tour app" say={busy ? 'Watch the phone. Each step changes the page.' : has ? 'It works. Choose a time on the phone and request the visit.' : 'Choose what to ask for, then build it.'}
    why="You write the request in plain English. Claude Code writes the code. You check the result.">
    <Row label="Add to your request"><Toggle on={d.phone} onClick={() => extra({ phone: !d.phone })}>Phone number</Toggle><Toggle on={d.map} onClick={() => extra({ map: !d.map })}>Directions</Toggle></Row>
    <Surface kind="build" label="Claude Code demo" state={has ? 'ok' : busy ? 'wait' : undefined} say={busy ? `Step ${d.build + 1} of 6` : has ? (d.booked ? `${d.slot} requested` : 'Built. Now test it') : 'Ready to build'}>
      <Steps d={d} />
      <div className="split">
        <div className="prompt">
          <p className="said"><span>Your request</span>“Build a home tour site with <mark>Saturday appointments</mark>{more && <mark>{more}</mark>}.”</p>
          <div className="bar6" aria-hidden="true">{stages.map((s, i) => <i key={s[0]} className={cx((has || i < d.build) && 'done', i === d.build && 'now')} />)}</div>
          <ol className="stages">{stages.map(([s], i) => <li key={s} className={cx(has || i < d.build ? 'done' : i === d.build && 'now', (busy ? i === d.build : has ? i === 5 : i === 0) && 'show')}><b>{s}</b><span>{note(i)}</span></li>)}</ol>
          {has ? <Act quiet onClick={() => change({ version: 'start' })}>Start again</Act> : <Act disabled={busy} onClick={() => change({ build: 0, page: 2 })}>{busy ? 'Building…' : d.version === 'old' ? 'Build it again' : 'Build it'}</Act>}
        </div>
        <div className="phone"><Site d={d} change={change} page={2} /></div>
      </div>
    </Surface>
  </Task>
}

export function Website({ d, change }: DemoProps) {
  const has = picker(d), busy = building(d), done = has && d.booked
  return <Task title="Four pages, one clear path" say={busy ? 'The build is still running. The Viewing page changes as it goes.' : 'Open Maple House and request a Saturday tour.'}
    why="Give each page one job. Write the plan for every page before you build.">
    <Surface kind="browser" label={'juniper.example/' + pages[d.page].toLowerCase()} state={done ? 'ok' : busy ? 'wait' : undefined} say={busy ? `Building, step ${d.build + 1} of 6` : done ? `${d.slot} requested` : `Page ${d.page + 1} of 4`}>
      <Site d={d} change={change} page={d.page} nav />
    </Surface>
    {!has && <Row><Act disabled={busy} onClick={() => change(d.version === 'old' ? { version: 'saved', page: 2 } : { build: 0, page: 2 })}>{busy ? 'Building…' : d.version === 'old' ? `Return to version ${latest(d)}` : 'Build the time picker'}</Act></Row>}
  </Task>
}

export function Git({ d, change }: DemoProps) {
  const v = d.version, busy = building(d), n = latest(d), one = v === 'start' || v === 'old'
  const extras = [d.phone && 'phone number', d.map && 'directions'].filter(Boolean).join(' and ') || 'extra requests'
  const third = d.commits > 1 || (d.commits === 1 && v === 'new')
  const cmd = { start: 'git log --oneline', new: `git commit -m "${d.commits ? 'Add ' + extras : 'Add time picker'}"`, saved: 'git restore --source v1 .', old: `git restore --source v${n} .` }[v]
  return <Task title="Restore a version"
    say={busy ? 'The build is still running. A checkpoint comes after it.' : { start: 'Only version 1 exists. Build the time picker first.', new: 'The change works, but it isn’t saved yet.', saved: `Version ${n} is safe. Restore version 1 and watch the phone.`, old: `The time picker is gone from the page. Version ${n} is still safe.` }[v]}
    why="A commit is a checkpoint. With one saved, you can try anything and still come back.">
    <Row>{v === 'start' ? <Act disabled={busy} onClick={() => change({ build: 0, page: 2 })}>{busy ? 'Building…' : 'Build the time picker'}</Act> : v === 'new' ? <Act onClick={() => change({ version: 'saved' })}>Save a checkpoint</Act>
      : v === 'saved' ? <Act onClick={() => change({ version: 'old' })}>Restore version 1</Act> : <Act onClick={() => change({ version: 'saved' })}>Return to version {n}</Act>}</Row>
    <Surface kind="git" label="Git demo" state={v === 'new' || busy ? 'wait' : 'ok'} say={busy ? 'Building' : { start: 'Version 1', new: 'Not saved yet', saved: `Version ${n} saved`, old: 'Version 1 restored' }[v]}>
      <Steps d={d} />
      <div className="split">
        <div><ol className={cx('line', third && 'three')}>
          <li className={cx('done', one && 'here')}><b>Version 1</b><span>Call the office</span></li>
          <li className={cx(d.commits > 0 && 'done', !one && !third && 'here')}><b>Version 2</b><span>{v === 'start' ? 'Not made yet' : d.commits ? 'Interactive time picker' : 'Time picker, not saved yet'}</span></li>
          {third && <li className={cx(d.commits > 1 && v !== 'new' && 'done', !one && 'here')}><b>Version 3</b><span>{d.commits > 1 && v !== 'new' ? `Adds ${extras}` : `${extras[0].toUpperCase() + extras.slice(1)}, not saved yet`}</span></li>}
        </ol><code key={cmd}>{cmd}</code></div>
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
const hasApp = (d: Demo) => picker(d) && !building(d)
/** Which app the tests belong to. With no booking feature there is nothing to test, and nothing to deploy. */
function Subject({ d, change }: { d: Demo; change: Change }) {
  if (hasApp(d)) return <p className="subject"><b>App under test</b>{d.sample ? 'Sample app, ready-made' : `Your Level 5 build, ${d.version === 'saved' ? 'version ' + latest(d) : 'not saved yet'}`}</p>
  const mine = d.version === 'old'
  return <div className="subject none"><p><b>Nothing to test yet.</b> {building(d) ? 'The app is still being built in Level 5.' : mine ? 'Level 5 is back on version 1, which has no booking feature.' : 'The booking feature has not been built.'}</p>
    {!building(d) && <div><button type="button" className="vs-main" onClick={() => change(mine ? { version: 'saved' } : { version: 'saved', sample: true })}>{mine ? `Return to version ${latest(d)}` : 'Load the sample app'}</button>
      <a href="#level-5">{mine ? 'Open Level 5' : 'Or build it in Level 5'}</a></div>}</div>
}

export function Break({ d, change }: DemoProps) {
  const t = testSlot(d), app = hasApp(d), r = duplicateTest(t, d.run === 'passed'), ran = d.run === 'failed' || d.run === 'passed', ruled = d.run === 'ruled' || d.run === 'passed'
  return <Task title={`Two buyers want Saturday, ${t}`} say={!app ? 'A test belongs to one exact version of the app. First choose the app.' : { idle: d.slot && !d.sample ? 'This is the time you chose in Level 5. Can the app take two requests at once?' : 'Can the app take two requests for one visit?', failed: 'The app accepted both. Two families will arrive at one door.', ruled: 'The rule is written. It isn’t proven until you test it again.', passed: 'Same test, new result. Keep it and run it after every change.' }[d.run]}
    why="Break it yourself before a customer does. Fix the one cause, then run the same test again.">
    {app && <Row>{d.run === 'idle' ? <Act onClick={() => change({ run: 'failed' })}>Send both requests</Act> : d.run === 'failed' ? <Act onClick={() => change({ run: 'ruled' })}>Add the booking rule</Act>
      : d.run === 'ruled' ? <Act onClick={() => change({ run: 'passed' })}>Run the same test again</Act> : <Act quiet onClick={() => change({ run: 'idle' })}>Remove the rule</Act>}</Row>}
    <Surface kind="rig" label="Booking test" state={!app ? 'wait' : d.run === 'failed' ? 'bad' : d.run === 'passed' ? 'ok' : d.run === 'ruled' ? 'wait' : undefined} say={!app ? 'No app loaded' : { idle: 'Not run yet', failed: 'Failed: 2 bookings', ruled: 'Rule added, not tested', passed: 'Passed: 1 booking' }[d.run]}>
      <Path d={d} />
      <Subject d={d} change={change} />
      {app && <>
        <div className={cx('race', d.run)} key={d.run}>{['Sara', 'Ali'].map((b, i) => <div key={b} className={cx('req', ran && (r.log[i].ok ? (d.run === 'passed' ? 'ok' : 'clash') : 'no'))}><small>Customer {'AB'[i]}</small><b>{b}</b><span>{ran ? (r.log[i].ok ? 'Accepted' : 'Blocked') : 'Sat, ' + t}</span></div>)}
          <div className="vs-slot"><span>Saturday, {t}</span><b>{ran ? r.bookings : 0}</b><span>{ran && r.bookings === 1 ? 'booking' : 'bookings'}</span></div></div>
        <dl className="verdict"><div><dt>Expected</dt><dd>1 booking</dd></div><div className={cx(ran && (r.passed ? 'ok' : 'bad'))}><dt>Actual</dt><dd>{ran ? `${r.bookings} ${r.bookings === 1 ? 'booking' : 'bookings'}` : 'Not run yet'}</dd></div></dl>
        {d.run === 'failed' && <ol className="log bad" aria-label="Failure log"><li>Sara asks for {t}. <b>Saved.</b></li><li>Ali asks for {t}. <b>Saved.</b></li><li><Mark ok={false} />Nobody checked if the time was taken.</li></ol>}
        {d.run === 'passed' && <ol className="log ok" aria-label="Test result"><li><span>Customer A, Sara</span><b>Accepted</b></li><li><span>Customer B, Ali</span><b>Conflict blocked</b></li><li><span>Total confirmed bookings</span><b>1</b></li></ol>}
        {d.run !== 'idle' && <div className={cx('rule', ruled && 'on')}><p>{ruled ? <><b>The rule, in plain words:</b> if this time is already taken, say “Choose another time”. If not, save the booking.</> : <><b>The cause:</b> the app saves every request without looking first.</>}</p>
          <pre>{ruled ? '+ if (slotTaken(house, day, time))\n+   return "Choose another time"\n  saveBooking(house, day, time)' : '  saveBooking(house, day, time)'}</pre></div>}
      </>}
    </Surface>
  </Task>
}

export function Limits({ d, change }: DemoProps) {
  const n = protections(d), over = budget.used + budget.ask
  const digits = d.phone ? d.tel.replace(/\D/g, '') : ''
  const cases: Record<typeof guards[number]['key'], [string, string, string]> = {
    privacy: ['A stranger opens /buyers', 'Sees every buyer on the list.', '403. Staff only.'],
    mask: ['A staff member opens Sara’s record', 'Full phone number and home address.', digits.length >= 4 ? `Phone ends in ${digits.slice(-2)}. Address hidden.` : 'Phone and address hidden.'],
    cap: [`${budget.used} AI credits used, ${budget.ask} more wanted`, `${over} spent. Nobody was asked.`, `Paused at the limit of ${budget.cap}.`],
    rate: ['One visitor sends 40 requests in a minute', 'All 40 answered, and paid for.', 'Slowed after 10. The rest wait.'],
  }
  return <Task title="Who can look? How much can it spend?" say="Four ways a live app gets hurt. Turn on a protection and watch its case change."
    why="Give each person only the access they need, and stop spending before it surprises you.">
    <Row label="Protection">{guards.map((g) => <Toggle key={g.key} on={d[g.key]} onClick={() => change({ [g.key]: !d[g.key] })}>{g.name}</Toggle>)}</Row>
    <Surface kind="rig" label="Security and cost check" state={n === guards.length ? 'ok' : 'bad'} say={`${n} of ${guards.length} protected`}>
      <Path d={d} />
      <ul className="guard">{guards.map((g) => { const on = d[g.key], [ask, bad, good] = cases[g.key]; return <li key={g.key} className={cx(on && 'on')}><small>{g.kind}</small><b>{ask}</b>
        {g.key === 'cap' && <div className="meter" role="img" aria-label={on ? `Stopped at ${budget.used} of ${budget.cap} credits` : `${over} credits spent, no limit`}><i style={{ width: `${((on ? budget.used : over) / 14) * 100}%` }} className={cx(!on && 'over')} /><s className={cx(on && 'on')} style={{ left: `${(budget.cap / 14) * 100}%` }} /></div>}
        <p key={String(on)}><Mark ok={on} />{on ? good : bad}</p></li> })}</ul>
    </Surface>
  </Task>
}

export function Deploy({ d, change, go }: DemoProps) {
  const ok = ready(d), app = hasApp(d)
  const visit = d.visitor
  const changeVisit = (patch: Partial<Visit>) => {
    if (visit) change({ visitor: visitChange(visit, patch) })
  }
  const list: [string, boolean, number][] = [['The booking feature is in the app', app, 0], ['One visit, one booking', app && d.run === 'passed', 0], ['Staff-only access, data hidden', d.privacy && d.mask, 1], ['Spending and usage limits', d.cap && d.rate, 1]]
  const miss = list.find((x) => !x[1])
  return <Task title={d.deployed ? 'It’s live. In the demo.' : ok ? 'Every check passed' : 'Not yet. A check is missing.'} say={d.deployed ? 'Open the address and request a visit, the way a buyer would.' : ok ? 'Now the app may go to a public address.' : 'Deploy stays locked until every check passes for this version of the app.'}
    why="A real release also needs hosting, private keys kept out of the page, and a last test on the live address.">
    <Row>{d.deployed ? <Act quiet onClick={() => change({ deployed: false })}>Take it offline</Act> : <><Act disabled={!ok} onClick={() => change({ deployed: true, live: true })}>{ok ? 'Deploy' : 'Locked'}</Act>
      {miss && <Act quiet onClick={() => go(miss[2])}>{miss[2] ? 'Turn on protection' : 'Open the booking test'}</Act>}</>}</Row>
    <Surface kind="rig" label="Release" state={d.deployed || ok ? 'ok' : 'wait'} say={d.deployed ? 'Live in the demo' : `${list.filter((x) => x[1]).length} of ${list.length} checks pass`}>
      <Path d={d} />
      <div className="split"><ul className="gates">{list.map(([t, p]) => <li key={t} className={cx(p && 'ok')}><Mark ok={p ? true : null} />{t}</li>)}</ul>
        <div className={cx('live', d.deployed && 'on')}>{d.deployed
          ? <><ol className="ship"><li>Built</li><li>Uploaded</li><li>Address ready</li></ol>
            <button type="button" className="url" aria-expanded={d.live} onClick={() => change({ live: !d.live })}><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 017 0v2M3.5 7h9v6.5h-9z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg><span>https://juniper.example</span><b>{d.live ? 'Close' : 'Open'}</b></button>
            <p>Simulated address. Nothing was really published.</p></>
          : <p>No public address yet. The live app opens here after you deploy.</p>}</div></div>
      {d.deployed && d.live && visit && <div className="liveapp">
        <p className="addr"><i aria-hidden="true" />juniper.example/{pages[visit.page].toLowerCase()}<span>Live preview, simulated</span></p>
        <Site d={{ ...d, ...visit }} change={changeVisit} page={visit.page} nav />
        {visit.booked && <div className="ask"><button type="button" className="vs-alt" onClick={() => changeVisit({ second: !visit.second })}>{visit.second ? 'Clear' : `Send a second request for ${visit.slot}`}</button>
          <span>{visit.second ? <><Mark ok />Blocked: “Choose another time.” Your rule is live.</> : 'Check that the rule came with the release.'}</span></div>}
      </div>}
    </Surface>
  </Task>
}

const found = ['Business', 'Location', 'Service', 'Availability', 'Direct answer', 'Next action']
export function Search({ d, change }: DemoProps) {
  const on = d.specific
  return <Task title="Can AI find the answer?" say={<>A buyer asks an AI assistant: <b>“Can I tour a three-bedroom home in Austin, TX this Saturday?”</b></>}
    why="Answer one real question clearly, using facts you can prove. Nobody can promise a ranking or a citation.">
    <Row>{on ? <Act quiet onClick={() => change({ specific: false })}>Show the old page</Act> : <Act onClick={() => change({ specific: true })}>Rewrite the page</Act>}</Row>
    <Surface kind="browser" label="juniper.example/viewing" state={on ? 'ok' : 'bad'} say={on ? '6 of 6 facts on the page' : '0 of 6 facts on the page'}>
      <div className="ba">
        <div className={cx('page', on && 'vs-was')}><small>Before</small><h5>Find your dream home</h5><p>We make dreams come true. Quality, trust and excellence in everything we do.</p></div>
        <div className={cx('page', !on && 'todo')} key={String(on)}><small>After</small>{on ? <><h5>Saturday tours in Austin</h5><p><mark>Juniper Realty</mark> offers tours of <mark>three-bedroom</mark> Maple House in <mark>Austin, Texas</mark> this <mark>Saturday at 11 am and 4 pm Central</mark>. <mark>Request a tour online.</mark> An agent will confirm.</p></>
          : <p>Rewrite the page to see what changes.</p>}</div>
      </div>
      <div className={cx('vs-answer', on && 'good')} key={'a' + on}><small>What an AI assistant could say, simulated</small>
        <p>{on ? 'Yes. Juniper Realty offers tours of Maple House in Austin this Saturday at 11 am and 4 pm Central. Request a time online.' : 'I couldn’t confirm a Saturday tour. The page gives no location or available times.'}</p></div>
      <ul className="facts">{found.map((t) => <li key={t}><Mark ok={on} />{t}</li>)}</ul>
    </Surface>
  </Task>
}

export function Proposal({ d, change }: DemoProps) {
  const s = scope(d), read = handoverRead(d), stale = d.handoverFor !== null && !read, tab = d.doc
  const out = ['Logo or branding', 'Advertising', ...work.filter((w) => !s.includes(w)).map((w) => w.name)].join(', ')
  return <Task title="Price the project" say={tab === 'discovery' ? 'Listen first. Then price only what was asked.' : tab === 'proposal' ? 'Change the scope. The price, the timeline and the handover follow.' : stale ? 'The scope changed after you read this. Read the revised guide.' : 'What Juniper Realty does on its own after you leave.'}
    why="Write down what is not included too. It keeps the project the size you both agreed.">
    <Row label="Scope"><Toggle on={d.sync} onClick={() => change({ sync: !d.sync })}>Calendar integration</Toggle><Toggle on={d.training} onClick={() => change({ training: !d.training })}>Staff training</Toggle></Row>
    <Surface kind="paper" label={{ discovery: 'Client call', proposal: 'Juniper Realty', handover: 'Handover guide' }[tab]} state={tab === 'handover' ? (read ? 'ok' : stale ? 'bad' : 'wait') : tab === 'discovery' && d.logo ? 'bad' : undefined}
      say={tab === 'discovery' ? (d.logo ? 'Not said on the call' : heardRight(d) ? '2 needs heard' : 'Tick what was said') : tab === 'proposal' ? `${usd(fee(d))} USD · Example` : read ? 'Read for this scope' : stale ? 'Scope changed, read again' : `${s.length} ${s.length === 1 ? 'step' : 'steps'} to read`}>
      <div className="tabs" role="group" aria-label="Document">{(['discovery', 'proposal', 'handover'] as const).map((k) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => change({ doc: k })}>{{ discovery: 'Discovery', proposal: 'Proposal', handover: 'Handover' }[k]}{k === 'handover' && stale && <i aria-label=", revised" />}</button>)}</div>
      {tab === 'discovery' && <div className="vs-call" key="d"><p className="them">“Buyers message us after hours. We lose track of tours. Can you help?”<cite>Juniper Realty, on a call</cite></p>
        <p>What did the client ask for?</p>
        <div className="heard" role="group" aria-label="What the client said">{heard.map((h) => <button key={h.key} type="button" className="vs-pick" aria-pressed={d[h.key]} onClick={() => change({ [h.key]: !d[h.key] })}><i aria-hidden="true" />{h.text}</button>)}</div>
        <p className="call-say" role="status">{d.logo ? <><Mark ok={false} />Nobody mentioned a logo. Price only what was asked.</> : heardRight(d) ? <><Mark ok />Two needs, both about lost visits. That is the scope.</> : 'Tick only what was said.'}</p>
        {heardRight(d) && <button type="button" className="site-btn" onClick={() => change({ doc: 'proposal' })}>Write the proposal</button>}</div>}
      {tab === 'proposal' && <div className="offer" key="p">
        <h5>Need</h5><p>Buyers ask at night, and staff lose track of requests.</p>
        <h5>Scope of work</h5>
        <ul>{work.map((w) => { const on = s.includes(w); return <li key={w.key} className={cx(!on && 'off')}><span>{w.name}{w.key !== 'site' && <small> Optional extra</small>}</span><b>{on ? usd(w.fee) : 'Not included'}</b></li> })}</ul>
        <p className="total"><span>Example total</span><b key={fee(d)}>{usd(fee(d))}</b></p>
        <dl className="terms">
          <div><dt>AI services</dt><dd>An AI property inquiry assistant that answers from approved listing information, asks the buyer for a day and time, takes viewing requests, notifies staff and sends a follow-up.</dd></div>
          <div><dt>Ordinary app features</dt><dd>Four pages, the Saturday time picker and the staff request inbox. No AI is needed for these.</dd></div>
          <div><dt>Deliverables</dt><dd>{s.map((w) => w.gives).join('. ')}.</dd></div>
          <div><dt>Not included</dt><dd>{out}.</dd></div>
          <div><dt>Example timeline</dt><dd>{days(d)} working days, then one week of fixes.</dd></div>
          <div><dt>Hosting and AI usage</dt><dd>Paid by Juniper Realty to the providers each month, by use. Not part of this fee.</dd></div>
          <div><dt>Handover</dt><dd>A written guide{d.training ? ', one training session' : ''} and every login, in the client’s own accounts.</dd></div>
          <div><dt>After launch</dt><dd>Ongoing maintenance is optional and quoted separately as a monthly retainer.</dd></div>
        </dl>
        <p className="vs-fine">Illustrative project prices for this demo. They are not the course fee.</p></div>}
      {tab === 'handover' && <div className="hand" key={'h' + scopeKey(d)}>
        <ol className="guide">{s.map((w) => <li key={w.key}><b>{w.name}</b>{w.guide}</li>)}</ol>
        <dl className="terms"><div><dt>You, for one week</dt><dd>Fix anything in the agreed scope that does not work.</dd></div><div><dt>Juniper Realty, from day one</dt><dd>Approves every visit and pays its own hosting.</dd></div></dl>
        {!heardRight(d) ? <button type="button" className="site-btn" onClick={() => change({ doc: 'discovery' })}>Confirm the client’s needs first</button>
          : read ? <p className="call-say"><Mark ok />Read for this scope. Change the scope and it must be read again.</p>
          : <button type="button" className="site-btn" onClick={() => change({ handoverFor: scopeKey(d) })}>{stale ? 'I have read the revised guide' : 'I have read this guide'}</button>}</div>}
    </Surface>
  </Task>
}
