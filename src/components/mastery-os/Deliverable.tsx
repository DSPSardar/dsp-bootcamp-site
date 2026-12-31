'use client'
// The simulator's outputs, each drawn as the thing it would really be: a post,
// a chat, a week, a day, a document, a page you can use. Words come from
// os-simulator.ts; nothing here sends, saves or calls anything.
import { useId, useState, type ReactNode } from 'react'
import type { Sheet } from '@/content/mastery/os-simulator'

type Of<K extends Sheet['kind']> = Extract<Sheet, { kind: K }>
const Shell = ({ bar, children, kind }: { bar: ReactNode; children: ReactNode; kind: string }) => (
  <div className={`dv dv-${kind}`}><div className="dv-bar">{bar}</div>{children}</div>
)

/** One drawing per business, in the site's own colours, so no stock photo pretends to be a client's. */
export function Art({ biz }: { biz: string }) {
  const sky = useId()
  return (
    <svg viewBox="0 0 360 190" aria-hidden="true" className="dv-art" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15355A" /><stop offset=".62" stopColor="#B0522F" /><stop offset="1" stopColor="#E5A488" /></linearGradient>
      </defs>
      <rect width="360" height="190" fill={`url(#${sky})`} />
      {biz === 'property' && <>
        <circle cx="292" cy="96" r="24" fill="#FAF8F5" opacity=".9" />
        <path d="M0 150c60-16 130-14 190-6s120 6 170-4v50H0z" fill="#0E2A47" />
        <path d="M70 152V92h96v60zM166 152v-44h70v44z" fill="#FAF8F5" /><path d="M60 92h116v-9H60zM162 108h84v-8h-84z" fill="#17204A" />
        <path d="M84 106h26v20H84zM126 106h26v20h-26zM182 120h38v14h-38z" fill="#E5A488" /><path d="M106 132h22v20h-22z" fill="#9E4526" />
        <path d="M268 152v-26" stroke="#0B1F36" strokeWidth="4" /><circle cx="268" cy="116" r="18" fill="#17204A" /><path d="M34 154v-20" stroke="#0B1F36" strokeWidth="4" /><circle cx="34" cy="126" r="14" fill="#17204A" />
      </>}
      {biz === 'clinic' && <>
        <path d="M0 158h360v32H0z" fill="#0E2A47" /><path d="M64 158V62h232v96z" fill="#FAF8F5" /><path d="M64 62h232v18H64z" fill="#17204A" />
        <path d="M156 158v-46h48v46z" fill="#15355A" /><path d="M180 112v46" stroke="#FAF8F5" strokeWidth="2" /><path d="M84 98h50v28H84zM226 98h50v28h-50z" fill="#E5A488" />
        <circle cx="180" cy="94" r="12" fill="#B0522F" /><path d="M180 87v14M173 94h14" stroke="#fff" strokeWidth="3.4" /><path d="M150 112h60" stroke="#B0522F" strokeWidth="4" />
      </>}
      {biz === 'tuition' && <>
        <path d="M0 152h360v38H0z" fill="#0E2A47" /><g transform="translate(40 48) scale(.78)"><path d="M58 28h190v98H58z" fill="#17204A" stroke="#FAF8F5" strokeWidth="5" />
        <path d="M78 108c26-70 52-70 78 0" fill="none" stroke="#E5A488" strokeWidth="3" /><path d="M78 108h150M78 48v60" stroke="#FAF8F5" strokeWidth="1.6" opacity=".6" /><path d="M176 54h48M176 68h34M176 82h42" stroke="#FAF8F5" strokeWidth="3" opacity=".75" /></g>
        <circle cx="290" cy="82" r="15" fill="#FAF8F5" /><path d="M264 152c0-34 10-50 26-50s26 16 26 50z" fill="#9E4526" /><path d="M268 118l-26-16" stroke="#9E4526" strokeWidth="9" strokeLinecap="round" />
        {[88, 148, 208].map((x) => <g key={x}><circle cx={x} cy="146" r="13" fill="#0B1F36" /><path d={`M${x - 24} 190c0-22 9-31 24-31s24 9 24 31z`} fill="#0B1F36" /></g>)}
      </>}
    </svg>
  )
}

const Post = ({ s, biz, bizName }: { s: Of<'ad'>; biz: string; bizName: string }) => (
  <Shell kind="ad" bar={<><i className="dv-av">{bizName[0]}</i><span><b>[Your {bizName.toLowerCase()}]</b><small>Facebook and Instagram · example</small></span><i className="dv-dots" aria-hidden="true">···</i></>}>
    <p className="dv-body">{s.body}</p>
    <div className="dv-pic"><Art biz={biz} /><p>{s.headline}</p></div>
    <div className="dv-cta"><span>{bizName}</span><b>{s.button}</b></div>
  </Shell>
)

