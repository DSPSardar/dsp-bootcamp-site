// One WebGL context for the whole page. The canvas element physically moves
// into whichever stage is on screen (hero → simulator → team → levels → end),
// so it scrolls natively with the page, draws only its own box, and nothing
// runs while a text section is on screen.
import {
  BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, CustomBlending, DoubleSide, FrontSide, Group, IcosahedronGeometry,
  InstancedBufferAttribute, InstancedMesh, LineSegments, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera,
  PerspectiveCamera, Points, Scene, ShaderMaterial, TubeGeometry, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget, UnsignedByteType, type Object3D, type Side,
} from 'three'
import { buildBrain, nodeLayout, pathway } from './brain'
import { brainCloud, buildLevels, drawFlow, drawRack, drawShop, drawWindow, type Drawing, type Pose } from './formations'
import { bead, bloom, blur, dust, glass, halo, line, link, pane, wire } from './shaders'

export type Act = 'hero' | 'sim' | 'team' | 'levels' | 'final'
export type EngineState = {
  /** 0–6, continuous; only read in the levels act */
  level: number
  /** indexes of Employees at work */
  active: number[]
  /** the Employee being shown or pointed at */
  focus: number | null
  /** 0–1, how far the hero has scrolled away */
  leave: number
}
export type EngineOptions = {
  tier: 'full' | 'light'
  /** refraction and bloom passes; dropped first when frames run long */
  fx: boolean
  names: string[]
  teams: number[]
  onHover?: (i: number | null) => void
  onPick?: (i: number) => void
}

