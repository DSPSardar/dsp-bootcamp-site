'use client'
import { useEffect, useRef, useState } from 'react'
import { actions, fee, finished, labels, outcomes, usd, scope, start, stages, testSlot, update, type Change, type Demo } from './agency'
import { report } from './report'
import { HouseArt, LevelArt } from './LevelArt'
import { level } from './level'
import ViewingStory from './ViewingStory'

// After a press inside a demo, bring its result on screen if it is cut off, and never
// push the pressed control under the sticky level bar. Nothing else moves the page.
function keepResultVisible(event: React.MouseEvent<HTMLDivElement>) {
  const button = event.target instanceof Element && event.target.closest('button')
  // A tab change positions the new heading. A second scroll here would hide it under the index.
  if (!button || button.closest('.vs-modules, .vs-foot')) return
  const panel = event.currentTarget
  requestAnimationFrame(() => requestAnimationFrame(() => {
    // A pressed button that has gone hands its focus to the next step.
    if (!button.isConnected && document.activeElement === document.body) panel.querySelector<HTMLElement>('.vs-main,.vs-alt')?.focus({ preventScroll: true })
    const surface = panel.querySelector('.vs-surface')
    if (!surface) return
    const top = clearTop(panel)
    const over = surface.getBoundingClientRect().bottom - ((window.visualViewport?.height ?? innerHeight) - 12)
    // While most of the row of choices is on screen it stays clear of the bars, whichever button was pressed.
    const row = panel.querySelector('.vs-actions'), box = row?.getBoundingClientRect()
    const shown = !!row && !!box && box.bottom - top > box.height / 2
    const keep = shown ? row : button.isConnected ? button : surface
    const room = keep.getBoundingClientRect().top - top
    // Text above the row can get shorter and pull it under a bar: bring it back.
    const by = shown && room < -1 ? room : Math.min(over, room)
    if (by > 1 || (shown && by < -1)) scrollBy({ top: by, behavior: 'instant' })
  }))
}

/** Where usable space starts: under the site bar, and under the level bar while it is stuck. */
function clearTop(panel: Element) {
  const bar = panel.closest('.vs-journey')?.querySelector('.vs-index')
  const stuck = bar && getComputedStyle(bar).position === 'sticky' ? bar.getBoundingClientRect().bottom : 0
  const site = document.querySelector('.os-nav')?.getBoundingClientRect().bottom ?? 0
  return Math.max(stuck, site, 0) + 10
}
/** When a delayed result arrives (a build finishing), show it, but only if the visitor is still looking at that panel. */
function reveal(panel: Element | null | undefined) {
  // on a phone the app itself is the result; beside the workspace, the whole surface is
  const surface = panel?.querySelector('.vs-surface')
  if (!panel || !surface) return
  const view = window.visualViewport?.height ?? innerHeight, box = panel.getBoundingClientRect()
  if (box.bottom < 80 || box.top > view - 80) return
  const whole = surface.getBoundingClientRect()
  const r = whole.height > view - clearTop(panel) - 12 ? (panel.querySelector('.phone') ?? surface).getBoundingClientRect() : whole
  const by = Math.min(r.bottom - (view - 12), r.top - clearTop(panel))
  if (by > 1) scrollBy({ top: by, behavior: 'instant' })
}

export type LevelStory = { n: number; name: string; outcome: string; promise: string; artefact: string; modules: string[] }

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
    if (group.current && (y < clearTop(group.current) || y > innerHeight * 0.4)) group.current.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  return <article className="vs-station" id={'level-' + l.n} aria-labelledby={'vs-title-' + l.n}>
    <div className="vs-intro">
      <LevelArt n={l.n} d={d} />
      <div>
        <div className="vs-tag">Level 0{l.n} <span>/</span> {actions[i]}</div>
        <h3 id={'vs-title-' + l.n}>{l.name}</h3>
        <p className="vs-outcome">{l.outcome}</p>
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
function download(d: Demo, names: string[], who: string) {
  const url = URL.createObjectURL(new Blob([report(d, names, who)], { type: 'text/html;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'DSP-Mastery-practice-report.html'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
export default function Journey({ levels }: { levels: LevelStory[] }) {
  const [cur, setCur] = useState(0)
  const [demo, setDemo] = useState(start)
  const [who, setWho] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const done = finished(demo), count = done.filter(Boolean).length
  const change: Change = patch => setDemo(previous => update(previous, patch))
  // The build belongs to the app, not to the tab that started it, so it runs here and survives a module change.
  const stage = demo.build
  useEffect(() => {
    if (stage < 0) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const last = stage >= stages.length - 1
    const t = setTimeout(() => {
      setDemo((d) => (d.build < 0 ? d : last || still ? update(d, { build: -1, version: 'new' }) : update(d, { build: d.build + 1 })))
      if (last || still) requestAnimationFrame(() => requestAnimationFrame(() => reveal(root.current?.querySelector('#level-5 .vs-panel'))))
    }, still ? 60 : last ? 520 : 640)
    return () => clearTimeout(t)
  }, [stage])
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
      <HouseArt count={count} />
      <div className="vs-close">
        <h3>{count === 7 ? 'One message became a client-ready app' : count ? `Your house is ${count} of 7 levels built` : 'Finish a level and the house goes up'}</h3>
        <p>{count === 7 ? 'The lights are on. You found the job, grounded it, approved it, connected it, built it, tested it and priced it.' : 'Each finished level adds a part of the house. Your choices are kept while this page is open.'}</p>
        <ol className="vs-chain">{levels.map((l, i) => <li key={l.n} className={done[i] ? 'done' : undefined}><a href={'#level-' + l.n} onClick={() => level.choose(i)}><i aria-hidden="true">{done[i] ? '✓' : l.n}</i><span><b>{outcomes[i]}</b><small>{l.name}</small></span><span className="sr">{done[i] ? ', finished' : ', not finished'}</span></a></li>)}</ol>
        {count === 7 && <dl className="vs-summary">
          <div><dt>The app</dt><dd>Juniper Realty · Austin, TX</dd></div>
          <div><dt>The test</dt><dd>Two requests for {testSlot(demo)}, one booking</dd></div>
          <div><dt>The proposal</dt><dd>{scope(demo).length} {scope(demo).length === 1 ? 'item' : 'items'}, {usd(fee(demo))} example price</dd></div>
          <div><dt>The handover</dt><dd>Guide read for this scope</dd></div>
        </dl>}
        <label className="vs-name"><span>Name for your report, optional</span><input type="text" autoComplete="off" maxLength={40} value={who} onChange={(e) => setWho(e.target.value)} placeholder="Your name" /></label>
        <button className="os-btn solid" type="button" onClick={() => download(demo, levels.map((l) => l.name), who)}>Download my practice report</button>
        <p className="vs-small">One page with your results and what is left to do. It is made in your browser and stays on your device. It is a record of this demo, not a certificate. <a href="#curriculum" onClick={() => level.choose(0)} data-level="0">See all 16 modules</a></p>
      </div>
    </div>
  </div>
}
