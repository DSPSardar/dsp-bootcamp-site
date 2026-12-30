// The seven things the particles become, one per learning level. A particle is
// never decoration: it is the student's one instruction, re-used. Level 1 is a
// single signal, and by Level 7 the same points are a shop with the brain in it.
import { rng, surface, turn } from './brain'

export type Pose = {
  /** glass brain: opacity, scale, position */
  brain: [number, number, number, number, number]
  /** wires from brain to Employees, 0–1 */
  wires: number
  /** where each Employee sits; [x,y,z,size] */
  nodes: number[][]
}
type Put = (x: number, y: number, z: number) => void

function fill(n: number, seed: number, draw: (i: number, t: number, r: () => number, put: Put) => void) {
  const out = new Float32Array(n * 3), r = rng(seed)
  for (let i = 0; i < n; i++) draw(i, i / n, r, (x, y, z) => { out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z })
  return out
}

/** Points on the ridges of the folds, so the cloud itself reads as a brain. */
export function brainCloud(n: number, scale = 1, cx = 0, cy = 0, cz = 0, seed = 5) {
  const q = [0, 0, 0]
  return fill(n, seed, (_i, _t, r, put) => {
    let best = -1, bx = 0, by = 0, bz = 0
    for (let k = 0; k < 4; k++) {
      const y = r() * 2 - 1, a = r() * 6.28318, s = Math.sqrt(1 - y * y)
      const f = surface(Math.cos(a) * s, y, Math.sin(a) * s, q)
      if (f > best) { best = f; bx = q[0]; by = q[1]; bz = q[2] }
    }
    const inner = r() < 0.24 ? Math.cbrt(r()) * 0.9 : 1.004
    const p = turn([bx * inner, by * inner, bz * inner])
    put(cx + p[0] * scale, cy + p[1] * scale, cz + p[2] * scale)
  })
}

/** Points along the edges and faces of a set of line segments, by length. */
function segments(n: number, seed: number, segs: number[][], jitter = 0.006) {
  const len = segs.map((s) => Math.hypot(s[3] - s[0], s[4] - s[1], s[5] - s[2]) * (s[6] ?? 1))
  const total = len.reduce((a, b) => a + b, 0)
  return fill(n, seed, (_i, _t, r, put) => {
    let k = r() * total, s = 0
    while (k > len[s] && s < segs.length - 1) k -= len[s++]
    const g = segs[s], t = r(), j = () => (r() - 0.5) * 2 * jitter
    put(g[0] + (g[3] - g[0]) * t + j(), g[1] + (g[4] - g[1]) * t + j(), g[2] + (g[5] - g[2]) * t + j())
  })
}
const rect = (x0: number, y0: number, x1: number, y1: number, z = 0, w = 1) => [
  [x0, y0, z, x1, y0, z, w], [x1, y0, z, x1, y1, z, w], [x1, y1, z, x0, y1, z, w], [x0, y1, z, x0, y0, z, w],
]
/** A filled block drawn as fine horizontal rules. */
const block = (x0: number, y0: number, x1: number, y1: number, z = 0, rows = 8, w = 0.6) =>
  Array.from({ length: rows }, (_, i) => { const y = y0 + ((y1 - y0) * (i + 0.5)) / rows; return [x0, y, z, x1, y, z, w] })
const slab = (cy: number, hw: number, hd: number, h: number) => {
  const o: number[][] = []
  for (const y of [cy, cy + h]) o.push([-hw, y, hd, hw, y, hd, 1.4], [hw, y, hd, hw, y, -hd, 1], [hw, y, -hd, -hw, y, -hd, 0.7], [-hw, y, -hd, -hw, y, hd, 1])
  for (const [x, z] of [[-hw, hd], [hw, hd], [hw, -hd], [-hw, -hd]]) o.push([x, cy, z, x, cy + h, z, 2])
  for (let i = 0; i < 9; i++) { const x = -hw + 0.16 + i * ((hw * 2 - 0.32) / 8); o.push([x, cy + h, hd - 0.08, x, cy + h, -hd + 0.08, 0.35]) }
  return o
}
const concat = (parts: Float32Array[]) => {
  const out = new Float32Array(parts.reduce((a, p) => a + p.length, 0))
  let o = 0; for (const p of parts) { out.set(p, o); o += p.length }
  return out
}
/** Mix parts so any prefix (the light tier draws fewer) still shows the whole shape. */
function shuffle(a: Float32Array, seed: number) {
  const r = rng(seed), n = a.length / 3
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    for (let k = 0; k < 3; k++) { const t = a[i * 3 + k]; a[i * 3 + k] = a[j * 3 + k]; a[j * 3 + k] = t }
  }
  return a
}

