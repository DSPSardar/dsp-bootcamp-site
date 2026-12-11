// src/app/page.tsx — company homepage, V5 (11 Dec 2026): the AI Branding
// System. One idea: DSP runs on an AI Brain with 16 AI Employees; in Mastery
// you get the same system and learn to build AI agents from zero to live.
// Copy is WEBSITE-CONTENT.md section 2, word for word. Every button on the
// page sends people to /mastery ("See what you get"); "Talk to Zara" is the
// second button everywhere.
//
// Owner rulings that still stand: no price and no enrol wording on this page
// (the price lives only on /mastery and /mastery/enrol). Every number is read
// from src/config/site.ts or ai-brain.json, where each one names its source.
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import SiteShell from '@/components/site/SiteShell'
import TrackedLink from '@/components/site/TrackedLink'
import RevealObserver from '@/components/home/RevealObserver'
import { WhatsAppIcon } from '@/components/home/icons'
import { faqPageLd } from '@/lib/schema'
import { agency, distribution, founder, mastery, pillars, site } from '@/config/site'
import brain from '@/content/mastery/ai-brain.json'
import './home.css'

// Search title and description: WEBSITE-CONTENT.md section 7.
const SEO_TITLE = 'AI Brain + 16 AI Employees for Your Brand, DSP'
const SEO_DESCRIPTION =
  'The AI Brain DSP runs on, with 16 AI Employees for content, design, video, SEO and clients. Learn to build AI agents in Urdu.'

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [{ url: '/og-card.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ['/og-card.png'],
  },
}

// The employee count comes from the AI Brain pack, never typed by hand.
const N = brain.pack.employees

// FAQ (WEBSITE-CONTENT.md 2.12). One array feeds the visible list and the
// FAQPage JSON-LD, so the two can never differ. No prices in any answer.
const faqs = [
  { q: 'What is the AI Branding System?',
    a: `An AI Brain with ${N} AI Employees, installed and working for your own brand or business. It is the same system DSP runs on.` },
  { q: 'Do I need to know coding?',
    a: 'No. No coding background is needed.' },
  { q: 'How long does it take to set up?',
    a: '30 days, with a supervisor beside you at every step.' },
  { q: 'Will an AI Employee post or send anything without asking me?',
    a: 'No. Nothing goes out without your yes. Your AI Employees prepare the work. You approve it.' },
  { q: 'What is the difference between the AI Branding System and the course?',
    a: `The system is your AI Brain and ${N} AI Employees, ready to work for your brand. The course is ${mastery.modules} modules that teach you to build AI agents yourself, from zero to live. You get both.` },
  { q: 'Will it get me sales or followers?',
    a: "It does the work and shows you the numbers. No one can honestly guarantee sales, followers or rankings, and we don't." },
]

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const MAIN_LABEL = 'See what you get'

// Proof figures, all from site.ts (each names its dashboard and date there).
const revenueWords = `PKR ${(agency.revenue.pkr / 1_000_000).toLocaleString('en-US')} million`
const attention = distribution.find((d) => d.id === 'attention')

// Three teams (WEBSITE-CONTENT.md 2.5).
const teams = [
  { name: 'Get clients', people: 'Outreach Expert, Competitor Analyst, Proposal Writer, Follow-up Manager' },
  { name: 'Marketing and brand', people: 'Content Creator, Social Growth Strategist, YouTube Growth Strategist, Ads Reviewer, SEO & AI Search Specialist, Brand Designer, Poster Designer, Video Editor' },
  { name: 'Run the business', people: 'Personal Assistant, Customer Support, Website Builder, Presentation Designer' },
]

// Working in 30 days (WEBSITE-CONTENT.md 2.7).
const weeks = [
  { k: 'Week 1. Brain.', d: 'Install the AI Brain. Fill it with your business, offers, customers and voice.' },
  { k: 'Week 2. Be seen.', d: 'First week of posts, posters and short videos, all on brand.' },
  { k: 'Week 3. Be found.', d: 'Website pages, Google Business Profile, search and AI-search plan.' },
  { k: 'Week 4. Get clients.', d: 'Competitor check, prospect list, first messages, first proposal.' },
]

