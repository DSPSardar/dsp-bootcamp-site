'use client'
// React's side of the stage: decides whether this device gets WebGL at all,
// loads the engine late, and moves it between the anchors on the page. Every
// anchor holds a still image rendered from the same scene, so the page is
// complete before (and without) the 3D.
import { useEffect, useRef, type ReactNode } from 'react'
import type { Act, BrainEngine, EngineState } from './engine/engine'

type Anchor = { el: HTMLElement; act: Act; seen: number }
const anchors = new Set<Anchor>()
const pickers = new Set<(i: number) => void>()
let engine: BrainEngine | null = null
let failed = false
const pending: Partial<EngineState> = {}

export const stage = {
  set(s: Partial<EngineState>) { Object.assign(pending, s); engine?.set(s) },
  pulse(warm: boolean) { engine?.pulse(warm) },
  onPick(fn: (i: number) => void) { pickers.add(fn); return () => { pickers.delete(fn) } },
}
const choose = () => {
  if (!engine) return
  let best: Anchor | null = null
  for (const a of anchors) if (a.seen > 0 && (!best || a.seen > best.seen)) best = a
  if (best) engine.attach(best.el, best.act); else engine.detach()
}

/** null = stills only. Affordable phones get the light tier; data saver, 2G/3G, very small memory and reduced motion get the stills. */
function tier(): 'full' | 'light' | null {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }
  if (new URLSearchParams(location.search).get('stage') === 'still') return null
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  if (nav.connection?.saveData || /2g|3g/.test(nav.connection?.effectiveType ?? '')) return null
  if ((nav.deviceMemory ?? 8) < 3 || (nav.hardwareConcurrency ?? 8) < 4) return null
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    if (!gl) return null
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  } catch { return null }
  return matchMedia('(max-width: 820px), (pointer: coarse)').matches || (nav.deviceMemory ?? 8) < 6 ? 'light' : 'full'
}

export function StageHost({ names, teams, children }: { names: string[]; teams: number[]; children: ReactNode }) {
  useEffect(() => {
    let dead = false, started = false
    const load = async () => {
      if (started || failed) return
      started = true; off()
      const t = tier()
      if (!t) return
      try {
        const { BrainEngine } = await import('./engine/engine')
        if (dead) return
        engine = new BrainEngine({ tier: t, fx: t === 'full' || ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) >= 6, names, teams, onPick: (i) => pickers.forEach((f) => f(i)) })
        engine.canvas.addEventListener('webglcontextlost', () => { failed = true; engine?.dispose(); engine = null }, { once: true })
        if (process.env.NODE_ENV !== 'production' || location.search.includes('stage=export')) (window as unknown as { __os: unknown }).__os = engine
        engine.set(pending); choose()
      } catch (e) { failed = true; console.warn('[mastery-os] 3D unavailable, stills stay', e) }
    }
    const evs = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown'] as const
    const off = () => { evs.forEach((e) => removeEventListener(e, load)); clearTimeout(timer) }
    evs.forEach((e) => addEventListener(e, load, { passive: true }))
    // someone who only looks still gets it: after the page has gone quiet
    const timer = setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(() => load(), { timeout: 1500 }) : load()), 2600)
    return () => { dead = true; off(); engine?.dispose(); engine = null }
  }, [names, teams])
  return <>{children}</>
}

export function StageAnchor({ act, className, children }: { act: Act; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const a: Anchor = { el, act, seen: 0 }
    anchors.add(a)
    const io = new IntersectionObserver(([e]) => { a.seen = e.isIntersecting ? e.intersectionRect.height : 0; choose() }, { threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1] })
    io.observe(el)
    return () => { io.disconnect(); anchors.delete(a); choose() }
  }, [act])
  return <div ref={ref} className={`os-stage ${className ?? ''}`} data-act={act}>{children}</div>
}
