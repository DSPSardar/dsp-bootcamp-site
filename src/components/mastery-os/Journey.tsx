'use client'
import { useEffect, useRef, useState } from 'react'
import { actions, finished, labels, notes, start, update, type Change, type Demo } from './agency'
import { HouseArt, LevelArt } from './LevelArt'
import { level } from './level'
import ViewingStory from './ViewingStory'

// After a press inside a demo, bring its result on screen if it is cut off, and never
// push the pressed control under the sticky level bar. Nothing else moves the page.
function keepResultVisible(event: React.MouseEvent<HTMLDivElement>) {
  const button = event.target instanceof Element && event.target.closest('button')
  if (!button) return
  const panel = event.currentTarget
  requestAnimationFrame(() => requestAnimationFrame(() => {
    // A pressed button that has gone hands its focus to the next step.
    if (!button.isConnected && document.activeElement === document.body) panel.querySelector<HTMLElement>('.vs-main,.vs-alt')?.focus({ preventScroll: true })
    const surface = panel.querySelector('.vs-surface')
    if (!surface) return
    const top = parseFloat(getComputedStyle(panel).scrollMarginTop) || 0
    const over = surface.getBoundingClientRect().bottom - ((window.visualViewport?.height ?? innerHeight) - 12)
    const room = (button.isConnected ? button : surface).getBoundingClientRect().top - top
    const by = Math.min(over, room)
    if (by > 1) scrollBy({ top: by, behavior: 'instant' })
  }))
}

export type LevelStory = { n: number; name: string; promise: string; artefact: string; modules: string[] }

function Station({ l, d, change }: { l: LevelStory; d: Demo; change: Change }) {
  const [index, setIndex] = useState(0)
  const group = useRef<HTMLDivElement>(null)
  const i = l.n - 1
  const last = index + 1 === l.modules.length
  const next = l.n === 7 ? '#project-notes' : '#level-' + (l.n + 1)
  const go = (j: number) => {
    setIndex(j)
    const button = group.current?.querySelectorAll('button')[j]
    button?.focus({ preventScroll: true })
    // Stay put when the tabs are already near the top of the screen.
    const y = group.current?.getBoundingClientRect().top ?? 0
    if (y < 130 || y > innerHeight * 0.4) group.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  return <article className="vs-station" id={'level-' + l.n} aria-labelledby={'vs-title-' + l.n}>
    <div className="vs-intro">
      <LevelArt n={l.n} d={d} />
      <div>
        <div className="vs-tag">Level 0{l.n} <span>/</span> {actions[i]}</div>
        <h3 id={'vs-title-' + l.n}>{l.name}</h3>
      </div>
    </div>
    <div className="vs-panel" onClickCapture={keepResultVisible}>
      <div ref={group} className="vs-modules" role="group" aria-label={'Level ' + l.n + ' modules'}>
        {l.modules.map((num, j) => <button key={num} type="button" aria-pressed={index === j} onClick={() => setIndex(j)}>
          <span><span className="sr">Module </span>{num}</span> {labels[i][j]}
        </button>)}
      </div>
      {/* On a phone the object sits beside the controls, so its change is seen with the result. */}
      <div className="vs-beside"><LevelArt n={l.n} d={d} small /></div>
      <ViewingStory key={l.modules[index]} module={l.modules[index]} d={d} change={change} go={go} />
      <div className="vs-foot">
        <span>Simulation. Nothing is sent.</span>
        {last
          ? <a href={next} onClick={() => level.choose(Math.min(l.n, 6))}>{l.n === 7 ? 'Your project notes' : 'Level ' + (l.n + 1) + ' · ' + actions[l.n]} <span aria-hidden="true">↓</span></a>
          : <button type="button" onClick={() => go(index + 1)}>Next · {labels[i][index + 1]} <span aria-hidden="true">→</span></button>}
      </div>
    </div>
    <details className="vs-detail">
      <summary>What you’ll build in Level {l.n}</summary>
      <p>{l.artefact}.</p>
      <p>After this level you can {l.promise}</p>
      <a href="#curriculum" data-level={i} onClick={() => level.choose(i)}>See the Level {l.n} modules</a>
    </details>
  </article>
}
function download(d: Demo, names: string[]) {
  const url = URL.createObjectURL(new Blob([notes(d, names)], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'DSP-Mastery-practice-notes.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
export default function Journey({ levels }: { levels: LevelStory[] }) {
  const [cur, setCur] = useState(0)
  const [demo, setDemo] = useState(start)
  const root = useRef<HTMLDivElement>(null)
  const done = finished(demo), count = done.filter(Boolean).length
  const change: Change = patch => setDemo(previous => update(previous, patch))
  useEffect(() => {
    const items = Array.from(root.current?.querySelectorAll<HTMLElement>('.vs-station') ?? [])
    let raf = 0
    const read = () => {
      raf = 0
      if (!items.length) return
      const line = Math.max(innerHeight * 0.38, 164)
      const current = items.findIndex(el => el.getBoundingClientRect().bottom > line)
      const i = current === -1 ? items.length - 1 : current
      level.showing = i
      setCur(i)
    }
    const on = () => { raf ||= requestAnimationFrame(read) }
    const m = /^#level-([1-7])$/.exec(location.hash)
    if (m) level.choose(Number(m[1]) - 1)
    const choose = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#curriculum"]') as HTMLElement | null
      const j = root.current?.getBoundingClientRect()
      if (a && !a.dataset.level && j && j.top < innerHeight / 2 && j.bottom > innerHeight / 2) level.choose(level.showing)
    }
    const ro = new ResizeObserver(on)
    items.forEach(item => ro.observe(item))
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    addEventListener('click', choose, true)
    read()
    return () => {
      removeEventListener('scroll', on)
      removeEventListener('resize', on)
      removeEventListener('click', choose, true)
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])
  return <div className="vs-journey" ref={root}>
    <nav className="vs-index" aria-label="Jump to a level">
      {levels.map((l, i) => <a key={l.n} href={'#level-' + l.n} onClick={() => level.choose(i)}
        aria-current={cur === i ? 'step' : undefined} aria-label={'Level ' + l.n + ', ' + l.name}>
        <i>{l.n}</i><span>{actions[i]}</span>
      </a>)}
    </nav>
    {levels.map(l => <Station key={l.n} l={l} d={demo} change={change} />)}
    <div className="vs-finish" id="project-notes" data-done={count === 7}>
      <HouseArt share={count / 7} />
      <div className="vs-close">
        <h3>{count === 7 ? 'One message became a working app' : count ? `Your house is ${count} of 7 levels built` : 'Finish a level and the house goes up'}</h3>
        <p>{count === 7 ? 'You chose the job, grounded it, approved it, connected it, built it, tested it and priced it.' : 'Each finished demo adds a floor. Your choices are kept while this page is open.'}</p>
        <ol>{levels.map((l, i) => <li key={l.n} className={done[i] ? 'done' : undefined}><a href={'#level-' + l.n} onClick={() => level.choose(i)}><i aria-hidden="true">{done[i] ? '✓' : l.n}</i>{l.name}<span className="sr">{done[i] ? ', finished' : ', not finished'}</span></a></li>)}</ol>
        <button className="os-btn solid" type="button" onClick={() => download(demo, levels.map((l) => l.name))}>Save my practice notes</button>
        <p className="vs-small">A text file with your choices, your test results and what is left to do. <a href="#curriculum" onClick={() => level.choose(0)} data-level="0">See all 16 modules</a></p>
      </div>
    </div>
  </div>
}