function ZaraButton({ cta, label = 'Talk to Zara' }: { cta: string; label?: string }) {
  return (
    <TrackedLink
      className="btn btn-gold"
      href={ZARA_HREF}
      target="_blank"
      rel="noopener"
      event="whatsapp_cta_click"
      params={{ cta }}
    >
      <WhatsAppIcon /> {label}
    </TrackedLink>
  )
}

/** The page's one main button. Every instance goes to /mastery. */
function MainButton({ cta, label = MAIN_LABEL }: { cta: string; label?: string }) {
  return (
    <TrackedLink className="btn btn-gold" href="/mastery" event="academy_cta_click" params={{ cta }}>
      {label}
    </TrackedLink>
  )
}

export default function HomePage() {
  const certs = [
    { img: '/mastery/cert-claude-101.jpg', name: 'Claude 101', by: 'Anthropic' },
    { img: '/mastery/cert-claude-code-101.jpg', name: 'Claude Code 101', by: 'Anthropic' },
    { img: '/mastery/cert-claude-cowork.jpg', name: 'Claude Cowork', by: 'Anthropic' },
    { img: '/mastery/cert-dsp-master.jpg', name: 'DSP Master', by: 'DSP · verifiable URL' },
  ]

  return (
    <SiteShell mainClassName="home-main">
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faqs)) }}
      />

      {/* ============ 2.1 · HERO ============ */}
      {/* Hero visual (WEBSITE-CONTENT 2.1 names /mastery/welcome-poster-ai-brain.jpg)
          is left out: that poster says "12 AI employees" and prints a WhatsApp
          number the site must not publish. One column until a 16-employee
          poster is supplied. */}
      <section className="hero-dark home-hero">
        <div className="wrap" style={{ gridTemplateColumns: '1fr' }}>
          <div style={{ maxWidth: '52rem' }}>
            <p className="eyebrow">THE AI BRANDING SYSTEM</p>
            <h1>The AI Brain that runs DSP. <em>Now it can run your brand.</em></h1>
            <p className="sub">
              An AI Brain with {N} AI Employees: they write your posts, design your posters, edit your
              videos, get you found on Google and in ChatGPT, and bring you clients. Plus
              a {mastery.modules}-module course that teaches you to build AI agents, from zero to live.
            </p>
            <p className="sub" style={{ marginTop: '.8rem' }}><em>Lessons nahi, system. Aapki team pehle din se kaam shuru karti hai.</em></p>
            <div className="hero-ctas">
              <MainButton cta="home_hero_main" />
              <ZaraButton cta="home_hero_zara" />
            </div>
            <p className="hero-under">Working in 30 days, with a supervisor. No coding.</p>
            {/* 2.2 · Proof strip */}
            <p className="hero-proofline" aria-label="Proof">
              <span>Teaching and consulting <b>since 2002</b></span>
              <span>Agentic AI, <b>Harvard University</b></span>
              <span><b>Google and Claude</b> verified AI trainer</span>
              <span><b>{revenueWords}</b> in course sales, closed by two AI sales agents</span>
              {attention && <span><b>{attention.display}</b> {attention.metric}</span>}
            </p>
          </div>
        </div>
      </section>

      {/* ============ 2.3 · THE PROBLEM ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">THE PROBLEM</p>
            <h2>Most people buy an AI course, watch the videos, and are left with nothing that works.</h2>
            <p>No posts going out. No website bringing enquiries. No clients.</p>
            <p>Knowing about AI is not the same as having AI work for you.</p>
          </div>
        </div>
      </section>

      {/* ============ 2.4 · THE ANSWER ============ */}
      <section className="band-paper">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">THE ANSWER</p>
            <h2>The AI Branding System</h2>
            <p>We don&apos;t sell you lessons. We hand you the system DSP itself runs on.</p>
            <p>
              Your AI Brain remembers your business, your voice, your offers and your customers.
              Your {N} AI Employees read it before every job, so everything they make sounds like you
              and looks like your brand.
            </p>
          </div>
          <p><Link prefetch={false} className="arrow-link" href="/ai-brain">See how the AI Brain works →</Link></p>
        </div>
      </section>

      {/* ============ 2.5 · THREE TEAMS ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <h2>Three teams, {N} employees</h2>
          </div>
          <div className="grid-3" data-reveal="stagger">
            {teams.map((t) => (
              <div className="card" key={t.name}>
                <h3>{t.name}</h3>
                <p>{t.people}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1.6rem' }}>
            <Link prefetch={false} className="arrow-link" href="/ai-employees">Meet all {N} →</Link>
          </p>
          <div className="hero-ctas"><MainButton cta="home_teams_main" /></div>
        </div>
      </section>

      {/* ============ 2.6 · OUR OWN PROOF (the nav's "Agent Hub" anchor) ============ */}
      <section className="band-dark proof-v2" id="agent-hub">
        <div className="wrap">
          <div className="proof-hero" data-reveal="">
            <p className="big">{agency.revenue.display}</p>
            <p className="lbl">{agency.revenue.label}</p>
            <p className="src">
              Source: {agency.hubName} (ASOS) dashboard, Rs. {agency.revenue.pkr.toLocaleString('en-US')}
              <br />as of {fmtDate(agency.revenue.asOf)}
            </p>
            <p className="footnote">{agency.revenue.footnote}</p>
          </div>
          <div>
            <div className="sec-head" style={{ marginBottom: '1.4rem' }}>
              <p className="eyebrow">OUR OWN PROOF</p>
              <p>
                This is not theory. DSP&apos;s own admissions run on AI agents. Zara, our WhatsApp sales
                agent, handled {agency.proof.leads.toLocaleString('en-US')} leads and closed{' '}
                {agency.proof.sales.toLocaleString('en-US')} sales, with no human stepping in
                on {agency.proof.zeroTakeoverPct.toFixed(1)}% of conversations.
              </p>
            </div>
            <p className="proof-note">
              Sales and time-to-live: {agency.hubName}, DSP account, as of {fmtDate(agency.proof.asOf)}.
              Leads and zero-takeover rate: {agency.proof.kpiSource}, as of {fmtDate(agency.proof.kpiAsOf)}.
              These are DSP&apos;s own figures. Your results depend on your leads, your offer and your price.
            </p>
            <blockquote className="founder-quote">
              <p>
                &ldquo;I teach people to build AI agents. Then I ran my own business on one. The numbers
                on this page are from my own dashboard.&rdquo;
              </p>
              <footer>
                <Link prefetch={false} href={founder.path}>{founder.name}</Link>, Founder
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ============ 2.7 · WORKING IN 30 DAYS ============ */}
      <section id="how-it-works">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">HOW IT STARTS</p>
            <h2>Working in 30 days, with a supervisor.</h2>
          </div>
          <ol className="grid-4 steps" data-reveal="stagger">
            {weeks.map((w) => (
              <li className="card" key={w.k}>
                <h3>{w.k}</h3>
                <p>{w.d}</p>
              </li>
            ))}
          </ol>
          <p className="closing-line">By day 30 you have a brand that posts, a site that can be found, and your first proposals out, run by your AI Brain.</p>
          <div className="hero-ctas"><MainButton cta="home_30days_main" /></div>
        </div>
      </section>

      {/* 2.8 · Student stories: left out until the testimonial videos are supplied. */}

      {/* ============ 2.9 · LEARN TO BUILD IT YOURSELF ============ */}
      <section className="mastery-block" id="mastery">
        <div className="wrap">
          <div data-reveal="">
            <h2>Then learn to build it yourself</h2>
            <p style={{ marginTop: '1rem', color: 'var(--navy-soft)', fontSize: '1.08rem' }}>
              The {mastery.modules}-module course takes you from &ldquo;what is an AI agent?&rdquo; to your own agent
              live on the internet, then to selling it to clients. No coding background needed.
            </p>
            <div className="hero-ctas">
              <TrackedLink className="btn btn-gold" href="/mastery/curriculum" event="academy_cta_click" params={{ cta: 'home_modules' }}>
                See the {mastery.modules} modules
              </TrackedLink>
            </div>
          </div>
          <div className="offer" data-reveal="">
            <div className="certs" style={{ marginTop: 0 }}>
              {certs.map((c) => (
                <figure key={c.name}>
                  <Image src={c.img} alt={`${c.name} certificate, ${c.by}`} width={450} height={302} sizes="(max-width: 560px) 45vw, 12vw" />
                  <figcaption>{c.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2.10 · FOUNDER AND TRUST (kept) ============ */}
      <section>
        <div className="wrap split founder-block">
          <div data-reveal="">
            <p className="eyebrow">Who is behind it</p>
            <h2>Built by a teacher. Proven by a business.</h2>
            <p style={{ marginTop: '1rem', color: 'var(--navy-soft)', fontSize: '1.08rem' }}>
              {founder.name} has taught and consulted in technology since 2002, in London, the UAE and
              Pakistan. He is a Google-certified AI trainer and an Anthropic-verified educator. He did
              not start by selling agents. He started by running his own company on one.
            </p>
            <p style={{ marginTop: '1rem' }}>
              <Link prefetch={false} className="arrow-link" href={founder.path}>About {founder.name} →</Link>
            </p>
          </div>
          <Image className="founder-photo" src={founder.image} alt={`${founder.name}, founder of Digital Services Program`} width={416} height={520} sizes="(max-width: 960px) 60vw, 320px" />
        </div>
      </section>

      {/* ============ 2.11 · FOR BUSINESS OWNERS ============ */}
      <section className="band-paper">
        <div className="wrap">
          <div className="sec-head">
            <h2>Want it done for you?</h2>
            <p>DSP also builds WhatsApp AI Employees for businesses: Zara for sales, Adam for support, Maya for booking and Emma for order-taking.</p>
          </div>
          <div className="hero-ctas" style={{ alignItems: 'center' }}>
            <ZaraButton cta="home_business_zara" />
            <Link prefetch={false} className="arrow-link" href="/pricing">See pricing →</Link>
          </div>
        </div>
      </section>

      {/* ============ 2.12 · FAQ ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">FAQ</p>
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

      {/* ============ 2.13 · FINAL ACTION ============ */}
      <section className="band-ink final">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>Your AI Brain and {N} AI Employees, working in 30 days with a supervisor.</h2>
          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <MainButton cta="home_final_main" label="Get the AI Branding System" />
            <ZaraButton cta="home_final_zara" />
          </div>
        </div>
      </section>

      {/* ============ 14 · THE FUNDAMENTALS ============ */}
      {/* Crawl depth (Search Console, 18 Sep 2026): this page takes ~95% of
          the site's clicks, so the eight blog pillars stay linked from here.
          They come from site.ts `pillars`, the registry both footers read. */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Know what you&apos;re buying</p>
            <h2>The fundamentals, written plainly.</h2>
            <p>No hype, no jargon.</p>
          </div>
          <div className="emp-grid" data-reveal="stagger">
            {pillars.map((pillar) => (
              <Link prefetch={false} className="card hover" key={pillar.path} href={pillar.path}>
                <h3>{pillar.title}</h3>
                <p>{pillar.blurb}</p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: '1.6rem' }}>
            <Link prefetch={false} className="arrow-link" href="/blog">Everything we&apos;ve written &rarr;</Link>
          </p>
        </div>
      </section>

      {/* ============ RESEARCH ============ */}
      <section className="band-paper" style={{ padding: '44px 0' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>Research</p>
          <p style={{ marginTop: '.4rem', color: 'var(--navy-soft)' }}>
            We are asking what actually stops people in Pakistan and the Urdu-speaking diaspora from
            learning AI. Ten questions, anonymous, no phone number — results published free.{' '}
            <Link prefetch={false} href="/survey">Take the survey &rarr;</Link>
          </p>
        </div>
      </section>

      {/* 2.15 · Mobile-only sticky bar: the page's main button, always in reach. */}
      <div className="sticky-wa">
        <MainButton cta="home_sticky_main" />
      </div>
    </SiteShell>
  )
}
