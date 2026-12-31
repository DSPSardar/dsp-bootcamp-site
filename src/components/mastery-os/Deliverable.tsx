'use client'
// The simulator's outputs, each drawn as the thing it would really be: a poster,
// a listing page, a content calendar, a conversation, an email, a day, a proposal,
// a slide deck. Each example business has its own look (deliverables.css). Words
// and pictures come from os-simulator.ts; nothing here sends, saves or calls anything.
import { useState, type ReactNode } from 'react'
import type { Business, Sheet } from '@/content/mastery/os-simulator'
import './deliverables.css'

type Of<K extends Sheet['kind']> = Extract<Sheet, { kind: K }>
type Biz = Pick<Business, 'id' | 'brand' | 'where'>

/** Each fictional brand's own mark. */
export function Mark({ biz }: { biz: Biz['id'] }) {
  if (biz === 'property') return <svg className="dv-mark" viewBox="0 0 40 24" aria-hidden="true"><path d="M3 20C13 18 26 13 37 4M10 19c-1-4 1-7 4-9M17 17c-1-4 0-7 3-9M24 13c-1-3 0-6 2-8M12 18c3 2 6 2 9 0M19 15c3 1 6 0 8-2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
  if (biz === 'clinic') return <svg className="dv-mark" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="currentColor" /><path d="M12 5v3M8.5 10h7l1.4 8H7.1zM12 12.2v3.6M10.2 14h3.6" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
  return <svg className="dv-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#f6b93b" /><path d="M12 6.5v11M6.5 12h11" stroke="#18214f" strokeWidth="2.6" strokeLinecap="round" /></svg>
}
const Brand = ({ biz }: { biz: Biz }) => <span className="dv-brand"><Mark biz={biz.id} /><b>{biz.brand}</b></span>
const Shell = ({ bar, children, kind }: { bar?: ReactNode; children: ReactNode; kind: string }) => (
  <div className={`dv dv-${kind}`}>{bar && <div className="dv-bar">{bar}</div>}{children}</div>
)
const Check = () => <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" /><path d="M5.6 10.4l2.9 2.9 5.9-6.3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>

/** A finished poster. The whole picture always shows; a tap opens it full screen. */
function Poster({ s, biz, zoom }: { s: Of<'ad'>; biz: Biz; zoom?: () => void }) {
  // eslint-disable-next-line @next/next/no-img-element
  const image = <img className="dv-photo" src={s.poster} width={s.size[0]} height={s.size[1]} alt={s.alt} decoding="async" />
  return <div className="dv dv-poster">
    {zoom ? <button type="button" className="dv-open" onClick={zoom}>{image}<span className="sr">Open the poster full screen</span></button> : image}
    <div className="dv-caption">
      <small>{s.where} · post caption</small>
      <p><b>{biz.brand}</b> {s.body}</p>
      <a href={s.poster} download={s.file}>Download poster <span aria-hidden="true">↓</span></a>
    </div>
  </div>
}

/** The page works: pick a time, press the button, and it answers as an example. */
function Site({ s, biz }: { s: Of<'site'>; biz: Biz }) {
  const [slot, setSlot] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  return (
    <Shell kind="site" bar={<><i className="dv-lights" aria-hidden="true" /><span className="dv-url">{s.url}</span></>}>
      <div className="dv-page">
        <div className="dv-mast"><Brand biz={biz} /><span aria-hidden="true">{s.nav.join('   ')}</span></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="dv-photo" src={s.img} width={1600} height={900} alt={s.alt} decoding="async" />
        <div className="dv-title"><strong>{s.name}</strong><span>{s.sub}</span></div>
        <dl className="dv-facts">{s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {done && slot !== null ? <div className="dv-done" role="status"><Check /><p><b>Request received: {s.slots[slot]}</b>{s.done}</p><button type="button" onClick={() => setDone(false)}>Change</button></div> : <>
          <div className="dv-slots" role="group" aria-label={s.pick}>{s.slots.map((t, i) => <button type="button" key={t} aria-pressed={slot === i} onClick={() => setSlot(i)}>{t}</button>)}</div>
          <button type="button" className="dv-go" onClick={() => (slot === null ? setSlot(0) : setDone(true))}>{slot === null ? s.pick : `${s.button}, ${s.slots[slot]}`}</button>
        </>}
      </div>
    </Shell>
  )
}

/** A content calendar: what goes out, when, and where. */
function Calendar({ s, biz }: { s: Of<'calendar'>; biz: Biz }) {
  return (
    <Shell kind="cal" bar={<><Brand biz={biz} /><small>{s.span}</small></>}>
      <ol>{s.posts.map((p) => <li key={p.day}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} width={240} height={240} alt="" decoding="async" />
        <div><p className="dv-when"><b>{p.day}</b><span>{p.time}</span><span className="dv-dots" aria-hidden="true">{p.on.map((x) => <i key={x} data-on={x} />)}</span><em>Draft</em></p><p>{p.text}</p>
          <p className="dv-on">{p.on.map((x) => <span key={x} data-on={x}>{x}</span>)}</p></div>
      </li>)}</ol>
    </Shell>
  )
}

