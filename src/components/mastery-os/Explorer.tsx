'use client'
import { useState, type ReactNode } from 'react'

/** Curriculum: pick a level, read its modules in full. Without JavaScript every level is open. */
export function Curriculum({ levels }: { levels: { n: number; name: string; modules: { no: string; title: string; outcome: string; build: string }[] }[] }) {
  const [on, setOn] = useState<number | null>(null)
  const show = on ?? 0
  return (
    <div className="cur">
      <div className="cur-pick" role="group" aria-label="Choose a level">
        {levels.map((l, i) => <button type="button" key={l.n} aria-pressed={show === i} onClick={() => setOn(i)}><i>{l.n}</i>{l.name}<span>{l.modules.length} modules</span></button>)}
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
