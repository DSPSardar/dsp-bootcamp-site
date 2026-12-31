// The supplied 3D artwork, cut into layers so it shows what the visitor has done:
// the stamp comes down on approval, the house rises out of the phone when the
// feature is built and drops back when v1 is restored, the shield lights up when
// the checks pass. Decorative; the same facts are always written in the demo.
import { finished, picker, ready, fee, pkr, jobs, average, type Demo } from './agency'

const src = (f: string) => `/mastery/os/levels/${f}.webp`
function Layer({ f, c }: { f: string; c?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src(f)} className={c} alt="" width={443} height={443} loading="lazy" decoding="async" fetchPriority="low" draggable={false} />
}
export function LevelArt({ n, d, small }: { n: number; d: Demo; small?: boolean }) {
  const done = finished(d)
  const passed = Number(d.run === 'passed') + Number(d.privacy) + Number(d.cap)
  let body, tag = ''
  switch (n) {
    case 1:
      body = <Layer f="1" />
      tag = d.brief ? 'Job Description: 7 of 7 parts' : d.job ? `Idea score ${average(jobs[d.job].scores)} of 5` : 'One message arrives'
      break
    case 2:
      body = <Layer f="2" c={d.listing || d.hours ? '' : 'dim'} />
      tag = `${Number(d.listing) + Number(d.hours)} of 2 files${d.saved ? ', 1 memory' : ''}`
      break
    case 3:
      body = <><Layer f="3-blank" c="card" /><Layer f="3-card" c="card ink" /><Layer f="3-stamp" c="press" /></>
      tag = { waiting: 'Waiting for you', approved: 'Approved by you', back: 'Sent back' }[d.draft]
      break
    case 4:
      body = <><Layer f="4" c="half left" /><Layer f="4" c="half right" /></>
      tag = d.agency ? 'Routed to Tower Realty' : 'Routed to Cedar Homes'
      break
    case 5:
      body = <><Layer f="5-phone" /><Layer f="5-house" c="house" /><Layer f="5-slots" c="slots" /></>
      tag = picker(d) ? (d.slot ? `Saturday, ${d.slot}` : 'Time picker added') : d.version === 'old' ? 'Back to version 1' : 'Nothing built yet'
      break
    case 6:
      body = <><Layer f="6-server" /><Layer f="6-shield" c="shield" /></>
      tag = d.deployed ? 'Live in the demo' : ready(d) ? 'Ready to deploy' : d.run === 'failed' ? 'Two bookings, one visit' : `${passed} of 3 checks pass`
      break
    case 7:
      body = <Layer f="7" c={d.specific ? '' : 'dim'} />
      tag = `${pkr(fee(d))}, example price`
      break
  }
  return <div className="vs-art" aria-hidden="true" data-n={n} data-done={done[n - 1]} data-draft={d.draft} data-agency={d.agency}
    data-built={picker(d)} data-slot={d.slot ?? ''} data-safe={ready(d)} style={{ '--safe': passed / 3 } as React.CSSProperties}>
    <div className="vs-layers">{body}</div>{!small && <span className="vs-chip" key={tag}>{tag}</span>}
  </div>
}
export function HouseArt({ share }: { share: number }) {
  return <div className="vs-art vs-home" aria-hidden="true" data-done={share === 1} style={{ '--built': share } as React.CSSProperties}>
    <div className="vs-layers"><Layer f="8" c="plan" /><Layer f="8" c="solid" /></div>
  </div>
}