const aside = (t: string) => /^\(.*\)$/.test(t)
const Chat = ({ s }: { s: Of<'chat'> }) => (
  <Shell kind="chat" bar={<><i className="dv-av" aria-hidden="true">{s.with[0]}</i><span><b>{s.with}</b><small>{s.via}</small></span></>}>
    <div className="dv-thread">
      <p className="dv-time">{s.time}</p>
      {aside(s.them) ? <p className="sys">{s.them.slice(1, -1)}</p> : <p className="them">{s.them}</p>}
      {s.card && <div className="dv-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.card.img} width={240} height={240} alt="" decoding="async" /><p><b>{s.card.title}</b>{s.card.sub}</p></div>}
      <p className="us">{s.us}</p>
      <p className="dv-state">Draft · not sent</p>
    </div>
    <div className="dv-type" aria-hidden="true"><span>Waiting for your yes</span><i>↑</i></div>
  </Shell>
)
const Review = ({ s, biz }: { s: Of<'review'>; biz: Biz }) => (
  <Shell kind="review">
    <div className="dv-rev"><i className="dv-av" aria-hidden="true">P</i><div><b>A patient</b><small>{s.where} · 2 days ago</small></div>
      <span className="dv-stars" role="img" aria-label={`${s.stars} stars out of five`}>{'★'.repeat(s.stars)}<i>{'★'.repeat(5 - s.stars)}</i></span></div>
    <p className="dv-quote">{s.them}</p>
    <div className="dv-reply"><p className="dv-from"><Brand biz={biz} /><small>Response from the owner</small></p><p>{s.us}</p><p className="dv-state">Draft · not published</p></div>
  </Shell>
)
const Email = ({ s, biz }: { s: Of<'email'>; biz: Biz }) => (
  <Shell kind="email" bar={<><b>New message</b><small>Draft · not sent</small></>}>
    <dl className="dv-head"><div><dt>From</dt><dd>{s.from}</dd></div><div><dt>To</dt><dd>{s.to}</dd></div><div><dt>Subject</dt><dd><b>{s.subject}</b></dd></div></dl>
    <div className="dv-letter">{s.lines.map((l) => <p key={l}>{l}</p>)}<p className="dv-signoff">{s.sign}<Brand biz={biz} /></p></div>
  </Shell>
)

/** A day you can use: an open slot can be held, and released again. Nothing is booked. */
function Day({ s, biz }: { s: Of<'schedule'>; biz: Biz }) {
  const [held, setHeld] = useState<string | null>(null)
  const free = (t: string) => /^(open|kept free|travel)/i.test(t), open = (t: string) => /^open/i.test(t)
  const busy = s.rows.filter(([, t]) => !free(t)).length, spare = s.rows.filter(([, t]) => open(t)).length
  return (
    <Shell kind="day" bar={<><Brand biz={biz} /><small>{s.day}</small></>}>
      <p className="dv-count"><b>{busy}</b> scheduled{spare > 0 && <> · <b>{spare}</b> open</>}</p>
      <dl>{s.rows.map(([k, t]) => <div key={k} data-free={free(t) || undefined} data-held={held === k || undefined}><dt>{k}</dt>
        <dd>{open(t) ? <button type="button" aria-pressed={held === k} onClick={() => setHeld(held === k ? null : k)}><span>{held === k ? 'Held for now, example' : t}</span><b>{held === k ? 'Release' : 'Hold'}</b></button> : t}</dd></div>)}</dl>
    </Shell>
  )
}

const Paper = ({ s, biz }: { s: Of<'proposal'>; biz: Biz }) => (
  <Shell kind="paper">
    <div className="dv-letterhead"><Brand biz={biz} /><span>{biz.where}</span></div>
    <p className="dv-kicker">Proposal · {s.ref}</p>
    <h4>{s.title}</h4>
    <dl className="dv-meta"><div><dt>Prepared for</dt><dd>{s.to}</dd></div><div><dt>Prepared by</dt><dd>{biz.brand}</dd></div></dl>
    <ol className="dv-sections">{s.rows.map(([k, t], i) => <li key={k}><i aria-hidden="true">{String(i + 1).padStart(2, '0')}</i><div><b>{k}</b><p>{t}</p></div></li>)}</ol>
    <p className="dv-fee"><span>{s.fee[0]}</span><b>{s.fee[1]}</b></p>
    <p className="dv-sign"><span>For the school</span><span>For {biz.brand}</span></p>
    <p className="dv-foot"><span>{biz.brand}</span><span>Page 1 of 1</span></p>
  </Shell>
)

/** A real deck: one designed slide at a time, with back, next and a strip to jump. */
function Slides({ s, biz }: { s: Of<'slides'>; biz: Biz }) {
  const [on, setOn] = useState(0)
  const n = s.slides.length, x = s.slides[on]
  return (
    <Shell kind="slides">
      <div className="dv-slide" data-photo={x.img ? '' : undefined} data-big={x.big ? '' : undefined} key={on} role="group" aria-roledescription="slide" aria-label={`Slide ${on + 1} of ${n}: ${x.head}`}>
        <div className="dv-slide-text">
          <p className="dv-kicker">{x.kicker}</p>
          <h4>{x.head}</h4>
          {x.big && <p className="dv-big">{x.big}</p>}
          {x.points && <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          {x.rows && <dl>{x.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {x.foot && <p className="dv-slide-foot">{x.foot}</p>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {x.img && <img src={x.img} width={1600} height={900} alt={x.alt ?? ''} decoding="async" />}
        <p className="dv-slide-brand"><Brand biz={biz} /><span>{on + 1} / {n}</span></p>
      </div>
      <div className="dv-deck">
        <button type="button" onClick={() => setOn(on - 1)} disabled={on === 0} aria-label="Previous slide">←</button>
        <ol>{s.slides.map((y, i) => <li key={y.head}><button type="button" aria-pressed={on === i} onClick={() => setOn(i)}><span className="sr">Slide </span>{i + 1}<span className="sr">: {y.head}</span></button></li>)}</ol>
        <button type="button" onClick={() => setOn(on + 1)} disabled={on === n - 1} aria-label="Next slide">→</button>
      </div>
    </Shell>
  )
}

const pictured = (s: Sheet) => s.kind === 'ad' || s.kind === 'site' || s.kind === 'calendar' || s.kind === 'slides' || (s.kind === 'chat' && !!s.card)

export default function Deliverable({ sheet: s, by, approved, biz, zoom }: { sheet: Sheet; by: string; approved: boolean; biz: Biz; zoom?: () => void }) {
  const note = 'note' in s ? s.note : undefined
  return (
    <article className="sheet" data-biz={biz.id} data-approved={approved || undefined}>
      <header><div><h3>{s.title}</h3><p>Draft by {by}</p></div>
        {zoom && <button type="button" className="dv-full" onClick={zoom}><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>Full screen</button>}</header>
      {s.kind === 'ad' && <Poster s={s} biz={biz} zoom={zoom} />}
      {s.kind === 'chat' && <Chat s={s} />}
      {s.kind === 'review' && <Review s={s} biz={biz} />}
      {s.kind === 'email' && <Email s={s} biz={biz} />}
      {s.kind === 'calendar' && <Calendar s={s} biz={biz} />}
      {s.kind === 'schedule' && <Day s={s} biz={biz} />}
      {s.kind === 'proposal' && <Paper s={s} biz={biz} />}
      {s.kind === 'slides' && <Slides s={s} biz={biz} />}
      {s.kind === 'site' && <Site s={s} biz={biz} />}
      {note && <p className="note">{note}</p>}
      <p className="note dv-credit">Fictional business{pictured(s) && ' · AI-generated imagery'}</p>
      {approved && <p className="stamp">Approved by you</p>}
    </article>
  )
}