const HIDE = (n: number) => Array.from({ length: n }, () => [0, 0, 0, 0])
const FLOW: number[][] = [[-0.55, 0, 0], [0.3, 0.85, 0], [0.3, 0, 0.15], [0.3, -0.85, 0], [1.2, 0.45, 0.1], [1.2, -0.45, 0.1], [2.05, 0, 0]]
const FLOW_EDGES = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [2, 5], [3, 5], [4, 6], [5, 6]]

/** An artefact as drawing: line segments [x,y,z,x,y,z,…] and panes [four corners, shade]. */
export type Drawing = { segs: number[][]; panes: { at: number[][]; shade: number }[] }
const quad = (x0: number, y0: number, x1: number, y1: number, z: number, shade: number) => ({ at: [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], shade })

const windowSegs = (k: number, cy: number, z: number) => [
  ...rect(-1.95, -1.15, 1.95, 1.2, 0, 2.2), [-1.95, 0.92, 0, 1.95, 0.92, 0, 2],
  ...rect(-1.2, 0.99, 1.0, 1.12, 0, 0.9), [-1.3, -1.15, 0, -1.3, 0.92, 0, 1.4],
  ...block(-0.95, 0.5, 0.15, 0.62, 0, 3, 1), ...block(-0.95, 0.24, 0.35, 0.36, 0, 2, 0.7), ...block(-0.95, -0.02, -0.4, 0.13, 0, 5, 1.2),
  ...rect(-0.95, -0.92, -0.12, -0.28, 0, 1), ...rect(0.0, -0.92, 0.83, -0.28, 0, 1), ...rect(0.95, -0.92, 1.78, -0.28, 0, 1),
  ...block(-0.85, -0.82, -0.4, -0.7, 0, 2, 0.8), ...block(0.1, -0.82, 0.6, -0.7, 0, 2, 0.8), ...block(1.05, -0.82, 1.5, -0.7, 0, 2, 0.8),
].map((s) => [s[0] * k, s[1] * k + cy, z, s[3] * k, s[4] * k + cy, z, s[6]])
const windowPanes = (k: number, cy: number, z: number) => [
  [-1.95, -1.15, 1.95, 1.2, 0.75], [-1.95, 0.92, 1.95, 1.2, 0.9], [-0.95, -0.92, -0.12, -0.28, 1], [0, -0.92, 0.83, -0.28, 1], [0.95, -0.92, 1.78, -0.28, 1], [-0.95, -0.02, -0.4, 0.13, 2],
].map(([a, b, c, d, sh], i) => quad(a * k, b * k + cy, c * k, d * k + cy, z - 0.012 + i * 0.001, sh))
export const drawWindow = (k = 1, cy = 0, z = 0): Drawing => ({ segs: windowSegs(k, cy, z), panes: windowPanes(k, cy, z) })

