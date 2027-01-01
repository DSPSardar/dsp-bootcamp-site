// The one message of the site, as a band. Every main page shows it straight
// after its own hero, so a visitor meets the same heading, the same two parts
// and the same support line wherever they land. Copy: src/content/message.ts.
import Link from 'next/link'
import { HEADING, PART_1, PART_2, SUBLINE, SUPPORT } from '@/content/message'
import './one-message.css'

export default function OneMessage({ as: H = 'h2' }: { as?: 'h1' | 'h2' }) {
  return (
    <section className="onemsg" id="one-message" aria-labelledby="one-message-h">
      <div className="onemsg-in">
        <H className="onemsg-h" id="one-message-h">{HEADING}</H>
        <p className="onemsg-sub">{SUBLINE}</p>
        <div className="onemsg-parts">
          {[PART_1, PART_2].map((p) => (
            <Link prefetch={false} className="onemsg-part" href={p.href} key={p.label}>
              <span className="onemsg-label">{p.label}</span>
              <span className="onemsg-title">{p.title}</span>
              <span className="onemsg-line">{p.line}</span>
              <span className="onemsg-go">{p.go} &rarr;</span>
            </Link>
          ))}
        </div>
        <p className="onemsg-support">{SUPPORT} <Link prefetch={false} href="/mastery" style={{ color: '#F0B39A' }}>See AI Mastery</Link></p>
      </div>
    </section>
  )
}
