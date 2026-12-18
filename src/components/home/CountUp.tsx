'use client'
import { useEffect, useRef } from 'react'

// Counts the number inside `text` up from zero, once, the first time it
// scrolls into view. `text` is the finished string exactly as site.ts gives
// it ("400+", "PKR 9M", "4,377", "48.0"); the server HTML carries it whole,
// so crawlers, no-JS visitors and reduced-motion visitors see the real
// figure and nothing moves. Only the digits change while it runs: the width
// is locked to the finished width first, so the text around it never shifts.
const DURATION_MS = 1800
const NUMBER = /\d[\d,]*(?:\.\d+)?/

export default function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = text.match(NUMBER)
    if (!el || !match) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return
    }
    const raw = match[0]
    const target = Number(raw.replace(/,/g, ''))
    const decimals = raw.includes('.') ? raw.split('.')[1].length : 0
    const grouped = raw.includes(',')
    const before = text.slice(0, match.index)
    const after = text.slice((match.index ?? 0) + raw.length)
    const format = (n: number) =>
      before +
      n.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouped,
      }) +
      after

    let raf = 0
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        observer.disconnect()
        el.style.minWidth = `${el.getBoundingClientRect().width}px`
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION_MS, 1)
          el.textContent = t < 1 ? format(target * (1 - Math.pow(1 - t, 3))) : text
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = text
    }
  }, [text])

  return <span ref={ref} className="count-up">{text}</span>
}
