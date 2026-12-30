'use client'
import Still from './Still'
import { useEffect, useState } from 'react'
import { StageAnchor, stage } from './stage'

type Person = { name: string; job: string; say: string; more?: string }
export default function TeamMap({ teams }: { teams: { name: string; people: (Person & { i: number })[] }[] }) {
  const all = teams.flatMap((t) => t.people)
  const [sel, setSel] = useState(0)
  const [near, setNear] = useState(false)
  useEffect(() => stage.onPick((n) => setSel(n)), [])
  // the map only speaks to the stage while it is on screen
  useEffect(() => {
    const el = document.getElementById('ai-team')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '-20% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  useEffect(() => { if (near) stage.set({ focus: sel, active: [] }) }, [near, sel])
  const p = all[sel]
  return (
    <div className="team">
      <div className="team-lists">
        {teams.map((t, ti) => (
          <div key={t.name} data-team={ti}>
            <h3>{t.name}</h3>
            <ul>{t.people.map((e) => (
              <li key={e.name}>
                <button type="button" aria-pressed={sel === e.i} onClick={() => setSel(e.i)} onPointerEnter={(ev) => { if (ev.pointerType === 'mouse') setSel(e.i) }}>{e.name}</button>
              </li>
            ))}</ul>
          </div>
        ))}
      </div>
      <div className="team-stage">
        <StageAnchor act="team"><Still name="team" w={1132} h={760} /></StageAnchor>
        <div className="team-card" aria-live="polite">
          <h4>{p.name}</h4>
          <p>{p.job}{p.more ? ` ${p.more}` : ''}</p>
          <p className="say">You say: <q>{p.say}</q></p>
        </div>
      </div>
      {/* every job line stays in the page for readers, search and no-JS */}
      <ul className="sr">{all.map((e) => <li key={e.name}>{e.name}: {e.job}</li>)}</ul>
    </div>
  )
}
