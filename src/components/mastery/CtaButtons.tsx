'use client'
import { track } from '@/lib/track'

/** The two calls to action on /mastery, with their GA4 events (owner spec,
 *  19 Dec 2026).
 *
 *  Every Enrol button fires `enrol_click` and every WhatsApp button fires
 *  `whatsapp_click`, each with `{section, location}`: `section` is the
 *  section number in MASTERY-CONVERSION-COPY.md (1 to 12), and 0 for the two
 *  that sit outside the sections, the in-page nav and the phone sticky bar.
 *  The older events fire alongside (`begin_enrol`, `whatsapp_cta_click`) so
 *  the GA4 history and any conversion built on them carry on unbroken. */
type Common = { section: number; location: string; className?: string; style?: React.CSSProperties; children?: React.ReactNode }

export function EnrolButton({ href, section, location, small = false, className, style, children = 'Enrol now' }: Common & { href: string; small?: boolean }) {
  return (
    <a
      className={className ?? `btn btn-gold${small ? ' btn-sm' : ''}`}
      style={style}
      href={href}
      onClick={() => {
        track('enrol_click', { section, location })
        track('begin_enrol', { cta: 'enrol_now', location })
      }}
    >{children}</a>
  )
}

export function WhatsAppButton({ href, section, location, className = 'btn btn-gold', style, children = 'Talk to Zara on WhatsApp', label }: Common & { href: string; label?: string }) {
  return (
    <a
      className={className}
      style={style}
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      onClick={() => {
        track('whatsapp_click', { section, location })
        track('whatsapp_cta_click', { cta: `mastery_${location}_zara` })
      }}
    >{children}</a>
  )
}

/** One of the two hero cards (Part 1, Part 2). A plain in-page link, so it
 *  works without JavaScript; the click also fires `hero_part_click` with
 *  `{part}`. Smooth scrolling comes from the stylesheet, and is off under
 *  reduced motion. */
export function HeroPartLink({ part, href, children }: { part: 1 | 2; href: string; children: React.ReactNode }) {
  return (
    <a className="hero-part" href={href} onClick={() => track('hero_part_click', { part })}>{children}</a>
  )
}
