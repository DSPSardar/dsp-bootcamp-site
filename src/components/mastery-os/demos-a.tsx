'use client'
// Modules 01 to 08: choose the job, ground it, approve it, connect it.
import { agencies, average, checks, filter, jd, jobs } from './agency'
import { Act, cx, Mark, Row, Surface, Task, Toggle, type DemoProps } from './demo-kit'

export function Job({ d, change }: DemoProps) {
  const j = d.job && jobs[d.job], avg = j ? average(j.scores) : null
  return <Task title="“Can I see the house on Saturday?”" say="Sara messages Cedar Homes. Which job would you give an AI Employee?"
    why={d.job === 'broad' ? 'You can’t say what goes in or what should come out. Try the smaller job.' : 'The Agent Idea Filter asks five questions. An average of 4 or more is worth building.'}>
    <Row label="Choose a job">{(['broad', 'clear'] as const).map((k) => <Toggle key={k} one on={d.job === k} onClick={() => change({ job: k })}>{jobs[k].name}</Toggle>)}</Row>
    <Surface kind="paper" label="Agent Idea Filter" state={j ? (d.job === 'clear' ? 'ok' : 'bad') : undefined}
      say={avg ? `${avg} of 5, ${d.job === 'clear' ? 'worth building' : 'too vague'}` : 'Choose a job'}>
      <ul className="scores">{filter.map((q, i) => <li key={q}><span>{q}</span>
        <span className="dots" role="img" aria-label={j ? `${j.scores[i]} of 5` : 'Not scored'}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={cx(!!j && n <= j.scores[i] && 'on')} />)}</span></li>)}</ul>
    </Surface>
  </Task>
}

export function Brief({ d, change }: DemoProps) {
  return <Task title="What if Sara forgets the date?" say={d.brief ? 'All seven parts are written. Same three messages, tested again.' : 'Your instruction is one line: “Help people book a visit.”'}
    why="Test the same three messages before and after. The AI Employee must never invent a booking.">
    <Row>{d.brief ? <Act quiet onClick={() => change({ brief: false })}>Go back to one line</Act> : <Act onClick={() => change({ brief: true })}>Write all 7 parts and retest</Act>}</Row>
    <Surface kind="paper" label="Job Description" state={d.brief ? 'ok' : 'bad'} say={d.brief ? '3 of 3 tests pass' : '0 of 3 tests pass'}>
      <div className="split">
        <dl className="jd">{jd.map(([k, v], i) => <div key={k} className={cx(d.brief || k === 'Goal' ? 'has' : 'gap')} style={{ '--i': i } as React.CSSProperties}><dt>{k}</dt>
          <dd>{d.brief ? v : k === 'Goal' ? 'Help people book a visit' : 'Missing'}</dd></div>)}</dl>
        <ul className="tests">{checks.map((c) => <li key={c.ask}><q>{c.ask}</q><span key={String(d.brief)}><Mark ok={d.brief} />{d.brief ? c.v2 : c.v1}</span></li>)}</ul>
      </div>
    </Surface>
  </Task>
}

export function Files({ d, change }: DemoProps) {
  const n = Number(d.listing) + Number(d.hours)
  return <Task title="Where does each answer come from?" say="Attach a file to the Claude Project. Sara’s answers change with it."
    why="A grounded answer names its source. With no source, the right answer is “I don’t know yet”.">
    <Row label="Project files"><Toggle on={d.listing} onClick={() => change({ listing: !d.listing })}>Listing.pdf</Toggle><Toggle on={d.hours} onClick={() => change({ hours: !d.hours })}>Hours.csv</Toggle></Row>
    <Surface kind="chat" label="Claude Project" state={n === 2 ? 'ok' : 'wait'} say={`${n} of 2 have a source`}>
      <p className="me">Does the Corner house have a courtyard?</p>
      <p className="ai" key={'l' + d.listing}>{d.listing ? 'Yes. It has three bedrooms and a courtyard.' : 'I don’t know yet. I’ll ask the office.'}<cite className={cx(!d.listing && 'none')}>{d.listing ? 'From Listing.pdf' : 'No source'}</cite></p>
      <p className="me">When can I visit on Saturday?</p>
      <p className="ai" key={'h' + d.hours}>{d.hours ? '11 am or 4 pm.' : 'I don’t know yet. I’ll ask the office.'}<cite className={cx(!d.hours && 'none')}>{d.hours ? 'From Hours.csv' : 'No source'}</cite></p>
    </Surface>
  </Task>
}

