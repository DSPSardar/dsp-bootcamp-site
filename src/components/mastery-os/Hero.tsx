'use client'
import { HeroStill } from './Still'
import { useEffect, useRef, useState } from 'react'
import { StageAnchor, stage } from './stage'

/** The hero's right side: the brain, and one Employee at a time saying what you would ask them. */
export default function HeroStage({ team }: { team: { name: string; say: string }[] }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { stage.set({ focus: i }) }, [i])
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => { if (!document.hidden && scrollY < innerHeight) setI((n) => (n + 5) % team.length) }, 4200)
    return () => clearInterval(t)
  }, [paused, team.length])
  useEffect(() => stage.onPick((n) => { if (scrollY < innerHeight) { setI(n); setPaused(true) } }), [])
  useEffect(() => {
    const f = () => { const h = box.current?.offsetHeight || 1; stage.set({ leave: Math.min(1, Math.max(0, scrollY / h)) }) }
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  const step = (d: number) => { setPaused(true); setI((n) => (n + d + team.length) % team.length) }
  return (
    <div className="hero-stage" ref={box}>
      <StageAnchor act="hero"><HeroStill first alt="A glass brain with copper pathways running out to 18 points, one for each AI Employee" /></StageAnchor>
      <div className="hero-say">
        <p><b>{team[i].name}</b><q>{team[i].say}</q></p>
        <div>
          <button type="button" onClick={() => step(-1)} aria-label="Previous AI Employee">←</button>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play the introductions' : 'Pause the introductions'}>{paused ? '▶' : '❚❚'}</button>
          <button type="button" onClick={() => step(1)} aria-label="Next AI Employee">→</button>
        </div>
      </div>
    </div>
  )
}
