// Procedural brain: every vertex is computed here, so the hero ships no model
// file. `surface()` maps a direction on the unit sphere to a point on the brain
// and returns how deep in a fold that point sits (0 = valley, 1 = ridge). The
// mesh, the copper pathways and the particles all read the same function, which
// is why the wires sit exactly in the surface.

// ── value-gradient noise (Perlin, 3D), seeded so every visit draws the same brain
const P = new Uint8Array(512)
{
  let s = 20270
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const a = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  for (let i = 0; i < 512; i++) P[i] = a[i & 255]
}
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const grad = (h: number, x: number, y: number, z: number) => {
  const g = h & 15, u = g < 8 ? x : y, v = g < 4 ? y : g === 12 || g === 14 ? x : z
  return ((g & 1) === 0 ? u : -u) + ((g & 2) === 0 ? v : -v)
}
export function noise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const X = xi & 255, Y = yi & 255, Z = zi & 255
  x -= xi; y -= yi; z -= zi
  const u = fade(x), v = fade(y), w = fade(z)
  const A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z, B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z
  return mix(
    mix(mix(grad(P[AA], x, y, z), grad(P[BA], x - 1, y, z), u), mix(grad(P[AB], x, y - 1, z), grad(P[BB], x - 1, y - 1, z), u), v),
    mix(mix(grad(P[AA + 1], x, y, z - 1), grad(P[BA + 1], x - 1, y, z - 1), u), mix(grad(P[AB + 1], x, y - 1, z - 1), grad(P[BB + 1], x - 1, y - 1, z - 1), u), v), w)
}
const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

/** A repeatable random stream. */
export const rng = (seed: number) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)

// The brain is modelled facing +z, then turned to a three-quarter view here so
// the whole engine can work in one space.
const YAW = -0.98, CY = Math.cos(YAW), SY = Math.sin(YAW)
const PITCH = 0.16, CP = Math.cos(PITCH), SP = Math.sin(PITCH)
export function turn(p: number[]) {
  const x = p[0] * CY + p[2] * SY, z = -p[0] * SY + p[2] * CY
  p[2] = z * CP + p[1] * SP; p[1] = p[1] * CP - z * SP; p[0] = x
  return p
}

/** Direction (unit) → brain surface point, unturned. Returns the fold height 0–1. */
export function surface(x: number, y: number, z: number, out: number[]) {
  let px = x * 0.8, py = y * 0.76, pz = z * 1.06
  if (py < 0) py *= 0.7                                    // flat underside
  px *= 1 - 0.2 * ss(0.1, 1, z) - 0.1 * ss(0.3, 1, -z)      // narrower front and back
  py += 0.05 * Math.sin(z * 2.2 + 0.5)                      // the crown sits behind centre
  // temporal lobes: a bulge low on each side, towards the front
  const sx = Math.abs(x)
  const tl = Math.exp(-(((sx - 0.82) ** 2) / 0.09 + ((y + 0.42) ** 2) / 0.05 + ((z - 0.3) ** 2) / 0.28))
  px += Math.sign(x) * tl * 0.1; py -= tl * 0.12; pz += tl * 0.1
  // the lateral groove above them
  const lat = Math.exp(-((y + 0.12 - 0.28 * (z - 0.1)) ** 2) / 0.0035) * ss(0.45, 0.75, sx) * ss(-0.35, 0.1, z)
  // folds: the zero lines of a warped noise field meander the way sulci do
  const w = noise(px * 2.1 + 7, py * 2.1, pz * 2.1) * 0.55
  const n = noise(px * 2.7 + w, py * 2.9 - w, pz * 2.7 + w * 0.6)
  let fold = Math.pow(Math.abs(Math.sin(n * 10.5 + noise(px * 5, py * 5, pz * 5) * 0.8)), 0.55)
  fold *= 1 - lat * 0.45
  // the split between the two halves
  const split = Math.exp(-(x * x) / 0.0045) * ss(-0.35, 0.25, y + Math.abs(z) * 0.35)
  const k = 1 - 0.1 * (1 - fold) - 0.24 * split
  out[0] = px * k; out[1] = py * k; out[2] = pz * k
  return fold * (1 - split)
}

export type BrainMesh = { position: Float32Array; normal: Float32Array; fold: Float32Array; index: Uint32Array }