const aside = (t: string) => /^\(.*\)$/.test(t)
const Chat = ({ s }: { s: Of<'chat'> }) => (
  <Shell kind="chat" bar={<><i className="dv-av">C</i><span><b>[Customer]</b><small>WhatsApp preview · example</small></span></>}>
    <div className="dv-thread">
      {aside(s.them) ? <p className="sys">{s.them.slice(1, -1)}</p> : <p className="them">{s.them}</p>}
      <p className="us" lang={s.lang}>{s.us}<small>Draft, not sent</small></p>
    </div>
    <div className="dv-type" aria-hidden="true"><span>Waiting for your yes</span><i>➤</i></div>
  </Shell>
)
const Review = ({ s }: { s: Of<'chat'> }) => (
  <Shell kind="review" bar={<><i className="dv-av">P</i><span><b>[Patient]</b><small>Public review · example</small></span><span className="stars" role="img" aria-label="Two stars out of five">★★<i>★★★</i></span></>}>
    <p className="dv-quote">{s.them}</p>
    <div className="dv-reply"><b>Reply from the owner</b><p lang={s.lang}>{s.us}</p><small>Draft, not published</small></div>
  </Shell>
)

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
function Plan({ s }: { s: Of<'plan'> }) {
  const [on, setOn] = useState(0)
  const slides = s.rows.every(([k]) => /^\d$/.test(k)), week = s.rows.every(([k]) => DAYS.includes(k))
  if (slides) return (
    <Shell kind="slides" bar={<><b>Slide deck</b><small>{on + 1} of {s.rows.length}</small></>}>
      <p className="dv-slide" aria-live="polite"><i>{s.rows[on][0]}</i>{s.rows[on][1]}</p>
      <ol>{s.rows.map(([n, t], i) => <li key={n}><button type="button" aria-pressed={on === i} onClick={() => setOn(i)}><span className="sr">Slide {n}: </span>{t}</button></li>)}</ol>
    </Shell>
  )
  const span = (k: string) => k.match(/\d+/g)!.map(Number)
  return (
    <Shell kind="plan" bar={<><b>Content calendar</b><small>{week ? 'This week' : 'Two weeks'}</small></>}>
      {week
        ? <div className="dv-week" aria-hidden="true">{DAYS.map((d) => <i key={d} data-on={s.rows.some(([k]) => k === d) || undefined}>{d[0]}</i>)}</div>
        : <div className="dv-span" aria-hidden="true">{s.rows.map(([k], i) => { const [a, b] = span(k); return <i key={k} style={{ gridColumn: `${a}/${b + 1}`, gridRow: i + 1 }}>{a}–{b}</i> })}</div>}
      <dl>{s.rows.map(([k, t]) => { const [a, b] = t.includes(': ') ? [t.slice(0, t.indexOf(': ')), t.slice(t.indexOf(': ') + 2)] : ['', t]; return <div key={k}><dt>{k}</dt><dd>{a && <em>{a}</em>}{b}</dd></div> })}</dl>
    </Shell>
  )
}

const Day = ({ s }: { s: Of<'schedule'> }) => (
  <Shell kind="day" bar={<><b>Day view</b><small>Example times</small></>}>
    <dl>{s.rows.map(([k, t]) => <div key={k} data-free={/^(open|kept free|travel)/i.test(t) || undefined}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
  </Shell>
)

const Paper = ({ s }: { s: Of<'proposal'> }) => (
  <Shell kind="paper" bar={<><b>[Your letterhead]</b><small>Page 1 of 1</small></>}>
    <h4>{s.title}</h4>
    <dl>{s.rows.map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
    <p className="dv-sign"><span>For the school</span><span>For you</span></p>
  </Shell>
)

/** The page works: pick a time, press the button, and it answers as an example. */
function Site({ s, biz }: { s: Of<'site'>; biz: string }) {
  const [slot, setSlot] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  return (
    <Shell kind="site" bar={<><i className="dv-lights" aria-hidden="true" /><span className="dv-url">{s.url}</span></>}>
      <div className="dv-page">
        <p className="dv-nav"><b>{s.brand}</b><span>{s.nav.join('   ')}</span></p>
        <div className="dv-pic"><Art biz={biz} /><p>{s.headline}</p></div>
        <dl>{s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {done ? <p className="dv-done" role="status">{s.done}</p> : <>
          <div className="dv-slots" role="group" aria-label={s.pick}>{s.slots.map((t, i) => <button type="button" key={t} aria-pressed={slot === i} onClick={() => setSlot(i)}>{t}</button>)}</div>
          <button type="button" className="dv-go" onClick={() => (slot === null ? setSlot(0) : setDone(true))}>{slot === null ? s.pick : `${s.button}, ${s.slots[slot]}`}</button>
        </>}
      </div>
    </Shell>
  )
}

export default function Deliverable({ sheet: s, by, approved, biz, bizName }: { sheet: Sheet; by: string; approved: boolean; biz: string; bizName: string }) {
  const note = 'note' in s ? s.note : undefined
  return (
    <article className="sheet" data-approved={approved || undefined}>
      <header><h3>{s.title}</h3><p>Draft by {by}</p></header>
      {s.kind === 'ad' && <Post s={s} biz={biz} bizName={bizName} />}
      {s.kind === 'chat' && (s.channel === 'review' ? <Review s={s} /> : <Chat s={s} />)}
      {s.kind === 'plan' && <Plan s={s} />}
      {s.kind === 'schedule' && <Day s={s} />}
      {s.kind === 'proposal' && <Paper s={s} />}
      {s.kind === 'site' && <Site s={s} biz={biz} />}
      {note && <p className="note">{note}</p>}
      {approved && <p className="stamp">Approved by you</p>}
    </article>
  )
}
