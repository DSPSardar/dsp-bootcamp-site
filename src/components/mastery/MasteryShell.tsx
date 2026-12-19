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
            <a href={socials.facebook} target="_blank" rel="noopener">Facebook</a>
            {' · '}<a href={socials.youtube} target="_blank" rel="noopener">YouTube</a>
            {' · '}<a href={socials.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </span>
          <span><Link href="/mastery">AI Mastery</Link> · <Link href="/about">About</Link> · <Link href="/sardar-ghaffar">Sardar Ghaffar</Link> · <Link href="/agents/case-studies">Case studies</Link> · <Link href="/blog">Free lessons on the blog</Link> · <Link href="/contact">Contact</Link></span>
        </div></footer>
      </div>
    </>
  )
}
