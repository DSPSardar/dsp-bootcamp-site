'use client'
// src/app/studio/BrainMap.tsx: the AI Brain in the centre and the 18 AI
// Employees on three rings. SVG draws the rings and lines; the stations are
// real buttons. Clicking or focusing one opens its panel; Escape, the close
// button or a click elsewhere closes it. Shown from 1000px up (studio.css);
// smaller screens, and browsers without JavaScript, use the list instead.
import { useEffect, useRef, useState } from 'react'
import { track } from '@/lib/track'
import StationDetail from './StationDetail'
import type { Station } from './stations'

type Props = { stations: Station[]; rings: { rx: number; ry: number }[]; width: number; height: number }

export default function BrainMap({ stations, rings, width: W, height: H }: Props) {
  const [openId, setOpenId] = useState<string | null>(null)
  const map = useRef<HTMLDivElement>(null)
  // Set while focus goes back to a station after closing, so that focus does
  // not open the panel again.
  const returning = useRef(false)

  // Click and focus both land here; the event is sent once per opening.
  const show = (s: Station) => {
    if (s.id === openId) return
    setOpenId(s.id)
    track('studio_station_open', { station: s.name, source: 'map' })
  }

  const close = (id: string) => {
    setOpenId(null)
    returning.current = true
    document.getElementById(`map-${id}`)?.focus({ preventScroll: true })
    returning.current = false
  }

  useEffect(() => {
    if (!openId) return
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest('.studio-panel, .studio-map button')) setOpenId(null)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [openId])

  return (
    <div
      className="studio-map"
      ref={map}
      onKeyDown={(e) => { if (e.key === 'Escape' && openId) close(openId) }}
      onBlur={(e) => {
        // Tabbing out of the map closes the panel; a click on empty space is handled above.
        if (e.relatedTarget && !map.current?.contains(e.relatedTarget as Node)) setOpenId(null)
      }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {rings.map((r) => (
          <ellipse key={r.rx} cx={W / 2} cy={H / 2} rx={r.rx} ry={r.ry} />
        ))}
        {stations.map((s) => (
          <line key={s.id} className={`ring-${s.ring + 1}${s.id === openId ? ' on' : ''}`} x1={W / 2} y1={H / 2} x2={W / 2 + s.x} y2={H / 2 + s.y} />
        ))}
      </svg>
      <div className="studio-core">AI Brain</div>
      <ul>
        {stations.map((s) => {
          const open = s.id === openId
          return (
            <li key={s.id}>
              <button
                type="button"
                id={`map-${s.id}`}
                className={`ring-${s.ring + 1}`}
                style={{ left: `${((W / 2 + s.x) / W) * 100}%`, top: `${((H / 2 + s.y) / H) * 100}%` }}
                aria-expanded={open}
                onClick={() => show(s)}
                onFocus={() => { if (!returning.current) show(s) }}
              >
                {s.name}
              </button>
              {open && (
                // On the side away from its station, so the station and its line stay visible.
                <div className={`studio-panel ${s.x >= 0 ? 'left' : 'right'}`} role="group" aria-label={s.name}>
                  <p className="studio-panel-team">{s.team}</p>
                  <h3>{s.name}</h3>
                  <StationDetail station={s} onNavigate={() => setOpenId(null)} />
                  <button type="button" className="studio-x" aria-label={`Close ${s.name}`} onClick={() => close(s.id)}>×</button>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
