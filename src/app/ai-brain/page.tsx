// src/app/ai-brain/page.tsx — the AI Branding System: one AI Brain and its
// 16 AI Employees (launched 11 Dec 2026).
//
// Copy is WEBSITE-CONTENT.md section 3, word for word. The page wears the
// /mastery visual shell exactly like /ai-employees: ../mastery/mastery.css and
// ../ai-employees/ai-employees.css are imported read-only, no new styles.
// Rules: no price anywhere on this page; every main button reads "Get the AI
// Branding System" and goes to /mastery; "Talk to Zara" is the second button.
// The employee count comes from src/content/mastery/ai-brain.json (the pack
// students download), and every DSP figure from src/config/site.ts.
import type { Metadata } from 'next'
import Link from 'next/link'
import brain from '@/content/mastery/ai-brain.json'
import { ORGANIZATION_ID, breadcrumbLd as breadcrumbLd_build, faqPageLd } from '@/lib/schema'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import TrackedLink from '@/components/site/TrackedLink'
import MasteryClient from '@/app/mastery/MasteryClient'
import { COURSE_ID } from '@/app/mastery/schema'
import { agency, distribution, site } from '@/config/site'
import { PAGE_LAST_MODIFIED, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import '@/app/site.css'
import '@/app/mastery/mastery.css'
import '@/app/ai-employees/ai-employees.css'

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: '/ai-brain' },
  openGraph: {
    type: 'website',
    url: '/ai-brain',
    siteName: site.name,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [{ url: '/og-card.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION, images: ['/og-card.png'] },
}

const N = brain.pack.employees
const MAIN_LABEL = 'Get the AI Branding System'
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`

// 3.4 · The 16 AI Employees, one line each.
const TEAMS: { name: string; people: [string, string][] }[] = [
  {
    name: 'Get clients',
    people: [
      ['Outreach Expert', 'finds the right prospects and drafts the first message.'],
      ['Competitor Analyst', 'studies your competitors and shows the gap you can win.'],
      ['Proposal Writer', 'turns a call into a clear proposal with a price.'],
      ['Follow-up Manager', 'tracks every lead and drafts the next message, so nobody is forgotten.'],
    ],
  },
  {
    name: 'Marketing and brand',
    people: [
      ['Content Creator', 'posts, scripts, captions and emails in your voice.'],
      ['Social Growth Strategist', 'what to post, when, and why.'],
      ['YouTube Growth Strategist', 'video ideas, titles, descriptions and thumbnails.'],
      ['Ads Reviewer', 'reads your ad results and says what to stop, keep and test.'],
      ['SEO & AI Search Specialist', 'gets you found on Google, on Google Maps, and in answers from ChatGPT, Gemini and Perplexity.'],
      ['Brand Designer', 'your logo, colours and brand rules, kept in one place.'],
      ['Poster Designer', 'clean, on-brand posters and social graphics.'],
      ['Video Editor', 'turns raw recordings into clean videos and short clips.'],
    ],
  },
  {
    name: 'Run the business',
    people: [
      ['Personal Assistant', 'plans your day and prepares you for meetings.'],
      ['Customer Support', 'drafts replies to questions and complaints.'],
      ['Website Builder', 'plans, writes and builds your website, page by page.'],
      ['Presentation Designer', 'turns notes into a clear slide deck.'],
    ],
  },
]
// Running number 01–16 across the three teams.
const ALL = TEAMS.flatMap((t) => t.people)
const NUM = new Map(ALL.map(([name], i) => [name, String(i + 1).padStart(2, '0')]))
// The list above and the pack students download must agree, or the build stops.
if (ALL.length !== N) {
  throw new Error(`/ai-brain lists a different number of AI Employees than ai-brain.json (${N})`)
}

// 3.5 · How it is set up: 30 days with a supervisor.
const WEEKS: [string, string, string][] = [
  ['1. Brain', 'Install the AI Brain. Fill it with your business, offers, customers and voice. Set your logo and colours.', 'Brand Designer, Personal Assistant'],
  ['2. Be seen', 'First week of posts, posters and short videos, all on brand.', 'Content Creator, Poster Designer, Video Editor, Social Growth Strategist, YouTube Growth Strategist'],
  ['3. Be found', 'Website pages, Google Business Profile, search and AI-search plan.', 'Website Builder, SEO & AI Search Specialist'],
  ['4. Get clients', 'Competitor check, prospect list, first messages, first proposal.', 'Competitor Analyst, Outreach Expert, Follow-up Manager, Proposal Writer'],
]

// 3.9 · FAQ. One array feeds the visible list and the FAQPage node.
// "Which tools does it work with?" is the owner's answer (11 Dec 2026).
const faqs = [
  { q: 'What is the AI Brain?',
    a: 'It is the memory of your business. It holds who you are, what you sell, who you sell to, your prices, your proof, your voice and your brand colours. Every AI Employee reads it before it starts.' },
  { q: 'What does "AI branding" mean?',
    a: 'Your brand is everything people see and hear from you. The AI Branding System makes all of it come out consistent, on time, and in your voice, without you hiring a team.' },
  { q: 'How long does setup take?',
    a: '30 days, with a supervisor beside you at every step.' },
  { q: 'Do I need to know coding?',
    a: 'No.' },
  { q: 'Which tools does it work with?',
    a: 'It runs in Claude. Your supervisor helps you set it up.' },
  { q: 'Will an AI Employee send or post anything without asking me?',
    a: 'No. Nothing goes out without your yes.' },
  { q: 'Can I use it for clients?',
    a: 'Yes. The built-in agency starter has packages, an onboarding kit and a monthly report.' },
  { q: 'How do I get it?',
    a: 'It comes with DSP AI Agent Mastery. See the Mastery page for everything that is included.' },
]

const webPageLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${site.url}/ai-brain#webpage`,
  url: `${site.url}/ai-brain`,
  name: SEO_TITLE,
  description: SEO_DESCRIPTION,
  inLanguage: 'en',
  dateModified: PAGE_LAST_MODIFIED,
  publisher: { '@id': ORGANIZATION_ID },
  about: { '@id': COURSE_ID },
  mainEntity: {
    '@type': 'ItemList',
    name: `The ${N} AI Employees in the DSP AI Brain`,
    numberOfItems: N,
    itemListElement: ALL.map(([name, line], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      description: line,
    })),
  },
}
const breadcrumbLd = breadcrumbLd_build([{ name: 'AI Branding System', path: '/ai-brain' }])

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

