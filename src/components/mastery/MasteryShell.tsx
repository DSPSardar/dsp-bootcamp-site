// src/components/mastery/MasteryShell.tsx — the /mastery look for every main
// page (owner ruling 19 Dec 2026: "pori website ka content must be like the
// /mastery page"). Same site header bar, same .page-mastery scope and
// stylesheet, same footer. Pages pass their own sections as children.
import Link from 'next/link'
import { agency, site, socials } from '@/config/site'
import SiteHeader from '@/components/site/SiteHeader'
import { EnrolButton, WhatsAppButton } from '@/components/mastery/CtaButtons'
import '@/app/site.css'
import '@/app/mastery/mastery.css'

export const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
export const MASTERY_HREF = '/mastery'

/** The one main action on every page outside /mastery: see the product. */
export function SeeMastery({ location, label = 'See AI Mastery', small = false }: { location: string; label?: string; small?: boolean }) {
  return <EnrolButton href={MASTERY_HREF} section={0} location={location} small={small}>{label}</EnrolButton>
}

/** The second action: WhatsApp, on Zara's number. */
export function TalkToZara({ location, label = 'Talk to Zara on WhatsApp' }: { location: string; label?: string }) {
  return <WhatsAppButton href={ZARA_HREF} section={0} location={location} className="btn btn-ghost">{label}</WhatsAppButton>
}

export default function MasteryShell({ children, navTitle, navLinks = [] }: {
  children: React.ReactNode
  navTitle: string
  navLinks?: { href: string; label: string }[]
}) {
  return (
    <>
      <div className="dsp-site mastery-sitebar"><SiteHeader /></div>
      <div className="page-mastery" id="top">
        <nav className="nav"><div className="wrap">
          <a className="logo" href="#top">DSP <span>·</span> {navTitle}</a>
          <div className="navlinks">
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
          <div className="nav-cta"><SeeMastery location="nav" small /></div>
        </div></nav>
        <main>{children}</main>
        <footer><div className="wrap">
          <span>© 2026 <Link href="/">{site.companyLine}</Link> · WhatsApp <a href={ZARA_HREF} target="_blank" rel="noopener">{site.whatsappDisplay}</a> · <a href={`mailto:${site.email}`}>{site.email}</a></span>
          <span className="foot-social">
              <a href={socials.facebook} target="_blank" rel="noopener" aria-label="DSP on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.200-.1-2.200-.1-2.200 0-3.700 1.300-3.700 3.800v2.400H8.100v3h2.500V21z"/></svg></a>
              <a href={socials.youtube} target="_blank" rel="noopener" aria-label="DSP on YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg></a>
              <a href={socials.linkedin} target="_blank" rel="noopener" aria-label="DSP on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h2.900v1.700c.5-1 1.700-2 3.500-2 3.600 0 4.600 2.300 4.600 5.500V21h-3v-6.200c0-1.500-.5-2.500-1.900-2.500-1.500 0-2.100 1-2.100 2.500V21H9z"/></svg></a>
            </span>
          <span><Link href="/mastery">AI Mastery</Link> · <Link href="/about">About</Link> · <Link href="/sardar-ghaffar">Sardar Ghaffar</Link> · <Link href="/agents/case-studies">Case studies</Link> · <Link href="/blog">Free lessons on the blog</Link> · <Link href="/contact">Contact</Link></span>
        </div></footer>
      </div>
    </>
  )
}
