'use client'
// Seven levels, native scroll. The text scrolls as text; the stage beside it
// stays put and follows a property enquiry through delivery.
import ViewingStory from './ViewingStory'
import { useEffect, useRef, useState } from 'react'
import { level } from './level'
import { stage } from './stage'

export type LevelStory = { n: number; name: string; becomes: string; promise: string; artefact: string; modules: string }
export default function Journey({ levels }: { levels: LevelStory[] }) {
  const [cur, setCur] = useState(0)
  const root = useRef<HTMLOListElement>(null)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const items = [...(root.current?.children ?? [])] as HTMLElement[]
    let raf = 0
    const read = () => {
      raf = 0
      // phones: the backing appears only once the stage is pinned over the text
      box.current?.toggleAttribute('data-pinned', box.current.getBoundingClientRect().top <= 1)
      const phone = matchMedia('(max-width: 900px) and (min-height: 531px), (max-width: 639px)').matches
      const pinned = phone ? box.current?.offsetHeight ?? 0 : 0
      const line = pinned + (innerHeight - pinned) * 0.42
      // Treat each item's top as its boundary. Its height can change with
      // zoom, translated text or a landscape viewport.
      const bounds = items.map(e => e.getBoundingClientRect())
      if (!bounds.length || bounds[0].top > innerHeight || bounds.at(-1)!.bottom < 0) return
      const current = bounds.findIndex(b => b.bottom > line)
      const i = current < 0 ? bounds.length - 1 : current
      if (i < 3) stage.set({ level: i })
      level.showing = i
      setCur(i)
    }
    const on = () => { raf ||= requestAnimationFrame(read) }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); read()
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  // any link to the curriculum, from anywhere, opens it at the level on screen
  useEffect(() => {
    const m = /^#level-(\d)$/.exec(location.hash)
    if (m) level.choose(Number(m[1]) - 1)
    const on = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#curriculum"]') as HTMLElement | null
      const j = root.current?.getBoundingClientRect()
      if (a && !a.dataset.level && j && j.top < innerHeight / 2 && j.bottom > innerHeight / 2) level.choose(level.showing)
    }
    addEventListener('click', on, true); return () => removeEventListener('click', on, true)
  }, [])
  return (
    <div className="journey">
      <div className="journey-stage" ref={box}>
        <ViewingStory n={levels[cur].n} />
        <nav aria-label="Jump to a level"><ol>{levels.map((l, i) => (
          <li key={l.n}><a href={`#level-${l.n}`} onClick={() => level.choose(i)} aria-current={cur === i ? 'step' : undefined} aria-label={`Level ${l.n}, ${l.name}`}>{l.n}</a></li>
        ))}</ol></nav>
      </div>
      <ol className="journey-text" ref={root}>
        {levels.map((l, i) => (
          <li key={l.n} id={`level-${l.n}`} data-on={cur === i || undefined}>
            <p className="lv">Level {l.n}<span>{l.modules}</span></p>
            <h3>{l.name}</h3>
            <p className="becomes">{l.becomes}</p>
            <p>After it you can {l.promise}</p>
            <p className="made"><span>You have made</span>{l.artefact}.</p>
            <p className="more"><a href="#curriculum" data-level={i} onClick={() => level.choose(i)}>See the modules in Level {l.n}</a></p>
          </li>
        ))}
      </ol>
    </div>
  )
}