const FOV = 26
// One subject, five compositions. `frame` is the half-width and half-height the
// act must keep in view, `pitch` how far above the subject the camera stands,
// `calm` how much it drifts.
type Shot = { frame: [number, number]; pitch: number; yaw: number; calm: number }
const SHOT: Record<Act, Shot> = {
  hero: { frame: [1.82, 1.52], pitch: 0, yaw: 0, calm: 1 },          // portrait: the object fills the frame
  sim: { frame: [1.95, 1.62], pitch: 0.1, yaw: 0, calm: 0.4 },        // the floor: brain above, team on the bench under it
  team: { frame: [2.4, 1.76], pitch: 0.38, yaw: 0, calm: 0.35 },        // from above: one orbit per team
  levels: { frame: [2.35, 1.66], pitch: 0.05, yaw: 0, calm: 0.45 },
  final: { frame: [3.15, 1.5], pitch: 0.13, yaw: 0, calm: 0.4 },      // the wide shot: everything the course builds, wired together
}
const LINKS = 21, TAU = Math.PI * 2
// One orbit per team, the largest team on the outer ring (four teams since
// 1 Jan 2027; three still works).
const RADII = [2.16, 1.74, 1.36, 1.0]
let ringKey: number[] | null = null, ringVal: number[] = []
function rings(teams: number[]): number[] {
  if (ringKey === teams) return ringVal
  const count = Math.max(...teams) + 1, size = Array.from({ length: count }, (_, t) => teams.filter((x) => x === t).length)
  const order = size.map((_, t) => t).sort((a, b) => size[b] - size[a])
  const out: number[] = []; order.forEach((t, rank) => { out[t] = RADII[Math.min(rank, RADII.length - 1)] })
  ringKey = teams; ringVal = out; return out
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

export class BrainEngine {
  readonly canvas = document.createElement('canvas')
  private renderer: WebGLRenderer
  private scene = new Scene()
  private camera = new PerspectiveCamera(FOV, 1, 0.1, 60)
  private world = new Group()
  private brain = new Group()
  private host: HTMLElement | null = null
  private act: Act = 'hero'
  private labels: HTMLDivElement[] = []
  private labelBox = document.createElement('div')
  private state: EngineState = { level: 0, active: [], focus: null, leave: 0 }
  private lv = 0
  private seg = -1
  private raf = 0
  private last = 0
  private t = 0
  private wave = 0
  private waveOn = false
  private pointer = { x: 0, y: 0, tx: 0, ty: 0, in: false }
  private frames: number[] = []
  private dpr: number
  private ro: ResizeObserver
  private size = [1, 1]
  private home: Pose
  private homeCloud: Float32Array
  private levels: { clouds: Float32Array[]; poses: Pose[] } | null = null
  private n: number
  private act18 = new Float32Array(18)
  private on: InstancedBufferAttribute
  private haloOn: BufferAttribute
  private haloSize: BufferAttribute
  private haloPos: BufferAttribute
  private beads: InstancedMesh
  private a: BufferAttribute
  private b: BufferAttribute
  private u = {
    time: { value: 0 }, px: { value: 1 }, wave: { value: 0 }, warm: { value: 0 }, awake: { value: 0.3 }, brainO: { value: 1 }, wireO: { value: 1 },
    grow: { value: 1 }, glow: { value: 0 }, refr: { value: 0 }, res: { value: new Vector2(1, 1) }, inner: { value: null as unknown }, mix: { value: 1 }, dustO: { value: 1 }, flow: { value: 0 }, act: { value: this.act18 },
  }
  private at: number[][]
  private set18: Pose
  private linkOn = new Float32Array(LINKS)
  private from = Array.from({ length: LINKS }, () => new Vector3())
  private to = Array.from({ length: LINKS }, () => new Vector3())
  private links: Mesh
  private parts: { back: Mesh; front: Mesh; wires: Mesh; halos: Points }
  private drawings: { o: { value: number }; g: Group; level: number }[] = []
  private kit: { window: Group; shop: Group; rack: Group; orbits: Group; oo: { value: number } }
  private spin = [0, 0, 0, 0]
  private arrive = 0
  private fx: { inner: WebGLRenderTarget; a: WebGLRenderTarget; b: WebGLRenderTarget; c: WebGLRenderTarget; d: WebGLRenderTarget; scene: Scene; cam: OrthographicCamera; quad: Mesh; blur: ShaderMaterial; bloom: ShaderMaterial } | null = null
  private bloomOn = false
  private hover: number | null = null
  private disposed = false
  private abort = new AbortController()

  constructor(private o: EngineOptions) {
    const full = o.tier === 'full'
    this.n = full ? 11000 : 3200
    this.dpr = Math.min(window.devicePixelRatio || 1, full ? 1.75 : 1.4)
    // Antialias stays off: at this pixel ratio the glass edge hides it, and it
    // is the first thing Stripe's and GitHub's globe teams removed for weak GPUs.
    this.renderer = new WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: full && this.dpr < 1.5, powerPreference: 'high-performance' })
    this.renderer.setClearColor(0, 0)
    this.canvas.setAttribute('aria-hidden', 'true')
    this.canvas.className = 'os-canvas'
    this.labelBox.className = 'os-labels'
    this.labelBox.setAttribute('aria-hidden', 'true')
    const layout = nodeLayout(o.names.length)
    this.home = { brain: [1, 1, 0, 0, 0], wires: 1, nodes: layout.map((p) => [...p, 1]) }
    this.set18 = { brain: [1, 1, 0, 0, 0], wires: 0, nodes: layout.map((p) => [...p, 1]) }
    this.homeCloud = brainCloud(this.n)
    this.at = this.home.nodes.map((p) => [...p])

    const mat = (s: { vertex: string; fragment: string }, uniforms: Record<string, { value: unknown }>, depthWrite = false, side: Side = FrontSide) =>
      new ShaderMaterial({ vertexShader: s.vertex, fragmentShader: s.fragment, uniforms, side, transparent: true, depthWrite, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor })

    const m = buildBrain(full ? 92 : 50)
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(m.position, 3))
    g.setAttribute('normal', new BufferAttribute(m.normal, 3))
    g.setAttribute('aFold', new BufferAttribute(m.fold, 1))
    g.setIndex(new BufferAttribute(m.index, 1))
    const ports = layout.map((p, i) => { const q = pathway(p, i + 1).port; return new Vector3(q[0], q[1], q[2]) })
    const gu = (back: number) => ({ uOpacity: this.u.brainO, uWave: this.u.wave, uWarm: this.u.warm, uAwake: this.u.awake, uBack: { value: back }, uPort: { value: ports }, uAct: this.u.act, uTime: this.u.time, uRefr: back ? { value: 0 } : this.u.refr, uRes: this.u.res, tInner: back ? { value: null } : this.u.inner })
    const back = new Mesh(g, mat(glass, gu(1), false, BackSide)), front = new Mesh(g, mat(glass, gu(0), true))
    back.renderOrder = 0; front.renderOrder = 1

    // copper pathways, merged into one draw call
    const wires = new Mesh(this.buildWires(layout, full), mat(wire, { uTime: this.u.time, uOpacity: this.u.wireO, uGrow: this.u.grow, uGlow: this.u.glow, uAct: this.u.act }, true))
    wires.renderOrder = 2
    this.brain.add(back, front, wires)

    const teams = new Float32Array(o.teams)
    const bg = new IcosahedronGeometry(0.047, full ? 3 : 2)
    this.on = new InstancedBufferAttribute(new Float32Array(teams.length), 1)
    bg.setAttribute('aOn', this.on); bg.setAttribute('aTeam', new InstancedBufferAttribute(teams, 1))
    this.beads = new InstancedMesh(bg, mat(bead, { uGlow: this.u.glow }, true), teams.length)
    this.beads.frustumCulled = false; this.beads.renderOrder = 3
    const hg = new BufferGeometry()
    this.haloPos = new BufferAttribute(new Float32Array(teams.length * 3), 3)
    this.haloOn = new BufferAttribute(new Float32Array(teams.length), 1)
    this.haloSize = new BufferAttribute(new Float32Array(teams.length), 1)
    hg.setAttribute('position', this.haloPos); hg.setAttribute('aOn', this.haloOn); hg.setAttribute('aSize', this.haloSize); hg.setAttribute('aTeam', new BufferAttribute(teams, 1))
    const halos = new Points(hg, mat(halo, { uPx: this.u.px })); halos.frustumCulled = false; halos.renderOrder = 4

    const dg = new BufferGeometry(), seed = new Float32Array(this.n * 4)
    for (let i = 0; i < seed.length; i++) seed[i] = Math.random()
    this.a = new BufferAttribute(this.homeCloud.slice(), 3); this.b = new BufferAttribute(this.homeCloud.slice(), 3)
    dg.setAttribute('position', this.a); dg.setAttribute('aA', this.a); dg.setAttribute('aB', this.b); dg.setAttribute('aSeed', new BufferAttribute(seed, 4))
    this.dust = new Points(dg, mat(dust, { uMix: this.u.mix, uTime: this.u.time, uPx: this.u.px, uSize: { value: full ? 0.021 : 0.03 }, uOpacity: this.u.dustO, uFlow: this.u.flow }))
    this.dust.frustumCulled = false; this.dust.renderOrder = 5

    // cables from the brain to each Employee, used wherever they leave their home shell
    this.links = new Mesh(this.buildLinks(full), mat(link, { uFrom: { value: this.from }, uTo: { value: this.to }, uOn: { value: this.linkOn }, uThick: { value: 0.0075 }, uTime: this.u.time, uGlow: this.u.glow }, true))
    this.links.frustumCulled = false; this.links.renderOrder = 2
    this.parts = { back, front, wires, halos }

    // the drawn artefacts: Levels 4 to 7, and the same objects assembled at the end
    const make = (d: Drawing, o: { value: number }) => {
      const g = new Group(), lg = new BufferGeometry(), pg = new BufferGeometry(), pp: number[] = [], uv: number[] = [], sh: number[] = []
      lg.setAttribute('position', new BufferAttribute(new Float32Array(d.segs.flatMap((s) => s.slice(0, 6))), 3))
      for (const p of d.panes) for (const c of [0, 1, 2, 0, 2, 3]) { pp.push(...p.at[c]); uv.push(c === 1 || c === 2 ? 1 : 0, c > 1 ? 1 : 0); sh.push(p.shade) }
      pg.setAttribute('position', new BufferAttribute(new Float32Array(pp), 3)); pg.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); pg.setAttribute('aShade', new BufferAttribute(new Float32Array(sh), 1))
      const ps = new Mesh(pg, mat(pane, { uO: o }, false, DoubleSide)), ls = new LineSegments(lg, mat(line, { uO: o }))
      ps.renderOrder = 2.4; ls.renderOrder = 2.5; g.add(ps, ls); g.visible = false; this.world.add(g)
      return g
    }
    const lv = (level: number, d: Drawing) => { const o = { value: 0 }; this.drawings.push({ o, level, g: make(d, o) }) }
    lv(3, drawFlow()); lv(4, drawWindow(1.08)); lv(5, drawRack()); lv(5, drawWindow(0.62, 0.72)); lv(6, drawShop())
    const ko = { value: 1 }, oo = { value: 0.4 }
    const orbit: number[][] = []
    for (const r of rings(o.teams)) for (let i = 0; i < 96; i++) { const a = (i / 96) * TAU, b = ((i + 1) / 96) * TAU; orbit.push([Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(b) * r, 0, Math.sin(b) * r]) }
    this.kit = { window: make(drawWindow(), ko), shop: make(drawShop(), ko), rack: make(drawRack(), ko), orbits: make({ segs: orbit, panes: [] }, oo), oo }

    if (o.fx) {
      const rt = (depthBuffer: boolean) => new WebGLRenderTarget(4, 4, { depthBuffer, type: UnsignedByteType })
      const bl = new ShaderMaterial({ vertexShader: blur.vertex, fragmentShader: blur.fragment, uniforms: { tIn: { value: null }, uDir: { value: new Vector2() } }, depthTest: false, depthWrite: false })
      const bm = mat(bloom, { tA: { value: null }, tB: { value: null }, uStrength: { value: 0.95 } }); bm.depthTest = false
      const tri = new BufferGeometry(); tri.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
      const q = new Mesh(tri, bl), sc = new Scene(); q.frustumCulled = false; sc.add(q)
      this.fx = { inner: rt(true), a: rt(true), b: rt(false), c: rt(false), d: rt(false), scene: sc, cam: new OrthographicCamera(-1, 1, 1, -1, 0, 1), quad: q, blur: bl, bloom: bm }
      this.u.inner.value = this.fx.inner.texture; this.u.refr.value = 1; this.bloomOn = true
    }

    this.world.add(this.brain, this.beads, halos, this.links, this.dust)
    this.scene.add(this.world)
    this.ro = new ResizeObserver(() => this.resize())
    const s = { signal: this.abort.signal, passive: true }
    window.addEventListener('pointermove', (e) => this.onMove(e), s)
    this.canvas.addEventListener('pointerleave', () => this.setHover(null), s)
    this.canvas.addEventListener('click', () => { if (this.hover !== null) o.onPick?.(this.hover) }, s)
    document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()), s)
  }
  private dust: Points

  private buildLinks(full: boolean) {
    const seg = full ? 44 : 24, rad = full ? 6 : 4, I: number[] = [], T: number[] = [], Q: number[] = [], idx: number[] = []
    for (let k = 0; k < LINKS; k++) for (let s = 0; s <= seg; s++) for (let r = 0; r <= rad; r++) {
      const at = I.length; I.push(k); T.push(s / seg); Q.push((r / rad) * TAU)
      if (s < seg && r < rad) idx.push(at, at + 1, at + rad + 1, at + 1, at + rad + 2, at + rad + 1)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(I.length * 3), 3))
    g.setAttribute('aI', new BufferAttribute(new Float32Array(I), 1)); g.setAttribute('aT', new BufferAttribute(new Float32Array(T), 1)); g.setAttribute('aQ', new BufferAttribute(new Float32Array(Q), 1))
    g.setIndex(idx)
    return g
  }

  private buildWires(layout: number[][], full: boolean) {
    const pos: number[] = [], nor: number[] = [], t: number[] = [], path: number[] = [], idx: number[] = []
    const add = (pts: number[][], id: number, r: number, seg: number, tMax = 1) => {
      const curve = new CatmullRomCurve3(pts.map((p) => new Vector3(p[0], p[1], p[2])))
      const radial = full ? 5 : 3, tube = new TubeGeometry(curve, seg, r, radial, false), base = pos.length / 3
      const P = tube.getAttribute('position'), N = tube.getAttribute('normal')
      for (let i = 0; i < P.count; i++) {
        pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i))
        t.push((Math.floor(i / (radial + 1)) / seg) * tMax); path.push(id)
      }
      for (const v of Array.from(tube.getIndex()!.array)) idx.push(v + base)
      tube.dispose()
    }
    layout.forEach((node, i) => {
      const { points } = pathway(node, i + 1)
      add(points, i, 0.0085, full ? 96 : 44)
      // branches leave the main path and die out in the folds
      for (let b = 0; b < (full ? 3 : 1); b++) {
        const from = points[4 + b * 2], other = pathway(layout[(i * 5 + b * 7 + 3) % layout.length], i * 31 + b * 7 + 90).points
        let near = 0, best = 9
        other.forEach((p, k) => { const d = Math.hypot(p[0] - from[0], p[1] - from[1], p[2] - from[2]); if (k > 1 && k < 9 && d < best) { best = d; near = k } })
        const tail = other.slice(near, near + 4)
        if (tail.length > 2 && best < 0.45) add([from, ...tail], i, 0.0045, full ? 30 : 14, 0.6)
      }
    })
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3))
    g.setAttribute('aT', new BufferAttribute(new Float32Array(t), 1)); g.setAttribute('aPath', new BufferAttribute(new Float32Array(path), 1))
    g.setIndex(idx)
    return g
  }

  /** Move the canvas into a stage. Same element, same context, native scroll. */
  attach(el: HTMLElement, act: Act) {
    if (this.host === el) return
    this.detach()
    this.host = el; this.act = act; this.arrive = act === 'levels' ? 0 : 1
    if (act === 'levels') {
      this.levels ??= buildLevels(this.n, this.o.names.length)
      this.lv = this.state.level; this.seg = -1
    } else {
      this.a.set(this.homeCloud); this.b.set(this.homeCloud); this.a.needsUpdate = this.b.needsUpdate = true; this.seg = -1
      if (act === 'team' && this.state.focus !== null) this.spin = this.spin.map((v, k) => (k === this.o.teams[this.state.focus!] ? this.facing(this.state.focus!) : v))
    }
    el.append(this.canvas, this.labelBox)
    this.ro.observe(el)
    this.resize(); this.draw(0)
    el.dataset.live = '1'
    if (act === 'hero' && this.t === 0) this.pulse(false)
    this.start()
  }
  detach() {
    this.stop()
    if (!this.host) return
    this.ro.unobserve(this.host); delete this.host.dataset.live
    this.canvas.remove(); this.labelBox.remove(); this.host = null; this.setHover(null)
  }
  set(s: Partial<EngineState>) { Object.assign(this.state, s) }
  /** A front of light through the folds. Warm = a human said yes. */
  pulse(warm: boolean) { this.wave = 0.001; this.waveOn = true; this.u.warm.value = warm ? 1 : 0 }

  private start() { if (!this.raf && this.host && !document.hidden && !this.disposed) { this.last = 0; this.raf = requestAnimationFrame(this.tick) } }
  private stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.frames.length = 0 }
  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick)
    const ms = this.last ? now - this.last : 16
    this.last = now
    this.watch(ms)
    this.draw(Math.min(ms, 50) / 1000)
  }
  /** Step quality down when the device cannot hold ~50 fps over 50 frames. */
  private watch(ms: number) {
    if (ms > 250) return
    this.frames.push(ms)
    if (this.frames.length < 50) return
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length
    this.frames.length = 0
    if (avg < 20) return
    if (this.dpr > 1.15) { this.dpr = Math.max(1, this.dpr * 0.8); this.resize() }
    else if (this.bloomOn) this.bloomOn = false
    else if (this.u.refr.value) this.u.refr.value = 0
    else if (this.dpr > 0.85) { this.dpr = 0.8; this.resize() } else this.dust.geometry.setDrawRange(0, Math.floor(this.n / 2))
  }
  private resize() {
    if (!this.host) return
    const w = this.host.clientWidth, h = this.host.clientHeight
    if (!w || !h) return
    this.size = [w, h]
    this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    const tan = Math.tan((FOV * Math.PI) / 360), narrow = this.act === 'final' && w / h < 1.25
    const [fw, fh] = narrow ? [1.86, 1.98] : SHOT[this.act].frame
    this.narrow = narrow
    this.dist = Math.max(fh / tan, fw / (tan * this.camera.aspect))
    this.camera.position.z = this.dist
    this.camera.updateProjectionMatrix()
    this.u.px.value = (h * this.dpr) / (2 * tan)
    if (this.fx) {
      const W = Math.max(8, w * this.dpr), H = Math.max(8, h * this.dpr), { inner, a, b, c, d } = this.fx
      this.u.res.value.set(W, H); inner.setSize(Math.round(W * 0.7), Math.round(H * 0.7))
      for (const [t, k] of [[a, 3], [b, 3], [c, 7], [d, 7]] as const) t.setSize(Math.ceil(W / k), Math.ceil(H / k))
    }
  }

  private narrow = false
  private dist = 10

  /** Ring angle that brings Employee i to the front of their orbit, by the shorter way round. */
  private facing(i: number) {
    const t = this.o.teams[i], mates = this.o.teams.filter((x) => x === t).length, k = i - this.o.teams.indexOf(t)
    const goal = Math.PI / 2 - (k / mates) * TAU
    return goal + Math.round((this.spin[t] - goal) / TAU) * TAU
  }
  /** Where everything stands in the acts that are not the home shell or a level. */
  private stagePose(dt: number): Pose {
    const p = this.set18, n = p.nodes, { teams } = this.o, k = this.kit
    const put = (i: number, x: number, y: number, z: number, s: number) => { n[i][0] = x; n[i][1] = y; n[i][2] = z; n[i][3] = s }
    if (this.act === 'sim') {
      p.brain = [1, 1, 0, 0.55, 0]
      for (let i = 0; i < n.length; i++) {
        const row = i % 2, c = Math.floor(i / 2) - 4 + (row ? 0.5 : 0) - 0.25
        put(i, c * 0.42, -0.78 - row * 0.32 + c * c * 0.012, 0.5 - c * c * 0.035 + row * 0.28, 1.25)
      }
    } else if (this.act === 'team') {
      p.brain = [1, 0.82, 0, 0.62, 0]; k.oo.value = 0.42
      const f = this.state.focus
      for (let t = 0; t < this.spin.length; t++) {
        if (f !== null && teams[f] === t) this.spin[t] = lerp(this.spin[t], this.facing(f), 1 - Math.exp(-4.5 * dt))
        else this.spin[t] += dt * (t % 2 ? -0.035 : 0.045)
      }
      const seen = [0, 0, 0, 0]
      for (let i = 0; i < n.length; i++) {
        const t = teams[i], a = (seen[t]++ / teams.filter((x) => x === t).length) * TAU + this.spin[t], r = rings(teams)[t]
        put(i, Math.cos(a) * r, -0.34, Math.sin(a) * r, 1.35)
      }
    } else {
      const s = this.narrow, a0 = this.t * 0.05
      p.brain = s ? [1, 0.84, 0, 0.92, 0] : [1, 0.84, 0, 0.5, 0]
      const cy = p.brain[3] - 0.62, rx = s ? 1.42 : 1.5
      for (let i = 0; i < n.length; i++) { const a = (i / n.length) * TAU + a0; put(i, Math.cos(a) * rx, cy + Math.sin(a) * -0.1, Math.sin(a) * rx * 0.72, 0.95) }
      const place = (g: Group, x: number, y: number, z: number, sc: number, yaw: number) => { g.position.set(x, y, z); g.scale.setScalar(sc); g.rotation.y = yaw }
      if (s) { place(k.window, -0.98, -0.72, 0.1, 0.42, 0.24); place(k.shop, 0.98, -0.72, 0.1, 0.44, -0.24); place(k.rack, 0, -1.2, 0.2, 0.46, 0) }
      else { place(k.window, -2.3, 0.12, -0.1, 0.5, 0.34); place(k.shop, 2.3, 0.12, -0.1, 0.52, -0.34); place(k.rack, 0, -0.5, 0, 0.5, 0) }
    }
    return p
  }

  private onMove(e: PointerEvent) {
    if (!this.host || e.pointerType === 'touch') return
    const r = this.canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    this.pointer.tx = clamp(x * 2 - 1, -1.4, 1.4); this.pointer.ty = clamp(y * 2 - 1, -1.4, 1.4)
    if (this.act === 'levels' || this.act === 'final' || e.target !== this.canvas) { if (this.hover !== null) this.setHover(null); return }
    let best = 30, hit: number | null = null
    for (let i = 0; i < this.at.length; i++) {
      const p = this.project(i), d = Math.hypot(p[0] - x * r.width, p[1] - y * r.height)
      if (d < best) { best = d; hit = i }
    }
    this.setHover(hit)
  }
  private setHover(i: number | null) {
    if (i === this.hover) return
    this.hover = i; this.canvas.style.cursor = i === null ? '' : 'pointer'; this.o.onHover?.(i)
  }
  private v = new Vector3()
  private project(i: number) {
    const p = this.at[i]
    this.v.set(p[0], p[1], p[2]).applyMatrix4(this.world.matrixWorld).project(this.camera)
    return [(this.v.x + 1) / 2 * this.size[0], (1 - this.v.y) / 2 * this.size[1]]
  }

  private m4 = new Matrix4()
  private draw(dt: number) {
    this.t += dt
    const { state: s, u } = this, ease = (k: number) => 1 - Math.exp(-k * dt)
    u.time.value = this.t
    // pose: home, or a blend of two levels
    const stand = this.act === 'sim' || this.act === 'team' || this.act === 'final'
    let from = stand ? this.stagePose(dt) : this.home, to = from, k = 1
    if (this.act === 'levels' && this.levels) {
      this.lv = dt ? lerp(this.lv, s.level, ease(7)) : s.level
      const seg = Math.min(5, Math.floor(this.lv))
      if (seg !== this.seg) {
        this.seg = seg
        this.a.set(this.levels.clouds[seg]); this.b.set(this.levels.clouds[seg + 1]); this.a.needsUpdate = this.b.needsUpdate = true
      }
      from = this.levels.poses[seg]; to = this.levels.poses[seg + 1]; k = clamp(this.lv - seg)
      u.mix.value = k
    } else u.mix.value = 1
    const e = k * k * (3 - 2 * k), bp = from.brain.map((v, i) => lerp(v, to.brain[i], e))
    u.brainO.value = bp[0]; this.brain.visible = bp[0] > 0.01
    this.brain.scale.setScalar(bp[1]); this.brain.position.set(bp[2], bp[3], bp[4])
    const wires = lerp(from.wires, to.wires, e)
    u.wireO.value = clamp(bp[0]); u.grow.value = this.act === 'levels' ? (wires < 0.02 ? -1 : 0.69) : stand ? 0.69 : 1
    u.flow.value = this.act === 'levels' ? clamp(1 - this.lv * 1.6) : 0
    // on the drawn levels the points settle back and let the line-work carry the shape
    const settled = this.act === 'levels' ? clamp(1 - Math.abs(this.lv - Math.round(this.lv)) * 2.6) * clamp(this.lv - 2) : 0
    u.dustO.value = this.act === 'levels' ? 1.4 - settled * 0.7 : stand ? 0.42 : 0.62
    this.dust.scale.setScalar(stand ? bp[1] : 1); this.dust.position.set(stand ? bp[2] : 0, stand ? bp[3] : 0, stand ? bp[4] : 0)
    for (const d of this.drawings) { const v = this.act === 'levels' ? clamp(1.25 - Math.abs(this.lv - d.level) * 2.6) : 0; d.o.value = Math.min(1, v); d.g.visible = v > 0.01 }
    const K = this.kit; K.window.visible = K.shop.visible = K.rack.visible = this.act === 'final'; K.orbits.visible = this.act === 'team'; K.orbits.position.y = -0.34

    // the brain wakes when Employees are working
    u.awake.value = lerp(u.awake.value, this.act === 'final' || (this.act === 'sim' && s.active.length) ? 1 : 0.3, ease(3))
    if (this.waveOn) { this.wave += dt * 0.62; if (this.wave >= 1) { this.wave = 0; this.waveOn = false } }
    u.wave.value = this.wave

    // camera drift: slow, small, and handed to the pointer when there is one
    const p = this.pointer
    p.x = lerp(p.x, p.tx, ease(3)); p.y = lerp(p.y, p.ty, ease(3))
    const leave = this.act === 'hero' ? s.leave : 0
    const shot = SHOT[this.act], calm = shot.calm
    // each stage opens slightly wide and settles, once
    this.arrive *= Math.exp(-2.4 * dt); const ar = this.act === 'hero' && !dt ? 0 : this.arrive
    this.camera.position.z = this.dist * (1 + ar * 0.1)
    this.world.rotation.y = (Math.sin(this.t * 0.17) * 0.2 + p.x * 0.24) * calm + leave * 0.9 + shot.yaw - ar * 0.22
    this.world.rotation.x = (Math.sin(this.t * 0.13) * 0.035 + p.y * 0.11) * calm + shot.pitch + ar * 0.06
    this.world.scale.setScalar(1 + leave * 0.16)

    const spread = 1 + leave * 0.1, talks = this.act === 'hero' || this.act === 'team'
    for (let i = 0; i < this.at.length; i++) {
      const A = from.nodes[i], B = to.nodes[i], cur = this.at[i]
      for (let c = 0; c < 3; c++) cur[c] = (A[3] < 0.01 ? B[c] : B[3] < 0.01 ? A[c] : lerp(A[c], B[c], e)) * spread
      // Level 3 is the one moment a node is lit by the story itself
      const story = this.act === 'levels' && i === 0 ? clamp(1 - Math.abs(this.lv - 2) * 1.5) : 0
      const busy = this.act === 'sim' && s.active.includes(i)
      const lit = busy || (talks && s.focus === i) || this.hover === i ? 1 : story
      const on = lerp(this.on.getX(i), lit, ease(8)), sc = lerp(A[3], B[3], e) * (1 + on * 0.45)
      this.on.setX(i, on); this.haloOn.setX(i, on); this.act18[i] = lerp(this.act18[i], busy ? 1 : lit * 0.7, ease(6))
      this.m4.makeScale(sc, sc, sc).setPosition(cur[0], cur[1], cur[2]); this.beads.setMatrixAt(i, this.m4)
      this.haloPos.setXYZ(i, cur[0], cur[1], cur[2]); this.haloSize.setX(i, sc < 0.05 ? 0 : 0.3 * sc)
    }
    this.on.needsUpdate = this.haloOn.needsUpdate = this.haloPos.needsUpdate = this.haloSize.needsUpdate = this.beads.instanceMatrix.needsUpdate = true
    this.links.visible = stand
    if (stand) this.wireUp(bp)
    this.world.updateMatrixWorld()
    this.paint()
    this.placeLabels()
  }

  private wireUp(b: number[]) {
    const { active, focus } = this.state, [, s, bx, by, bz] = b
    for (let i = 0; i < LINKS; i++) {
      const F = this.from[i], T = this.to[i], node = this.at[i]
      if (node) {
        T.set(node[0], node[1] + 0.05, node[2])
        const l = Math.hypot(node[0] - bx, node[2] - bz) || 1, sim = this.act === 'sim'
        F.set(bx + (sim ? (node[0] - bx) * 0.34 : ((node[0] - bx) / l) * 0.5) * s, by - 0.42 * s, bz + (sim ? 0.1 : ((node[2] - bz) / l) * 0.6) * s)
        const lit = active.includes(i) || this.hover === i || (this.act === 'team' && focus === i)
        this.linkOn[i] = lerp(this.linkOn[i], lit ? 1 : this.act === 'final' ? 0.3 : this.act === 'sim' ? 0.2 : 0.09, 0.12)
      } else {
        // the last three run to the artefacts, and only exist in the closing shot
        const g = [this.kit.window, this.kit.shop, this.kit.rack][i - this.at.length], on = this.act === 'final' && g
        this.linkOn[i] = on ? 1 : 0
        if (!on) continue
        T.set(g.position.x, g.position.y + (g === this.kit.rack ? -0.5 : 1.15) * g.scale.x, g.position.z + (g === this.kit.rack ? 0.2 : 0))
        F.set(bx + Math.sign(g.position.x) * 0.55 * s, by - 0.3 * s, bz + 0.1)
      }
    }
  }

  /** Inside first, then the glass that bends it, then the light that spills. */
  private paint() {
    const { fx, u, parts: p, renderer: r } = this, glassy = this.brain.visible
    if (!fx) { r.render(this.scene, this.camera); return }
    const refr = u.refr.value > 0 && glassy
    if (refr) {
      p.front.visible = this.dust.visible = p.halos.visible = false; r.setRenderTarget(fx.inner); r.render(this.scene, this.camera); p.front.visible = this.dust.visible = p.halos.visible = true; p.back.visible = false
    }
    if (this.bloomOn) {
      const hidden: Object3D[] = [p.back, p.front, p.halos, this.dust, ...this.world.children.filter((c) => c instanceof Group && c !== this.brain)].filter((o) => o.visible)
      hidden.forEach((o) => { o.visible = false }); u.glow.value = 1
      r.setRenderTarget(fx.a); r.render(this.scene, this.camera)
      hidden.forEach((o) => { o.visible = true }); u.glow.value = 0
      const pass = (from: WebGLRenderTarget, to: WebGLRenderTarget, x: number, y: number) => {
        fx.quad.material = fx.blur; fx.blur.uniforms.tIn.value = from.texture; (fx.blur.uniforms.uDir.value as Vector2).set(x / from.width, y / from.height)
        r.setRenderTarget(to); r.render(fx.scene, fx.cam)
      }
      pass(fx.a, fx.b, 1, 0); pass(fx.b, fx.a, 0, 1)
      pass(fx.a, fx.c, 1.6, 0); pass(fx.c, fx.d, 0, 1.6); pass(fx.d, fx.c, 1.6, 0); pass(fx.c, fx.d, 0, 1.6)
    }
    r.setRenderTarget(null); r.render(this.scene, this.camera); p.back.visible = true
    if (this.bloomOn) {
      fx.bloom.uniforms.tA.value = fx.a.texture; fx.bloom.uniforms.tB.value = fx.d.texture; fx.quad.material = fx.bloom
      r.autoClear = false; r.render(fx.scene, fx.cam); r.autoClear = true
    }
  }

  /** Names are HTML, not textures: sharp, translatable, and free. */
  private placeLabels() {
    const { active, focus } = this.state
    const named = this.act === 'sim' ? active.at(-1) ?? null : this.act === 'levels' || this.act === 'final' ? null : focus
    const want = [...new Set([this.hover, named])].filter((i) => i !== null)
    while (this.labels.length < want.length) { const d = document.createElement('div'); d.className = 'os-label'; this.labels.push(d); this.labelBox.append(d) }
    this.labels.forEach((d, i) => {
      if (i >= want.length) { d.style.opacity = '0'; return }
      const n = want[i], [x, y] = this.project(n)
      if (d.textContent !== this.o.names[n]) d.textContent = this.o.names[n]
      const w = d.offsetWidth, left = x + 16 + w > this.size[0] ? x - 16 - w : x + 16
      d.style.opacity = '1'; d.style.transform = `translate(${Math.max(4, left).toFixed(1)}px,${(y - 14).toFixed(1)}px)`
    })
  }

  /** For the poster export script only: draw one exact frame. */
  still(level: number, time: number) { this.stop(); this.state.level = level; this.t = time; this.arrive = 0; this.pointer.x = this.pointer.y = 0; this.draw(0); this.draw(0) }

  dispose() {
    this.disposed = true; this.detach(); this.abort.abort(); this.ro.disconnect()
    this.scene.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); (m.material as ShaderMaterial | undefined)?.dispose?.() })
    if (this.fx) for (const t of [this.fx.inner, this.fx.a, this.fx.b, this.fx.c, this.fx.d]) t.dispose()
    this.renderer.dispose()
  }
}
