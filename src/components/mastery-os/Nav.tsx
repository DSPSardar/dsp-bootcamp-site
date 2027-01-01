'use client'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { SITE_NAV } from '@/content/nav'

const LINKS = [['stories', 'Stories'], ['ai-team', 'AI team'], ['curriculum', 'Curriculum'], ['levels', 'One project'], ['price', 'Price'], ['faq', 'FAQ']] as const
// Home, then the same menu as every other page (src/content/nav.ts).
const SITE = [['/', 'Home'], ...SITE_NAV.map((l) => [l.href, l.label])] as [string, string][]

/** One bar. It knows where you are, and the menu holds the rest of the site. */
export default function Nav({ enrol, zara }: { enrol: ReactNode; zara: ReactNode }) {
  const [here, setHere] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setHere(e.target.id) }), { rootMargin: '-45% 0px -50%' })
    document.querySelectorAll<HTMLElement>('.os main > section[id], .os main > header[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  const close = () => document.getElementById('os-menu')?.hidePopover?.()
  return (
    <nav className="os-nav" aria-label="Mastery">
      <a className="os-logo" href="#top"><b>DSP</b><span>AI Agent Mastery</span></a>
      <ul>{LINKS.map(([id, t]) => <li key={id}><a href={`#${id}`} aria-current={here === id ? 'location' : undefined}>{t}</a></li>)}</ul>
      <div className="os-nav-end">{enrol}<button type="button" popoverTarget="os-menu" aria-label="Menu"><i /><i /></button></div>
      <div id="os-menu" popover="auto">
        <div><p>On this page</p><ul>{LINKS.map(([id, t]) => <li key={id}><a href={`#${id}`} onClick={close}>{t}</a></li>)}</ul></div>
        <div><p>Digital Services Program</p><ul>{SITE.map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></div>
        <div className="os-menu-cta">{zara}</div>
      </div>
    </nav>
  )
}
