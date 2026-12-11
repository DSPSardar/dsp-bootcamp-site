// src/components/Footer.tsx
import Link from 'next/link'
import FooterLogo from './FooterLogo'
import { footerGuides, pillars, site } from '@/config/site'

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--line)',
        padding: '3rem 1.25rem',
        marginTop: '4rem',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <FooterLogo />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: 'var(--text)',
              fontSize: '0.9375rem',
            }}
          >
            Digital Services Program
          </span>
        </div>

        {/* Footer tagline — the same line SiteFooter shows (site.ts `footerTagline`). */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            color: 'var(--muted)',
            width: '100%',
            margin: 0,
          }}
        >
          {site.footerTagline}
        </p>

        {/* Links */}
        <nav
          aria-label="Footer navigation"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem 1.5rem' }}
        >
          {/* /agents and /channelops left the header at the Phase 2 nav
              rebuild (blueprint §2) — they stay reachable from here. */}
          {[
            { label: 'AI Branding System', href: '/ai-brain' },
            { label: '16 AI Employees', href: '/ai-employees' },
            { label: 'AI Employees', href: '/ai-employees' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'AI Mastery', href: '/mastery' },
            { label: 'Case Studies', href: '/agents/case-studies' },
            { label: 'Custom agent builds', href: '/agents' },
            { label: 'ChannelOps', href: '/channelops' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' },
            { label: 'DSP Agent Hub', href: 'https://dspagenthub.com/', external: true },
            {
              label: 'WhatsApp',
              href: 'https://wa.me/923420580864',
              external: true,
            },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--muted)',
                textDecoration: 'none',
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="#top"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'var(--muted)',
              textDecoration: 'none',
            }}
          >
            Back to top ↑
          </a>
        </nav>

        {/* Guides — the same registry the company footer uses
            (src/config/site.ts `guides`). The blog and /contact render this
            footer, not SiteFooter, so without this row the crawled blog
            posts gave the guides no path at all. */}
        {footerGuides.length > 0 && (
          <nav
            aria-label="DSP guides"
            style={{
              width: '100%',
              borderTop: '1px solid var(--line)',
              paddingTop: '1.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem 1.25rem',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Guides
            </span>
            {footerGuides.map((g) => (
              <Link
                key={g.path}
                href={g.path}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  color: 'var(--muted)',
                  textDecoration: 'none',
                }}
              >
                {g.title}
              </Link>
            ))}
          </nav>
        )}

        {/* Fundamentals — the eight blog pillars (src/config/site.ts
            `pillars`), the same row SiteFooter renders. This footer is the
            one every blog post and /contact render, so it is the
            surface Google already visits: the pillars need to be linked from
            here most of all. */}
        <nav
          aria-label="DSP fundamentals"
          style={{
            width: '100%',
            borderTop: '1px solid var(--line)',
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.4rem 1.25rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Fundamentals
          </span>
          {pillars.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: 'var(--muted)',
                textDecoration: 'none',
              }}
            >
              {p.label}
            </Link>
          ))}
        </nav>

        {/* Legal */}
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--muted)',
            width: '100%',
            textAlign: 'center',
            marginTop: '1rem',
          }}
        >
          © 2026 DSP · digitalservicesprogram.com · SECP Registered
        </p>
      </div>
    </footer>
  )
}