const ZF = 0.5, ZB = -0.5
const shopSegs = () => {
  const o: number[][] = [...rect(-1.6, -1.3, 1.6, 1.15, ZF, 1.6), ...rect(-1.6, -1.3, 1.6, 1.15, ZB, 0.6)]
  for (const [x, y] of [[-1.6, -1.3], [1.6, -1.3], [1.6, 1.15], [-1.6, 1.15]]) o.push([x, y, ZF, x, y, ZB, 1])
  o.push([-1.95, -1.3, 0.9, 1.95, -1.3, 0.9, 0.9])
  o.push(...rect(-0.95, 0.78, 0.95, 1.02, ZF + 0.02, 1.4), ...block(-0.7, 0.84, 0.7, 0.96, ZF + 0.02, 3, 0.9))
  // the awning: scallops from the wall down to its front edge
  for (let i = 0; i <= 12; i++) { const x = -1.6 + (i * 3.2) / 12; o.push([x, 0.66, ZF, x * 1.08, 0.3, ZF + 0.42, 1]) }
  o.push([-1.6, 0.66, ZF, 1.6, 0.66, ZF, 1.5], [-1.73, 0.3, ZF + 0.42, 1.73, 0.3, ZF + 0.42, 2])
  o.push(...rect(-1.4, -1.0, 0.5, 0.12, ZF, 1.5), ...rect(0.75, -1.3, 1.4, 0.12, ZF, 1.5), [1.27, -0.62, ZF, 1.27, -0.46, ZF, 3])
  return o
}
export const drawShop = (): Drawing => ({
  segs: shopSegs(),
  panes: [quad(-1.6, -1.3, 1.6, 1.15, ZF - 0.02, 0.6), quad(0.75, -1.3, 1.4, 0.12, ZF, 1), quad(-0.95, 0.78, 0.95, 1.02, ZF + 0.01, 1),
    ...Array.from({ length: 12 }, (_, i) => { const a = -1.6 + (i * 3.2) / 12, b = a + 3.2 / 12; return { at: [[a * 1.08, 0.3, ZF + 0.42], [b * 1.08, 0.3, ZF + 0.42], [b, 0.66, ZF], [a, 0.66, ZF]], shade: i % 2 ? 1 : 2 } })],
})

const TILT = (y: number, z: number) => [y * 0.94 - z * 0.34, y * 0.34 + z * 0.94]
const tiltSeg = (s: number[]) => { const [y0, z0] = TILT(s[1], s[2]), [y1, z1] = TILT(s[4], s[5]); return [s[0], y0, z0, s[3], y1, z1, s[6]] }
const SLABS = [[-0.62, 1.5, 0.62], [-1.02, 1.7, 0.72], [-1.42, 1.9, 0.82]]
export const drawRack = (): Drawing => {
  const segs = SLABS.flatMap(([y, w, d]) => slab(y, w, d, 0.12))
  for (const x of [-1.1, -0.4, 0.4, 1.1]) segs.push([x, -1.3, 0.1, x, -0.1, 0.1, 0.9])
  const t = (p: number[]) => [p[0], ...TILT(p[1], p[2])]
  return {
    segs: segs.map(tiltSeg),
    panes: SLABS.slice().reverse().flatMap(([y, w, d]) => [
      { at: [[-w, y + 0.12, d], [w, y + 0.12, d], [w, y + 0.12, -d], [-w, y + 0.12, -d]].map(t), shade: 0.9 },
      { at: [[-w, y, d], [w, y, d], [w, y + 0.12, d], [-w, y + 0.12, d]].map(t), shade: 1 },
    ]),
  }
}
export const drawFlow = (): Drawing => ({ segs: [[-1.2, 0, 0, -0.55, 0, 0, 2], ...FLOW_EDGES.map(([i, j]) => [...FLOW[i], ...FLOW[j], 1])], panes: [] })