/** Cube-sphere (no pole pinch) pushed through `surface`, plus the cerebellum. */
export function buildBrain(R: number): BrainMesh {
  const pos: number[] = [], fold: number[] = [], idx: number[] = []
  const p = [0, 0, 0]
  const weld = new Map<string, number>()
  const sphere = (res: number, map: (x: number, y: number, z: number) => number) => {
    weld.clear()
    for (let f = 0; f < 6; f++) {
      const grid: number[] = []
      for (let j = 0; j <= res; j++) for (let i = 0; i <= res; i++) {
        const a = Math.tan(((i / res) * 2 - 1) * Math.PI / 4), b = Math.tan(((j / res) * 2 - 1) * Math.PI / 4)
        let x = 0, y = 0, z = 0
        if (f === 0) { x = 1; y = b; z = -a } else if (f === 1) { x = -1; y = b; z = a } else if (f === 2) { y = 1; x = a; z = -b }
        else if (f === 3) { y = -1; x = a; z = b } else if (f === 4) { z = 1; x = a; y = b } else { z = -1; x = -a; y = b }
        const l = Math.hypot(x, y, z); x /= l; y /= l; z /= l
        const edge = i === 0 || j === 0 || i === res || j === res
        const key = edge ? `${Math.round(x * 4e3)},${Math.round(y * 4e3)},${Math.round(z * 4e3)}` : ''
        const seen = edge ? weld.get(key) : undefined
        if (seen !== undefined) { grid.push(seen); continue }
        const h = map(x, y, z); turn(p)
        const id = pos.length / 3
        pos.push(p[0], p[1], p[2]); fold.push(h); grid.push(id)
        if (edge) weld.set(key, id)
      }
      const s = res + 1
      for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
        const a = grid[j * s + i], b = grid[j * s + i + 1], c = grid[(j + 1) * s + i], d = grid[(j + 1) * s + i + 1]
        idx.push(a, b, d, a, d, c)
      }
    }
  }
  sphere(R, (x, y, z) => surface(x, y, z, p))
  sphere(Math.round(R * 0.42), (x, y, z) => {
    const lines = Math.pow(Math.abs(Math.sin((y * 0.9 + z * 0.35) * 13)), 0.5)
    const k = 1 - 0.07 * (1 - lines) - 0.12 * Math.exp(-(x * x) / 0.01)
    p[0] = x * 0.46 * k; p[1] = -0.5 + y * 0.24 * k; p[2] = -0.66 + z * 0.32 * k
    return lines
  })
  const position = new Float32Array(pos), index = new Uint32Array(idx), normal = new Float32Array(pos.length)
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i] * 3, b = index[i + 1] * 3, c = index[i + 2] * 3
    const ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2]
    const vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2]
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    for (const v of [a, b, c]) { normal[v] += nx; normal[v + 1] += ny; normal[v + 2] += nz }
  }
  for (let i = 0; i < normal.length; i += 3) {
    const l = Math.hypot(normal[i], normal[i + 1], normal[i + 2]) || 1
    normal[i] /= l; normal[i + 1] /= l; normal[i + 2] /= l
  }
  return { position, normal, fold: new Float32Array(fold), index }
}

/** Where the 18 Employees sit: an even shell round the brain, split by team. */
export function nodeLayout(count: number): number[][] {
  const out: number[][] = []
  for (let i = 0; i < count; i++) {
    const y = 0.92 - (i / (count - 1)) * 1.62
    const r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996 + 0.6
    out.push([Math.cos(a) * r * 1.6, y * 1.38, Math.sin(a) * r * 1.35])
  }
  return out
}

/** Root (brain stem) → over the surface → port → out to the Employee. */
export function pathway(node: number[], seed: number): { points: number[][]; port: number[] } {
  const r = rng(seed * 977 + 13)
  // find the surface direction facing the node, in unturned space
  const inv = (p: number[]) => {
    const y1 = p[1] * CP + p[2] * SP, z1 = p[2] * CP - p[1] * SP
    return [p[0] * CY - z1 * SY, y1, p[0] * SY + z1 * CY]
  }
  const n = inv(node), nl = Math.hypot(n[0], n[1], n[2])
  const to = [n[0] / nl, n[1] / nl, n[2] / nl], from = [0.12 * Math.sign(to[0] || 1), -0.86, -0.42]
  const points: number[][] = []
  const q = [0, 0, 0], off = r() * 20
  const STEPS = 12
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS, wob = Math.sin(t * Math.PI) * 0.62
    let x = mix(from[0], to[0], t) + noise(t * 3.2 + off, 1.3, 0) * wob
    let y = mix(from[1], to[1], t) + noise(4.1, t * 3.2 + off, 0) * wob
    let z = mix(from[2], to[2], t) + noise(0, 9.7, t * 3.2 + off) * wob
    if (Math.abs(x) < 0.16) x = 0.16 * (Math.sign(to[0]) || 1)
    const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l
    surface(x, y, z, q)
    points.push(turn([q[0] * 1.012, q[1] * 1.012, q[2] * 1.012]))
  }
  const port = points[points.length - 1]
  for (let i = 1; i <= 5; i++) {
    const t = i / 5, lift = Math.sin(t * Math.PI) * 0.12
    points.push([mix(port[0], node[0], t), mix(port[1], node[1], t) + lift, mix(port[2], node[2], t)])
  }
  return { points, port }
}
