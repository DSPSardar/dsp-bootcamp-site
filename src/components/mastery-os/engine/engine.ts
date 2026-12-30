// One WebGL context for the whole page. The canvas element physically moves
// into whichever stage is on screen (hero → simulator → team → levels → end),
// so it scrolls natively with the page, draws only its own box, and nothing
// runs while a text section is on screen.
import {
  BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, CustomBlending, FrontSide, Group, IcosahedronGeometry,
  InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor, PerspectiveCamera, Points, Scene,
  ShaderMaterial, TubeGeometry, Vector3, WebGLRenderer, type Side,
} from 'three'
import { buildBrain, nodeLayout, pathway } from './brain'
import { brainCloud, buildLevels, type Pose } from './formations'
import { bead, dust, glass, halo, wire } from './shaders'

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
  names: string[]
  teams: number[]
  onHover?: (i: number | null) => void
  onPick?: (i: number) => void
}

const FOV = 26
// half-width and half-height each act must keep in frame
const FRAME: Record<Act, [number, number]> = { hero: [1.82, 1.56], sim: [1.82, 1.56], team: [1.82, 1.56], levels: [2.35, 1.66], final: [1.82, 1.56] }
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
    grow: { value: 1 }, mix: { value: 1 }, dustO: { value: 1 }, flow: { value: 0 }, act: { value: this.act18 },
  }
  private at: number[][]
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
    const gu = (back: number) => ({ uOpacity: this.u.brainO, uWave: this.u.wave, uWarm: this.u.warm, uAwake: this.u.awake, uBack: { value: back } })
    const back = new Mesh(g, mat(glass, gu(1), false, BackSide)), front = new Mesh(g, mat(glass, gu(0), true))
    back.renderOrder = 0; front.renderOrder = 1

    // copper pathways, merged into one draw call
    const wires = new Mesh(this.buildWires(layout, full), mat(wire, { uTime: this.u.time, uOpacity: this.u.wireO, uGrow: this.u.grow, uAct: this.u.act }, true))
    wires.renderOrder = 2
    this.brain.add(back, front, wires)

    const teams = new Float32Array(o.teams)
    const bg = new IcosahedronGeometry(0.047, full ? 3 : 2)
    this.on = new InstancedBufferAttribute(new Float32Array(teams.length), 1)
    bg.setAttribute('aOn', this.on); bg.setAttribute('aTeam', new InstancedBufferAttribute(teams, 1))
    this.beads = new InstancedMesh(bg, mat(bead, {}, true), teams.length)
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

    this.world.add(this.brain, this.beads, halos, this.dust)
    this.scene.add(this.world)
    this.ro = new ResizeObserver(() => this.resize())
    const s = { signal: this.abort.signal, passive: true }
    window.addEventListener('pointermove', (e) => this.onMove(e), s)
    this.canvas.addEventListener('pointerleave', () => this.setHover(null), s)
    this.canvas.addEventListener('click', () => { if (this.hover !== null) o.onPick?.(this.hover) }, s)
    document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()), s)
  }
  private dust: Points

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
    this.host = el; this.act = act
    if (act === 'levels') {
      this.levels ??= buildLevels(this.n, this.o.names.length)
      this.lv = this.state.level; this.seg = -1
    } else {
      this.a.set(this.homeCloud); this.b.set(this.homeCloud); this.a.needsUpdate = this.b.needsUpdate = true; this.seg = -1
      this.at = this.home.nodes.map((p) => [...p])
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
    if (this.dpr > 0.85) { this.dpr = Math.max(0.8, this.dpr * 0.8); this.resize() } else this.dust.geometry.setDrawRange(0, Math.floor(this.n / 2))
  }
  private resize() {
    if (!this.host) return
    const w = this.host.clientWidth, h = this.host.clientHeight
    if (!w || !h) return
    this.size = [w, h]
    this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    const [fw, fh] = FRAME[this.act], tan = Math.tan((FOV * Math.PI) / 360)
    this.camera.position.z = Math.max(fh / tan, fw / (tan * this.camera.aspect))
    this.camera.updateProjectionMatrix()
    this.u.px.value = (h * this.dpr) / (2 * tan)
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
    let from = this.home, to = this.home, k = 1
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
    u.wireO.value = clamp(bp[0]); u.grow.value = this.act === 'levels' ? (wires < 0.02 ? -1 : 0.69) : 1
    u.flow.value = this.act === 'levels' ? clamp(1 - this.lv * 1.6) : 0
    u.dustO.value = this.act === 'levels' ? 1.4 : 0.95

    // the brain wakes when Employees are working
    u.awake.value = lerp(u.awake.value, s.active.length ? 1 : 0.3, ease(3))
    if (this.waveOn) { this.wave += dt * 0.62; if (this.wave >= 1) { this.wave = 0; this.waveOn = false } }
    u.wave.value = this.wave

    // camera drift: slow, small, and handed to the pointer when there is one
    const p = this.pointer
    p.x = lerp(p.x, p.tx, ease(3)); p.y = lerp(p.y, p.ty, ease(3))
    const leave = this.act === 'hero' ? s.leave : 0
    const calm = this.act === 'levels' ? 0.45 : 1
    this.world.rotation.y = (Math.sin(this.t * 0.17) * 0.2 + p.x * 0.24) * calm + leave * 0.9
    this.world.rotation.x = (Math.sin(this.t * 0.13) * 0.035 + p.y * 0.11) * calm + (this.act === 'levels' ? 0.05 : 0)
    this.world.scale.setScalar(1 + leave * 0.16)

    const spread = 1 + leave * 0.1, talks = this.act === 'hero' || this.act === 'team'
    for (let i = 0; i < this.at.length; i++) {
      const A = from.nodes[i], B = to.nodes[i], cur = this.at[i]
      for (let c = 0; c < 3; c++) cur[c] = (A[3] < 0.01 ? B[c] : B[3] < 0.01 ? A[c] : lerp(A[c], B[c], e)) * spread
      // Level 3 is the one moment a node is lit by the story itself
      const story = this.act === 'levels' && i === 0 ? clamp(1 - Math.abs(this.lv - 2) * 1.5) : 0
      const lit = s.active.includes(i) || (talks && s.focus === i) || this.hover === i ? 1 : story
      const on = lerp(this.on.getX(i), lit, ease(8)), sc = lerp(A[3], B[3], e) * (1 + on * 0.45)
      this.on.setX(i, on); this.haloOn.setX(i, on); this.act18[i] = lerp(this.act18[i], s.active.includes(i) ? 1 : lit * 0.7, ease(6))
      this.m4.makeScale(sc, sc, sc).setPosition(cur[0], cur[1], cur[2]); this.beads.setMatrixAt(i, this.m4)
      this.haloPos.setXYZ(i, cur[0], cur[1], cur[2]); this.haloSize.setX(i, sc < 0.05 ? 0 : 0.3 * sc)
    }
    this.on.needsUpdate = this.haloOn.needsUpdate = this.haloPos.needsUpdate = this.haloSize.needsUpdate = this.beads.instanceMatrix.needsUpdate = true
    this.world.updateMatrixWorld()
    this.renderer.render(this.scene, this.camera)
    this.placeLabels()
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
  still(level: number, time: number) { this.stop(); this.state.level = level; this.t = time; this.pointer.x = this.pointer.y = 0; this.draw(0); this.draw(0) }

  dispose() {
    this.disposed = true; this.detach(); this.abort.abort(); this.ro.disconnect()
    this.scene.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); (m.material as ShaderMaterial | undefined)?.dispose?.() })
    this.renderer.dispose()
  }
}