function MainButton({ location, small = false }: { location: string; small?: boolean }) {
  return (
    <TrackedLink className={`btn btn-gold${small ? ' btn-sm' : ''}`} href="/mastery" event="academy_cta_click" params={{ cta: `aibrain_${location}` }}>
      {MAIN_LABEL}
    </TrackedLink>
  )
}
function ZaraButton({ location }: { location: string }) {
  return (
    <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={ZARA_HREF} event="whatsapp_cta_click" params={{ cta: `aibrain_${location}_zara` }}>
      Talk to Zara
    </TrackedLink>
  )
}

export default function AiBrainPage() {
  const revenueWords = `PKR ${(agency.revenue.pkr / 1_000_000).toLocaleString('en-US')} million`
  const attention = distribution.find((d) => d.id === 'attention')
  return (
    <>
    {/* Main site nav, so a visitor can always leave this page */}
    <div className="dsp-site mastery-sitebar"><SiteHeader /></div>
    <div className="page-mastery page-aiemp" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {/* Mirrors the visible FAQ below verbatim (faqs is the single source). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faqs)) }} />

<nav className="nav" aria-label="On this page"><div className="wrap">
  <a className="logo" href="#top">DSP <span>·</span> AI Branding System</a>
  <div className="navlinks">
    <a href="#what">AI Brain</a><a href="#team">The {N}</a><a href="#setup">30 days</a><a href="#proof">Proof</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta"><MainButton location="nav" small /></div>
</div></nav>

{/* 3.1 · HERO */}
<header className="hero page-first"><div className="wrap" style={{ gridTemplateColumns: '1fr' }}>
  <div style={{ maxWidth: '860px' }}>
    <div className="eyebrow">THE AI BRANDING SYSTEM</div>
    <h1>One <em>AI Brain</em>. <em>{N} AI Employees</em>. Your brand, run by AI.</h1>
    <p className="lead">The same system DSP runs on, installed for your brand or business in 30 days, with a supervisor beside you at every step.</p>
    <ul className="pillars">
      <li><b>1</b><span>AI Brain</span></li>
      <li><b>{N}</b><span>AI Employees</span></li>
      <li><b>{TEAMS.length}</b><span>Teams</span></li>
      <li><b>30</b><span>Days with a supervisor</span></li>
    </ul>
    <div className="cta-row">
      <MainButton location="hero" />
      <ZaraButton location="hero" />
    </div>
    <p className="byline">Last updated {fmtDate(PAGE_LAST_MODIFIED)}</p>
  </div>
</div>
<div className="wrap proofwrap">
  <ul className="proofbar">
    <li><b>Since 2002</b><span>Teaching and consulting</span></li>
    <li className="hl"><b>Harvard University</b><span>Agentic AI</span></li>
    <li><b>Google and Claude</b><span>verified AI trainer</span></li>
    <li><b>{revenueWords}</b><span>in course sales, closed by two AI sales agents</span></li>
    {attention && <li><b>{attention.display}</b><span>{attention.metric}</span></li>}
  </ul>
</div></header>

{/* 3.2 · WHAT IS THE AI BRAIN? */}
<section id="what" className="tight"><div className="wrap">
  <div className="samesys-box">
    <h2>What is the AI Brain?</h2>
    <p className="answer">Think of it as the memory of your business. It holds who you are, what you sell, who you sell to, your prices, your proof, your voice and your brand colours.</p>
    <p className="answer">Every AI Employee reads it before it starts. That is why a post written on Monday and a poster made on Friday sound and look like the same brand.</p>
  </div>
</div></section>

{/* 3.3 · WHAT "AI BRANDING" MEANS HERE */}
<section id="branding" className="tight"><div className="wrap">
  <h2>What &ldquo;AI branding&rdquo; means here</h2>
  <p className="answer">Your brand is everything people see and hear from you: your posts, posters, videos, website, Google listing, and the replies you send. The AI Branding System makes all of it come out consistent, on time, and in your voice, without you hiring a team.</p>
</div></section>

{/* 3.4 · THE 16 AI EMPLOYEES */}
<section id="team"><div className="wrap">
  <h2>The {N} AI Employees</h2>
  {TEAMS.map((t, ti) => (
    <div className="teamblock" key={t.name}>
      <div className="teamhead">
        <span className="star-tag">Team {ti + 1} of {TEAMS.length}</span>
        <h3>{t.name}</h3>
      </div>
      <div className="emps">
        {t.people.map(([name, line]) => (
          <article className="emp" key={name}>
            <div className="emp-top">
              <span className="emp-num" aria-hidden="true">{NUM.get(name)}</span>
              <h4>{name}</h4>
            </div>
            <p className="emp-job">{line}</p>
          </article>
        ))}
      </div>
    </div>
  ))}
  <div className="cta-row" style={{ justifyContent: 'center', marginTop: '40px', alignItems: 'center' }}>
    <MainButton location="team" />
    <Link className="paylink" href="/ai-employees">See what you say to each one →</Link>
  </div>
</div></section>

{/* 3.5 · HOW IT IS SET UP */}
<section id="setup"><div className="wrap">
  <h2>How it is set up: 30 days with a supervisor</h2>
  <div className="tscroll" tabIndex={0} role="region" aria-label="Scrollable 30-day setup table">
    <table className="cmp">
      <thead><tr><th scope="col">Week</th><th scope="col">What happens</th><th scope="col">Employees at work</th></tr></thead>
      <tbody>
        {WEEKS.map(([week, what, who]) => (
          <tr key={week}><th scope="row">{week}</th><td>{what}</td><td>{who}</td></tr>
        ))}
      </tbody>
    </table>
  </div>
  <p className="lead" style={{ marginTop: '24px' }}>By day 30 you have a brand that posts, a site that can be found, and your first proposals out, run by your AI Brain.</p>
</div></section>

{/* 3.6 · THE RULE EVERY EMPLOYEE FOLLOWS */}
<section className="tight"><div className="wrap">
  <div className="samesys-box">
    <h2>The rule every employee follows</h2>
    <p className="answer">Nothing goes out without your yes. Your AI Employees prepare the work. You approve it. They never invent results, prices or testimonials.</p>
  </div>
</div></section>

{/* 3.7 · OUR OWN PROOF (same text and figures as Home 2.6) */}
<section id="proof" className="tight"><div className="wrap">
  <div className="eyebrow">OUR OWN PROOF</div>
  <p className="answer">
    This is not theory. DSP&apos;s own admissions run on AI agents. Zara, our WhatsApp sales agent, handled{' '}
    {agency.proof.leads.toLocaleString('en-US')} leads and closed {agency.proof.sales.toLocaleString('en-US')} sales,
    with no human stepping in on {agency.proof.zeroTakeoverPct.toFixed(1)}% of conversations.
  </p>
  <p className="muted" style={{ fontSize: '13px', maxWidth: '820px' }}>
    Sales and time-to-live: {agency.hubName}, DSP account, as of {fmtDate(agency.proof.asOf)}.
    Leads and zero-takeover rate: {agency.proof.kpiSource}, as of {fmtDate(agency.proof.kpiAsOf)}.
    These are DSP&apos;s own figures. Your results depend on your leads, your offer and your price.
  </p>
</div></section>

{/* 3.8 · OWN BUSINESS OR AGENCY */}
<section className="tight"><div className="wrap">
  <h2>Use it for your own business, or start an agency</h2>
  <p className="answer">Run your own brand with it, or use the built-in agency starter to offer the same services to clients: packages, onboarding kit and monthly report are already inside.</p>
</div></section>

{/* 3.9 · FAQ */}
<section id="faq"><div className="wrap">
  <h2>FAQ</h2>
  <div className="faq" style={{ maxWidth: '820px', marginTop: '28px' }}>
    {faqs.map((f) => (
      <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
    ))}
  </div>
</div></section>

{/* 3.10 · FINAL ACTION. id="pricing" is only MasteryClient's hook: the
    sticky bar hides while this block is on screen. There is no price here. */}
<section className="final" id="pricing"><div className="wrap">
  <h2>Your AI Brain and {N} AI Employees, working in 30 days with a supervisor.</h2>
  <div className="cta-row" style={{ justifyContent: 'center' }}>
    <MainButton location="final" />
    <ZaraButton location="final" />
  </div>
</div></section>

{/* Phone sticky bar */}
<div className="sticky" id="sticky"><div className="wrap">
  <div className="l"><b>AI Branding System</b> <span>· AI Brain + {N} AI Employees</span></div>
  <div className="nav-cta"><MainButton location="sticky" small /></div>
</div></div>
      <MasteryClient />
    </div>
    <div className="dsp-site"><SiteFooter /></div>
    </>
  )
}
