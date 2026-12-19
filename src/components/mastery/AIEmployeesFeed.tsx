'use client'
import { useEffect, useState } from 'react'

/** V1 · the "AI Employees at work" panel in the /mastery hero (owner copy,
 *  19 Dec 2026). An EXAMPLE of a working day, labelled as one: never a live
 *  feed and never a DSP figure.
 *
 *  All six lines are in the server HTML and are visible without JavaScript.
 *  After mount the list plays as a task feed: one line every two seconds, a
 *  check mark when the line is done, then it loops. With
 *  prefers-reduced-motion the timers never start, so all six lines simply
 *  stay on screen (the CSS also forces them visible). Lines keep their place
 *  while hidden, so the panel never changes height. */
const STEP_MS = 2000
const HOLD_MS = 3000

export default function AIEmployeesFeed({ lines }: { lines: readonly (readonly [string, string])[] }) {
  // How many lines are showing. Starts complete, matching the server HTML.
  const [shown, setShown] = useState(lines.length)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = lines.length
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      n = n >= lines.length ? 0 : n + 1
      setShown(n)
      timer = setTimeout(tick, n >= lines.length ? HOLD_MS : n === 0 ? 400 : STEP_MS)
    }
    timer = setTimeout(tick, HOLD_MS)
    return () => clearTimeout(timer)
  }, [lines.length])

  return (
    <aside className="feed" aria-label="Example of a working day with your AI Employees">
      <p className="feed-title">YOUR AI EMPLOYEES · TODAY</p>
      <ul className="feed-list">
        {lines.map(([who, did], i) => (
          <li key={who} className={i < shown ? 'on' : undefined}>
            <span className="feed-i" aria-hidden="true">{who.charAt(0)}</span>
            <span><b>{who}:</b> {did}</span>
            <span className="feed-ok" aria-hidden="true">✓</span>
          </li>
        ))}
      </ul>
      <p className="feed-note">Example of a working day.</p>
    </aside>
  )
}