export function Memory({ d, change }: DemoProps) {
  const two = d.session === 2
  return <Task title="What survives a new chat?" say={two ? 'It’s a new chat. Someone else has taken 11 am since.' : 'Sara says: “I prefer afternoons.”'}
    why="Save a preference, with permission. Look up open times again every time, because they change.">
    <Row>{two ? <Act quiet onClick={() => change({ session: 1 })}>Back to the first chat</Act> : <>
      <Toggle on={d.saved} onClick={() => change({ saved: !d.saved })}>Remember it</Toggle>
      <Act onClick={() => change({ session: 2 })}>Start a new chat</Act></>}</Row>
    <Surface kind="chat" label={two ? 'Chat 2, the next day' : 'Chat 1'} state={two ? (d.saved ? 'ok' : 'bad') : undefined} say={two ? (d.saved ? 'Sara is remembered' : 'Sara is forgotten') : d.saved ? 'Saved with permission' : 'Only in this chat'}>
      <div className="stores">
        <div><b>Memory</b><span key={String(d.saved)} className={cx(!d.saved && 'none')}>{d.saved ? 'Prefers afternoons' : 'Empty'}</span></div>
        <div><b>Open now</b><span><s className={cx(!two && 'open')}>11 am</s><em>4 pm</em></span></div>
      </div>
      <p className="me">{two ? 'Which times are open on Saturday?' : 'I prefer afternoons.'}</p>
      <p className="ai" key={d.session + String(d.saved)}>{two ? (d.saved ? 'You prefer afternoons, and 4 pm is still open.' : '4 pm is open. Do you prefer mornings or afternoons?') : 'Then 4 pm on Saturday would suit you.'}</p>
    </Surface>
  </Task>
}

export function Approval({ d, change }: DemoProps) {
  return <Task title="Nothing goes out until you say so" say={d.draft === 'back' ? 'Your note: “Add the address.” The reply was not sent.' : d.draftNo === 2 && d.draft === 'waiting' ? 'The second draft has the address you asked for.' : d.draft === 'approved' ? 'You approved it. The 9 am run may use it.' : 'Your AI Employee has written a reply to Sara. You decide.'}
    why="A person approves every message that leaves the business. Sending it back is a normal part of the work.">
    <Row>{d.draft === 'waiting' ? <><Act onClick={() => change({ draft: 'approved' })}>Approve</Act><Act quiet onClick={() => change({ draft: 'back' })}>Send it back</Act></>
      : d.draft === 'back' ? <Act onClick={() => change({ draft: 'waiting', draftNo: 2 })}>See the new draft</Act>
        : <Act quiet onClick={() => change({ draft: 'waiting', draftNo: 1 })}>Undo and start again</Act>}</Row>
    <Surface kind="paper" label={`Reply, draft ${d.draftNo}`} state={d.draft === 'approved' ? 'ok' : d.draft === 'back' ? 'bad' : 'wait'} say={{ waiting: 'Waiting for you', approved: 'Approved by you', back: 'Not sent' }[d.draft]}>
      <div className={cx('letter', d.draft)}><p>Hello Sara,</p><p>The Corner house is open on Saturday at 4 pm. Shall I request that time for you?</p>
        <p className={cx('added', d.draftNo === 2 && 'on')}>{d.draftNo === 2 ? 'The address is 12 Garden Street, Lahore.' : d.draft === 'back' ? 'Missing: the address' : '\u00a0'}</p><p>Cedar Homes</p>
        {d.draft !== 'waiting' && <span className="seal" aria-hidden="true">{d.draft === 'approved' ? 'Approved' : 'Sent back'}</span>}</div>
    </Surface>
  </Task>
}

