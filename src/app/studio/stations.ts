// src/app/studio/stations.ts: where each of the 18 AI Employees sits on the
// map, and what its panel says. Built on the server and passed to BrainMap,
// so the browser never downloads the whole data file.
import { NUM, TEAMS, readsLine } from '@/data/brandingSystem'
import { STUDIO_JOBS } from '@/data/studioJobs'

export const MAP_W = 1112
export const MAP_H = 740
// Ring radii and station angles, in TEAMS order, one ring per team. The
// angles are chosen so no two stations touch at 1000px.
export const RINGS: { rx: number; ry: number; angles: number[] }[] = [
  { rx: 210, ry: 130, angles: [-90, 0, 90, 180] },
  { rx: 370, ry: 280, angles: [-90, -54, -18, 18, 54, 90, 126, 162, 198, 234] },
  { rx: 480, ry: 345, angles: [-35, 35, 145, 215] },
]

export type Station = {
  id: string
  name: string
  team: string
  ring: number
  /** Distance from the centre, in map units. */
  x: number
  y: number
  role: string
  reads: string
  jobId?: string
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

export const STATIONS: Station[] = TEAMS.flatMap((team, ring) => {
  const { rx, ry, angles } = RINGS[ring]
  if (angles.length !== team.people.length) throw new Error(`stations.ts ring ${ring + 1} does not match the ${team.name} team`)
  return team.people.map(([name, role], i) => {
    const a = (angles[i] * Math.PI) / 180
    return {
      id: `station-${NUM.get(name)}`,
      name,
      team: team.name,
      ring,
      // Rounded, so the server and the browser print the same numbers.
      x: Math.round(rx * Math.cos(a)),
      y: Math.round(ry * Math.sin(a)),
      role: cap(role),
      reads: readsLine(name),
      jobId: STUDIO_JOBS.find((job) => job.employee === name)?.id,
    }
  })
})
