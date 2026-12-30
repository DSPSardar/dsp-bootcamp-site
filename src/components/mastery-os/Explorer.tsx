'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { level, useLevel } from './level'

/** Curriculum: pick a level, read its modules in full. Without JavaScript every level is open. */
export function Curriculum({ levels }: { levels: { n: number; name: string; modules: { no: string; title: string; outcome: string; build: string }[] }[] }) {
  const show = useLevel(), pick = useRef<HTMLDivElement>(null)
  // on phones the levels are a sliding row: keep the chosen one in view
  useEffect(() => {
    const row = pick.current, b = row?.children[show] as HTMLElement | undefined
    if (row && b && row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - 20 })
  }, [show])
  return (
    <div className="cur">
      <div className="cur-pick" ref={pick} role="group" aria-label="Choose a level">
        {levels.map((l, i) => <button type="button" key={l.n} aria-pressed={show === i} onClick={() => level.choose(i)}><i>{l.n}</i>{l.name}<span>{l.modules.length} modules</span></button>)}
      </div>
      <div className="cur-body">
        {levels.map((l, i) => (
          <section key={l.n} data-hide={show !== i || undefined} aria-label={`Level ${l.n}, ${l.name}`}>
            {l.modules.map((m) => (
              <article key={m.no}>
                <span className="no">{m.no}</span>
                <div><h3>{m.title}</h3><p>{m.outcome}</p><p className="build"><b>You build</b> {m.build}</p></div>
              </article>
            ))}
            <p className="cur-back"><a href={`#level-${l.n}`}>Watch Level {l.n} in the journey</a></p>
          </section>
        ))}
      </div>
    </div>
  )
}

/** Graduation file: twelve tabs, one paper. */
export function CaseFile({ items, children }: { items: { n: number; name: string; accepted: string }[]; children?: ReactNode }) {
  const [on, setOn] = useState(3)
  const d = items[on]
  return (
    <div className="file">
      <ol className="file-tabs">{items.map((x, i) => (
        <li key={x.n}><button type="button" aria-pressed={on === i} onClick={() => setOn(i)}><i>{String(x.n).padStart(2, '0')}</i>{x.name}</button></li>
      ))}</ol>
      <div className="file-paper" aria-live="polite">
        <p className="file-n">{String(d.n).padStart(2, '0')}<span>of {items.length}</span></p>
        <h3>{d.name}</h3>
        <p className="file-k">The reviewer accepts it when it has</p>
        <p className="file-a">{d.accepted}</p>
        {children}
      </div>
      <ul className="sr">{items.map((x) => <li key={x.n}>{x.name}: {x.accepted}</li>)}</ul>
    </div>
  )
}