export function Schedule({ d, change, go }: DemoProps) {
  const ok = d.draft === 'approved', row = d.nine && ok
  return <Task title="At 9 am, the work runs itself" say={d.nine ? (ok ? 'The run used your approval and left one row.' : 'The run found nothing approved, so it did nothing.') : ok ? 'You approved Sara’s reply. Move the clock.' : 'You haven’t approved a reply. Move the clock anyway.'}
    why="A schedule starts the work. Your approval decides what it may do. Every run leaves a record you can check.">
    <Row>{d.nine ? <Act quiet onClick={() => change({ nine: false })}>Back to 8:40 am</Act> : <Act onClick={() => change({ nine: true })}>Move the clock to 9 am</Act>}
      {!ok && <Act quiet onClick={() => go(0)}>Approve the reply</Act>}</Row>
    <Surface kind="sheet" label="Viewings sheet" state={d.nine ? (ok ? 'ok' : 'wait') : undefined} say={d.nine ? (ok ? '1 row written' : 'Nothing written') : 'Next run at 9:00 am'}>
      <div className="clock"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" />{[...Array(12)].map((_, i) => <path key={i} d="M40 8v5" transform={`rotate(${i * 30} 40 40)`} />)}
        <path className="hour" d="M40 40V22" style={{ transform: `rotate(${d.nine ? 270 : 260}deg)` }} /><path className="min" d="M40 40V13" style={{ transform: `rotate(${d.nine ? 360 : 240}deg)` }} /></svg><b>{d.nine ? '9:00 am' : '8:40 am'}</b></div>
      <table><thead><tr><th scope="col">Run</th><th scope="col">Buyer</th><th scope="col">Visit</th><th scope="col">Status</th></tr></thead>
        <tbody><tr className={cx(row && 'new')}><td>{row ? '9:00' : '\u00a0'}</td><td>{row && 'Sara'}</td><td>{row && 'Sat, 4 pm'}</td><td>{row && 'Approved'}</td></tr>
          <tr aria-hidden="true"><td>{'\u00a0'}</td><td /><td /><td /></tr></tbody></table>
    </Surface>
  </Task>
}

const hours = ['10 am', '11 am', '2 pm', '4 pm']
function Calendar({ open, seen }: { open: readonly string[]; seen?: boolean }) {
  return <ol className="cal" aria-label="Saturday">{hours.map((h) => { const o = open.includes(h); return <li key={h} className={cx(o ? 'open' : 'busy', o && seen && 'match')}><span>{h}</span><b>{o ? 'Open' : 'Busy'}</b></li> })}</ol>
}
export function Mcp({ d, change }: DemoProps) {
  return <Task title="Give AI one tool: the calendar" say="MCP is the standard way to plug a tool into AI. The AI asks, the tool answers."
    why="Check it like this in real life too: compare the tool’s answer with the calendar itself.">
    <Row>{d.lookup ? <Act quiet onClick={() => change({ lookup: false })}>Clear and run again</Act> : <Act onClick={() => change({ lookup: true })}>Run check_calendar</Act>}</Row>
    <Surface kind="code" label="MCP tool" state={d.lookup ? 'ok' : undefined} say={d.lookup ? 'Matches the calendar' : 'Ready to run'}>
      <div className="split">
        <div className="wire"><pre><b>AI asks</b>{'check_calendar(\n  client: "cedar",\n  day: "Saturday"\n)'}</pre>
          <pre className={cx('back', d.lookup && 'on')}><b>Tool answers</b>{d.lookup ? 'open: [\n  "11 am",\n  "4 pm"\n]' : 'Not run yet\n\n\n\u00a0'}</pre></div>
        <Calendar open={agencies[0].open} seen={d.lookup} />
      </div>
    </Surface>
  </Task>
}

export function Clients({ d, change }: DemoProps) {
  const a = agencies[d.agency], other = agencies[d.agency ? 0 : 1]
  return <Task title="One system, two businesses" say="Switch client. The code stays the same. The data never mixes."
    why="Build it once, then set it up for each client. That is how one project becomes a service.">
    <Row label="Client">{agencies.map((x, i) => <Toggle key={x.name} one on={d.agency === i} onClick={() => change({ agency: i })}>{x.name}</Toggle>)}</Row>
    <Surface kind="code" label={a.name} state={d.cross ? 'ok' : undefined} say={d.cross ? `${other.buyer}’s record stayed private` : 'Only this client’s data'}>
      <p className="shared"><b>Shared by both</b> Code, tools, tests</p>
      <div className="split tenant" key={a.name}><Calendar open={a.open} />
        <dl><div><dt>Home</dt><dd>{a.home}</dd></div><div><dt>Customer</dt><dd>{a.buyer}</dd></div><div><dt>Record</dt><dd>{a.record}</dd></div></dl></div>
      <div className="ask"><button type="button" className="vs-alt" onClick={() => change({ cross: !d.cross })}>{d.cross ? 'Clear' : `Ask for ${other.buyer}’s record`}</button>
        <span>{d.cross ? <><Mark ok={false} />Refused. {other.buyer} belongs to {other.name}.</> : `${other.buyer} is ${other.name}’s customer.`}</span></div>
    </Surface>
  </Task>
}
