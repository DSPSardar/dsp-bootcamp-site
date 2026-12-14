// src/app/studio/BrainMap.tsx: the AI Brain in the centre and the 18 AI
// Employees on three rings, one ring per team. SVG draws the rings and lines;
// the stations are real links to the entries in the list below the map, so
// the drawing works without JavaScript. Shown from 1000px up (studio.css);
// smaller screens use the list alone.
import { NUM, TEAMS } from '@/data/brandingSystem'

const W = 1112
const H = 740
// Ring radii and station angles, in TEAMS order. The angles are chosen so no
// two stations touch at 1000px.
const RINGS: { rx: number; ry: number; angles: number[] }[] = [
  { rx: 210, ry: 130, angles: [-90, 0, 90, 180] },
  { rx: 370, ry: 280, angles: [-90, -54, -18, 18, 54, 90, 126, 162, 198, 234] },
  { rx: 480, ry: 345, angles: [-35, 35, 145, 215] },
]
const STATIONS = TEAMS.flatMap((team, ring) => {
  const { rx, ry, angles } = RINGS[ring]
  if (angles.length !== team.people.length) throw new Error(`BrainMap ring ${ring + 1} does not match the ${team.name} team`)
  return team.people.map(([name], i) => {
    const a = (angles[i] * Math.PI) / 180
    // Rounded, so the server and the browser print the same numbers.
    return { name, ring, x: Math.round(rx * Math.cos(a)), y: Math.round(ry * Math.sin(a)) }
  })
})

export const stationId = (name: string) => `station-${NUM.get(name)}`

export default function BrainMap() {
  return (
    <div className="studio-map">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {RINGS.map((r) => (
          <ellipse key={r.rx} cx={W / 2} cy={H / 2} rx={r.rx} ry={r.ry} />
        ))}
        {STATIONS.map((s) => (
          <line key={s.name} className={`ring-${s.ring + 1}`} x1={W / 2} y1={H / 2} x2={W / 2 + s.x} y2={H / 2 + s.y} />
        ))}
      </svg>
      <div className="studio-core">AI Brain</div>
      <ul>
        {STATIONS.map((s) => (
          <li key={s.name} style={{ left: `${((W / 2 + s.x) / W) * 100}%`, top: `${((H / 2 + s.y) / H) * 100}%` }}>
            <a className={`ring-${s.ring + 1}`} href={`#${stationId(s.name)}`}>{s.name}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
