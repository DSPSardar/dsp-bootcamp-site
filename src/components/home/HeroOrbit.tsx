'use client'
import { useState, type CSSProperties } from 'react'

// The homepage hero's orbit: the AI Brain at the centre and every AI
// Employee on one of three rings, one ring per team. CSS 3D transforms
// only (home.css, "hero orbit"); this file holds the markup and which
// employee is selected. Teams and names arrive as props from page.tsx,
// which reads them from ai-brain.json, so nothing is typed here.
//
// One DOM serves both layouts. From 768px up the rings tilt and turn; below
// that home.css flattens the same buttons into one row per team.

export type OrbitTeam = { name: string; employees: string[] }

// Inner, middle, outer: ring radius in px and the angle its first node
// starts at, so the three rings never line their nodes up.
const RINGS = [
  { radius: 140, offset: 0 },
  { radius: 200, offset: 20 },
  { radius: 260, offset: 40 },
]

export default function HeroOrbit({
  teams,
  initial,
}: {
  teams: OrbitTeam[]
  initial: string
}) {
  const all = teams.flatMap((t) => t.employees.map((name) => ({ name, team: t.name })))
  const [picked, setPicked] = useState(all.some((e) => e.name === initial) ? initial : all[0]?.name)
  const index = all.findIndex((e) => e.name === picked)
  const selected = all[index]

  return (
    <>
      <div className="orbit-stage">
        <div className="orbit-plane">
          {teams.map((team, ti) => {
            const ring = RINGS[ti % RINGS.length]
            return (
              <div
                key={team.name}
                className={`orbit-ring orbit-ring-${ti + 1}`}
                data-team={team.name}
                style={{ '--r': `${ring.radius}px` } as CSSProperties}
              >
                {team.employees.map((name, i) => {
                  const angle = Math.round((360 / team.employees.length) * i + ring.offset)
                  return (
                    <span className="orbit-pos" key={name} style={{ '--a': `${angle}deg` } as CSSProperties}>
                      <span className="orbit-face">
                        <button
                          type="button"
                          className="orbit-node"
                          aria-label={name}
                          aria-pressed={name === picked}
                          title={name}
                          onClick={() => setPicked(name)}
                        />
                      </span>
                    </span>
                  )
                })}
              </div>
            )
          })}
        </div>
        <div className="orbit-core" aria-hidden="true">
          <span className="orbit-halo" />
          <span className="orbit-core-disc">
            <span className="orbit-core-name">AI Brain</span>
            <span className="orbit-core-count">{all.length} Employees</span>
          </span>
        </div>
      </div>
      {selected && (
        <div className="orbit-card" aria-live="polite">
          <p className="orbit-card-k">{selected.team} · AI Employee {index + 1} of {all.length}</p>
          <p className="orbit-card-name">{selected.name}</p>
          <p className="orbit-card-d">Reads your AI Brain before every job, so the work sounds like you.</p>
        </div>
      )}
    </>
  )
}
