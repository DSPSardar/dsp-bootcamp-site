'use client'
// These transparent layers mirror the demo state. The demo also explains each change in text.
import { agencies, average, fee, finished, jobs, latest, picker, building, protections, ready, heardRight, usd, type Demo } from './agency'

const src = (f: string) => `/mastery/os/levels/${f}.webp`
function Layer({ f, c }: { f: string; c?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src(f)} className={c} alt="" width={443} height={443} loading="lazy" decoding="async" fetchPriority="low" draggable={false} />
}
export function LevelArt({ n, d, small }: { n: number; d: Demo; small?: boolean }) {
  const done = finished(d)[n - 1]
  const passed = Number(d.run === 'passed') + protections(d)
  const tag = [
    d.brief ? 'Job Description: 7 of 7 parts' : d.job ? `Idea score ${average(jobs[d.job].scores)} of 5` : 'One message arrives',
    `${Number(d.listing) + Number(d.hours)} of 2 files${d.saved ? ', 1 memory' : ''}`,
    { waiting: 'Waiting for you', approved: d.nine ? 'Approved, 1 row written' : 'Approved by you', back: 'Sent back' }[d.draft],
    d.cross ? 'Refused: not this client' : d.agency ? 'Routed to ' + agencies[d.agency].name : d.lookup ? 'Tool receipt returned' : 'A request arrives',
    building(d) ? `Building, step ${d.build + 1} of 6` : picker(d) ? (d.version === 'saved' ? `Version ${latest(d)} saved` : 'Built, not saved yet') : d.version === 'old' ? 'Back to version 1' : 'Nothing built yet',
    d.deployed ? 'Live in the demo' : ready(d) ? 'Ready to deploy' : d.run === 'failed' ? 'Two bookings, one visit' : `${passed} of 5 checks pass`,
    `${usd(fee(d))}, example price`,
  ][n - 1]
  let body
  switch (n) {
    case 1:
      body = <Layer f="1" />
      break
    case 2:
      body = <Layer f="2" c={d.listing || d.hours ? '' : 'vs-waiting'} />
      break
    case 3:
      body = <><Layer f="3-blank" c="vs-card" /><Layer f="3-card" c="vs-card vs-ink" /><Layer f="3-stamp" c="vs-press" /></>
      break
    case 4:
      body = <><Layer f="4" c="vs-left" /><Layer f="4" c="vs-right" /></>
      break
    case 5:
      body = <><Layer f="5-phone" /><Layer f="5-house" c="vs-house" /><Layer f="5-slots" c="vs-slots" /></>
      break
    case 6:
      body = <><Layer f="6-server" /><Layer f="6-shield" c="vs-shield vs-base" /><Layer f="6-shield" c="vs-shield vs-fill" /></>
      break
    case 7:
      body = <Layer f="7" c={d.specific || heardRight(d) || d.doc !== 'discovery' ? '' : 'vs-waiting'} />
      break
  }
  return <div className={small ? 'vs-art small' : 'vs-art'} aria-hidden="true" data-n={n} data-done={done}
    data-draft={d.draft} data-agency={d.agency} data-built={picker(d) || d.build >= 2} data-slots={picker(d) || d.build >= 3}
    data-safe={ready(d)} style={{ '--safe': passed / 5 } as React.CSSProperties}>
    <div className="vs-layers">{body}</div>
    {!small && <span className="vs-chip" key={tag}>{tag}</span>}
  </div>
}
export function HouseArt({ count }: { count: number }) {
  return <div className="vs-art vs-home" aria-hidden="true" data-done={count === 7} style={{ '--built': count / 7 } as React.CSSProperties}>
    <div className="vs-layers"><Layer f="8" c="vs-plan" /><Layer f="8" c="vs-solid" /></div>
  </div>
}
