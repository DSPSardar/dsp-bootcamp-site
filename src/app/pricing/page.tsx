// src/app/pricing/page.tsx — DSP's one product, one price.
// Owner rule (Sardar, 19 Dec 2026): "keep only one product, one price —
// AI Mastery". DSP sells and teaches everything for PKR 30,000. The AI
// Employee agency packages ($500/$199, $1,000/$349, $1,500/$599, Emma
// $750/$299) are retired: never publish them again. The price is read from
// `mastery` in src/config/site.ts, so this page, the meta description and
// the schema always agree with /mastery.
import type { Metadata } from 'next'
import { ORGANIZATION_ID, breadcrumbLd as breadcrumbLd_build, faqPageLd } from '@/lib/schema'
import { COURSE_ID } from '@/app/mastery/schema'
import { PAGE_LAST_MODIFIED } from './seo'
import Link from 'next/link'
import SiteShell from '@/components/site/SiteShell'
import { CheckIcon } from '@/components/home/icons'
import { mastery, site } from '@/config/site'
import { ogImage } from '@/lib/og'

const ANSWER =
  `DSP sells one product at one price: ${mastery.shortName}, ${mastery.priceDisplay} one-time, with ${mastery.access.toLowerCase()} access. It includes everything: an AI Brain with 18 AI Employees, the AI Branding System, and ${mastery.modules} modules that teach you to build websites and AI agents yourself, in Urdu and English, with no coding needed. There is no monthly fee and no other package.`

const TITLE = `DSP Pricing: One Product, One Price, ${mastery.priceDisplay}`

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: ANSWER,
  alternates: { canonical: '/pricing' },
  openGraph: {
    type: 'website',
    url: '/pricing',
    title: TITLE,
    description: ANSWER,
    images: [ogImage(TITLE, '/pricing')],
  },
}

// One Offer, pointing at the Course node that /mastery publishes, so there is
// one product entity on the site and one price for it.
const offerLd = {
  '@context': 'https://schema.org',
  '@type': 'Offer',
  '@id': `${site.url}/pricing#offer`,
  name: mastery.shortName,
  description: ANSWER,
  price: mastery.pricePkr,
  priceCurrency: 'PKR',
  url: `${site.url}${mastery.url}`,
  itemOffered: { '@id': COURSE_ID },
  offeredBy: { '@id': ORGANIZATION_ID },
}

const webPageLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${site.url}/pricing#webpage`,
  url: `${site.url}/pricing`,
  name: TITLE,
  description: ANSWER,
  inLanguage: 'en',
  dateModified: PAGE_LAST_MODIFIED,
  publisher: { '@id': ORGANIZATION_ID },
  about: { '@id': COURSE_ID },
}

const breadcrumbLd = breadcrumbLd_build([{ name: 'Pricing', path: '/pricing' }])

const included = [
  'Part 1, your AI workforce: an AI Brain with 18 AI Employees, working for you from day one',
  'The AI Branding System, 15 steps',
  `Part 2, build it yourself: ${mastery.modules} modules, from your first website to production-ready AI agents`,
  '30 days with a supervisor',
  `${mastery.access} access`,
  'Urdu and English, no coding needed',
]

const faqs = [
  { q: 'How much does DSP cost?', a: ANSWER },
  {
    q: 'Is there a monthly fee?',
    a: `No. ${mastery.priceDisplay} is paid once. There is no subscription, setup fee or second package.`,
  },
  {
    q: 'Are the AI Employees sold separately?',
    a: `No. The AI Brain with 18 AI Employees is part of ${mastery.shortName}. DSP has one product and one price.`,
  },
  { q: 'How do I pay?', a: 'Bank transfer, JazzCash or Easypaisa.' },
  { q: 'Can I get a refund?', a: `Yes. ${mastery.refundPolicy}` },
]

export default function PricingPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* ============ 1 · HERO ============ */}
      <section className="hero-dark">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span className="sep">→</span>Pricing
          </nav>
          <p className="eyebrow">Course nahin, system.</p>
          <h1>One product. <em>One price.</em></h1>
          <p className="sub">{ANSWER}</p>
        </div>
      </section>

      {/* ============ 2 · THE ONE PLAN ============ */}
      <section>
        <div className="wrap">
          <div className="card tier gold" id="mastery" style={{ maxWidth: '36rem', margin: '0 auto' }}>
            <h2>{mastery.shortName}</h2>
            <p className="price">{mastery.priceDisplay}<small> one-time</small></p>
            <ul className="check-list">
              {included.map((f) => (
                <li key={f}><CheckIcon /> {f}</li>
              ))}
            </ul>
            <div className="hero-ctas">
              <Link className="btn btn-gold" href={`${mastery.url}/enrol`}>Enrol now</Link>
              <Link className="btn btn-ghost" href={mastery.url}>See what&apos;s inside →</Link>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '.95rem' }}>
              Bank transfer · JazzCash · Easypaisa. {mastery.refundPolicy}
            </p>
          </div>
        </div>
      </section>

      {/* ============ 3 · FAQ ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">FAQ</p>
            <h2>Price questions, answered.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