export function buildLevels(n: number, count: number): { clouds: Float32Array[]; poses: Pose[] } {
  const part = (f: number) => Math.floor(n * f)
  const clouds: Float32Array[] = [], poses: Pose[] = []

  // 1 · Explorer: one instruction, becoming a signal
  clouds.push(fill(n, 11, (_i, _t, r, put) => {
    const x = -2.3 + r() * 4.6, u = (x + 2.3) / 4.6
    const amp = 0.62 * Math.pow(u, 1.5) * (1 - 0.65 * Math.max(0, u - 0.82) / 0.18)
    const strand = Math.floor(r() * 5) - 2, thick = 0.006 + 0.01 * u
    const y = Math.sin(u * 21) * amp * (1 - Math.abs(strand) * 0.17) + Math.sin(u * 47 + strand) * amp * 0.12
    put(x, y + (r() - 0.5) * thick, strand * 0.09 * u + (r() - 0.5) * thick)
  }))
  poses.push({ brain: [0, 0.6, 0, 0, 0], wires: 0, nodes: HIDE(count) })

  // 2 · Operator: the brain assembles
  clouds.push(brainCloud(n, 1.18, 0, 0.05))
  poses.push({ brain: [1, 1.18, 0, 0.05, 0], wires: 0.35, nodes: HIDE(count) })

  // 3 · Agent builder: the first Employee switches on
  {
    const a = brainCloud(part(0.55), 0.72, -1.1, 0, 0, 21)
    const b = fill(part(0.2), 22, (_i, _t, r, put) => { const t = r(), s = Math.floor(r() * 3) - 1; put(-0.45 + t * 1.55, Math.sin(t * Math.PI) * 0.16 * s + (r() - 0.5) * 0.012, 0.1 * s) })
    const c = fill(n - part(0.55) - part(0.2), 23, (_i, _t, r, put) => {
      const ring = [0.36, 0.52, 0.7][Math.floor(r() * 3)], q = r() * 6.28318, tilt = ring * 1.3
      put(1.45 + Math.cos(q) * ring, Math.sin(q) * ring * Math.cos(tilt), Math.sin(q) * ring * Math.sin(tilt))
    })
    clouds.push(shuffle(concat([a, b, c]), 24))
    const nodes = HIDE(count); nodes[0] = [1.45, 0, 0, 3.4]
    poses.push({ brain: [1, 0.72, -1.1, 0, 0], wires: 0.35, nodes })
  }

  // 4 · Automation: Employees pass work to each other
  {
    const a = brainCloud(part(0.3), 0.46, -1.6, 0, 0, 31)
    const segs = [[-1.2, 0, 0, -0.55, 0, 0, 2]]
    for (const [i, j] of FLOW_EDGES) segs.push([...FLOW[i], ...FLOW[j], 1])
    const b = segments(part(0.42), 32, segs, 0.012)
    const c = fill(n - part(0.3) - part(0.42), 33, (i, _t, r, put) => { const f = FLOW[i % FLOW.length], q = r() * 6.28318; put(f[0] + Math.cos(q) * 0.2, f[1] + Math.sin(q) * 0.2, f[2]) })
    clouds.push(shuffle(concat([a, b, c]), 34))
    const nodes = HIDE(count); FLOW.forEach((f, i) => { nodes[i] = [...f, 1.9] })
    poses.push({ brain: [1, 0.46, -1.6, 0, 0], wires: 0.2, nodes })
  }

  // 5 · Applications: the same system becomes software with a window round it
  {
    const a = segments(part(0.86), 41, windowSegs(1.08, 0, 0), 0.005)
    const b = brainCloud(n - part(0.86), 0.34, 1.35, 0.42, 0.12, 42)
    clouds.push(shuffle(concat([a, b]), 43))
    const nodes = HIDE(count); for (let i = 0; i < 6; i++) nodes[i] = [-1.75, 0.76 - i * 0.3, 0.02, 1.1]
    poses.push({ brain: [0.95, 0.34, 1.35, 0.42, 0.12], wires: 0, nodes })
  }

  // 6 · Systems: the app stands on infrastructure
  {
    const segs = drawRack().segs
    const a = segments(part(0.5), 51, segs, 0.005), b = segments(part(0.4), 52, windowSegs(0.62, 0.72, 0), 0.004)
    const c = brainCloud(n - part(0.5) - part(0.4), 0.2, 0.78, 0.97, 0.08, 53)
    clouds.push(shuffle(concat([a, b, c]), 54))
    const nodes = HIDE(count)
    for (let i = 0; i < 12; i++) { const row = Math.floor(i / 4), s = tiltSeg([-1.05 + (i % 4) * 0.7, -0.5 - row * 0.4, 0.62 + row * 0.1, 0, 0, 0, 1]); nodes[i] = [s[0], s[1] - 0.06, s[2] + 0.02, 0.8] }
    poses.push({ brain: [0.9, 0.2, 0.78, 0.97, 0.08], wires: 0, nodes })
  }

  // 7 · Entrepreneur: a business a client can walk into, with the brain inside
  {
    const segs = shopSegs()
    const a = segments(part(0.8), 61, segs, 0.006), b = brainCloud(n - part(0.8), 0.46, -0.45, -0.42, 0.1, 62)
    clouds.push(shuffle(concat([a, b]), 63))
    const nodes = HIDE(count); for (let i = 0; i < count; i++) nodes[i] = [-1.73 + (i * 3.46) / (count - 1), 0.23, ZF + 0.43, 0.72]
    poses.push({ brain: [1, 0.46, -0.45, -0.42, 0.1], wires: 0.3, nodes })
  }
  return { clouds, poses }
}
