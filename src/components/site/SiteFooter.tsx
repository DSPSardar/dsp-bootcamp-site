import Link from 'next/link'
import { agency, footerGuides, pillars, site, socials } from '@/config/site'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="foot-brand"><img className="brand-mark" src="/logo.svg" alt="" width={32} height={32} /> Digital Services Program</p>
            <p>{site.footerTagline}</p>
            <address style={{ marginTop: '.9rem', fontStyle: 'normal' }}>{site.addressLine}<br />
              <a href={`mailto:${site.email}`}>{site.email}</a><br />
              <a href={`tel:+${site.whatsappNumber}`}>{site.whatsappDisplay}</a> (call &amp; WhatsApp)</address>
          </div>
          <div>
            <h3>AI Employees</h3>
            <ul>
              <li><Link prefetch={false} href="/ai-brain">AI Branding System</Link></li>
              <li><Link prefetch={false} href="/ai-employees">16 AI Employees</Link></li>
              <li><Link prefetch={false} href="/ai-employees">AI Employees</Link></li>
              <li><a href={agency.hubUrl} rel="noopener">{agency.hubName} ↗</a></li>
              <li><Link prefetch={false} href="/pricing">Pricing</Link></li>
              <li><Link prefetch={false} href="/agents">Custom agent builds</Link></li>
              <li><Link prefetch={false} href="/agents/restaurant-ai">Restaurant AI</Link></li>
              <li><Link prefetch={false} href="/channelops">ChannelOps</Link></li>
              <li><Link prefetch={false} href="/agents/case-studies">Case studies</Link></li>
            </ul>
          </div>
          <div>
            <h3>Learn</h3>
            <ul>
              <li><Link prefetch={false} href="/mastery">AI Agent Mastery</Link></li>
              <li><Link prefetch={false} href="/channelops#course">ChannelOps training</Link></li>
            </ul>
            {footerGuides.length > 0 && (
              <>
                {/* Query-shaped guides (Corroboration Engine) — registry in site.ts `guides`: live ones with footer:true (the framework sub-pages are linked from their parent guides instead) */}
                <h3 style={{ marginTop: '1.4rem' }}>Guides</h3>
                <ul>
                  {footerGuides.map((g) => (
                    <li key={g.path}><Link prefetch={false} href={g.path}>{g.title}</Link></li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><Link prefetch={false} href="/about">About DSP</Link></li>
              <li><Link prefetch={false} href="/sardar-ghaffar">Sardar Ghaffar</Link></li>
              <li><Link prefetch={false} href="/blog">Blog</Link></li>
              {/* History entry, not an offer — owner ruling 2026-08-30 */}
              <li><Link prefetch={false} href="/academy/bootcamp">The Agentic Lab (2025–2026)</Link></li>
              <li><Link prefetch={false} href="/survey">Pakistan AI Skills Survey 2026</Link></li>
              <li><Link prefetch={false} href="/contact">Contact</Link></li>
              <li><a href={socials.youtube}>YouTube</a></li>
              <li><a href={socials.tiktok}>TikTok</a></li>
              <li><a href={socials.facebook}>Facebook</a></li>
              <li><a href={socials.instagram}>Instagram</a></li>
              <li><a href={socials.linkedin}>LinkedIn</a></li>
            </ul>
          </div>
        </div>
        {/* Fundamentals — the eight blog pillars (site.ts `pillars`).
            Search Console, 18 Sep 2026: every non-blog URL is indexed, but
            only 9 of 43 posts are and 30 sit at "Discovered — currently not
            indexed". Neither footer linked a single post, so the crawled
            surface had no path down into them. A site-wide row gives each
            pillar ~40 inbound internal links. Full width rather than a fifth
            column: the labels are sentences, and the four columns above are
            already full. */}
        <nav className="foot-reading" aria-label="Fundamentals">
          <h3>Fundamentals</h3>
          <ul>
            {pillars.map((p) => (
              <li key={p.path}><Link prefetch={false} href={p.path}>{p.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="foot-legal">
          <span>© 2026 Digital Services Program · SECP-registered company</span>
          <span>DSP builds AI Employees for business — and teaches you how to build them.</span>
        </div>
      </div>
    </footer>
  )
}
