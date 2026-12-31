'use client'

// A single worked example. The reply, requests and release checks stay on this page.
import { useState } from 'react'
import Image from 'next/image'
import { StageAnchor } from './stage'
import { Art } from './Deliverable'
import './viewing-story.css'

const slots = ['11 am', '4 pm'] as const
type Slot = typeof slots[number]

const paths = {
  file: 'M5 3h9l5 5v13H5z M13 3v6h6 M9 13h6 M9 17h4',
  time: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M7 3v4 M17 3v4 M3 10h18 M8 15l3 3 5-5',
  chat: 'M4 19l1-4a9 9 0 1 1 4 4l-6 2z M8 10h8 M8 14h5',
  lock: 'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
  check: 'M3 12l6 6L21 5',
  globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M2 12h20 M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
  list: 'M3 4h18v16H3z M3 10h18 M3 15h18 M10 4v16',
}
function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Release({ time }: { time: Slot }) {
  const [result, setResult] = useState<string | null>(null)
  function tryTwice() {
    if (result) { setResult(null); return }
    // Two simulated buyers request the same Saturday slot. Only one can hold it.
    const bookings = new Map<Slot, string>()
    for (const buyer of ['A', 'B']) {
      if (bookings.has(time)) { setResult('Blocked'); return }
      bookings.set(time, buyer)
    }
  }
  return (
    <div className="vs-console">
      <div className="vs-bar"><b>Release checks</b><small>Demo</small></div>
      <div><Icon name="time" />Double booking<strong>{result ?? 'To test'}</strong></div>
      <div><Icon name="lock" />Admin access<strong>Restricted</strong></div>
      <div><Icon name="globe" />Deployment<strong>{result ? 'Live preview' : 'On hold'}</strong></div>
      <button type="button" onClick={tryTwice} aria-live="polite">
        {result ? 'One booking kept · Reset test' : `Try booking ${time} twice`}
      </button>
    </div>
  )
}

function ClientFolder() {
  const [guide, setGuide] = useState(false)
  return (
    <div className="vs-folder">
      <div role="group" aria-label="Client documents">
        <button type="button" aria-pressed={!guide} onClick={() => setGuide(false)}>Proposal</button>
        <button type="button" aria-pressed={guide} onClick={() => setGuide(true)}>Handover</button>
      </div>
      <div key={String(guide)} className="vs-paper">
        <small>Property agency · Example</small>
        <b>{guide ? 'Running the booking app' : 'Viewing assistant'}</b>
        {guide ? <ol><li>Set open hours in Calendar.</li><li>Review each viewing request.</li><li>Check the lead sheet after approval.</li></ol> : <>
          <p>Booking page, calendar sync and staff training.</p>
          <div><span>Sample project fee</span><strong>PKR 45,000</strong></div>
        </>}
      </div>
    </div>
  )
}

export default function ViewingStory({ n }: { n: number }) {
  // Keep the visitor's chosen time when they move between the app and its tests.
  const [slot, setSlot] = useState<Slot | null>(null)
  const [approved, setApproved] = useState(false)
  const time = slot ?? '4 pm'
  return (
    <div className="viewing-story" role="group" aria-label={`Level ${n}, property viewing example`}>
      <div key={n} className="vs-scene" data-scene={n}>
        {n <= 3 && <StageAnchor act="levels">
          <Image src={`/mastery/os/level-${n}.webp`} alt="" width={1132} height={800} sizes="(max-width: 900px) 260px, 470px" className="os-still" />
        </StageAnchor>}
        {n === 1 && <>
          <div className="vs-question"><Icon name="chat" />Can I see the house on Saturday?</div>
          <div className="vs-paper"><small>Job brief · Viewing assistant</small><b>Offer two open times.</b><p>Ask me before confirming.</p></div>
        </>}
        {n === 2 && <>
          <div className="vs-memory">
            <div><Icon name="file" /><span>Listing</span><b>Corner house</b></div>
            <div><Icon name="time" /><span>Calendar</span><b>Sat · 11 am, 4 pm</b></div>
          </div>
          <div className="vs-caption">AI Brain · Two viewing times found</div>
        </>}
        {n === 3 && <div className="vs-chat">
          <small>Customer Support · Draft</small>
          <p>The corner house is available on Saturday. Would 11 am or 4 pm suit you?</p>
          <button type="button" aria-pressed={approved} onClick={() => setApproved(!approved)}>
            {approved ? 'Approved in demo · Undo' : 'Approve sample reply'}
          </button>
        </div>}
        {n === 4 && <div className="vs-flow">
          <div><Icon name="chat" /><span>Buyer picks <b>{time}</b></span></div>
          <div><Icon name="check" /><span>You approve</span></div>
          <div><Icon name="time" /><span>Calendar<b>Sat · {time}</b></span></div>
          <div><Icon name="list" /><span>Lead sheet<b>Visit booked</b></span></div>
        </div>}
        {n === 5 && <div className="vs-browser">
          <div className="vs-bar"><i aria-hidden="true" />homes.example/viewing</div>
          <div className="vs-listing"><Art biz="property" /><b>Corner house</b></div>
          <div role="group" aria-label="Request a sample viewing">
            <b>Saturday</b>{slots.map(t => <button key={t} type="button" aria-pressed={slot === t} onClick={() => setSlot(t)}>{t}</button>)}
          </div>
          <p role="status">{slot ? `Requested ${slot} · Awaiting approval` : 'Choose a time to try the booking app.'}</p>
        </div>}
        {n === 6 && <Release time={time} />}
        {n === 7 && <ClientFolder />}
      </div>
    </div>
  )
}
