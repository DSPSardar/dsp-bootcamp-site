// The one message of the site, as a band. Every main page shows it, so a
// visitor meets the same heading, the same two parts and the same support line
// wherever they land. Copy: src/content/message.ts.
//   heading={false}  the page's own h1 already is the heading (/mastery)
//   local            the two cards jump to sections of this page
//   solutions        list the 18 solutions under the parts, by team
import Link from 'next/link'
import { HEADING, PART_1, PART_2, SOLUTION_OF, SUBLINE, SUPPORT, TEAMS } from '@/content/message'
import './one-message.css'

export default function OneMessage({ as: H = 'h2', heading = true, parts: showParts = true, local, solutions = false }: {
  as?: 'h1' | 'h2'; heading?: boolean; parts?: boolean; local?: readonly [string, string]; solutions?: boolean
}) {
  const parts = [PART_1, PART_2].map((p, i) => ({ ...p, href: local ? local[i] : p.href }))
  return (
    <section className="onemsg" id="one-message" aria-label={heading ? undefined : showParts ? 'The two parts' : `The ${Object.keys(SOLUTION_OF).length} solutions`} aria-labelledby={heading ? 'one-message-h' : undefined}>
      <div className="onemsg-in">
        {heading && <><H className="onemsg-h" id="one-message-h">{HEADING}</H><p className="onemsg-sub">{SUBLINE}</p></>}
        {showParts && <div className="onemsg-parts">
          {parts.map((p) => {
            const inner = <><span className="onemsg-label">{p.label}</span><span className="onemsg-title">{p.title}</span><span className="onemsg-line">{p.line}</span><span className="onemsg-go">{p.go} &rarr;</span></>
            return local
              ? <a className="onemsg-part" href={p.href} key={p.label}>{inner}</a>
              : <Link prefetch={false} className="onemsg-part" href={p.href} key={p.label}>{inner}</Link>
          })}
        </div>}
        {solutions && (
          <div className="onemsg-sols" style={showParts ? undefined : { marginTop: 0 }}>
            {TEAMS.map((t) => (
              <div key={t.name}>
                <h3>{t.name}</h3>
                <ul>{t.employees.map((n) => <li key={n}><b>{SOLUTION_OF[n]}</b><span>{n}</span></li>)}</ul>
              </div>
            ))}
          </div>
        )}
        {showParts && <p className="onemsg-support">{SUPPORT}{!local && <> <Link prefetch={false} href="/mastery" style={{ color: '#F0B39A' }}>See AI Mastery</Link></>}</p>}
      </div>
    </section>
  )
}
