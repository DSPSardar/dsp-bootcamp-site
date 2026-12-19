// src/app/page.tsx — company homepage, V6 (11 Dec 2026): the AI Branding
// System. One idea: DSP runs on an AI Brain with 18 AI Employees that cover
// all 15 branding steps; in Mastery you get the same system and learn to
// build AI agents from zero to live.
// Copy is WEBSITE-CONTENT.md section 1, word for word. Every button on the
// page sends people to /mastery ("See what you get"); "Talk to Zara" is the
// second button everywhere.
//
// Owner rulings that still stand: no price and no enrol wording on this page
// (the price lives only on /mastery and /mastery/enrol). Every number is read
// from src/config/site.ts or ai-brain.json, where each one names its source.
import { TwoPaths } from '@/components/site/OneSystem'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import SiteShell from '@/components/site/SiteShell'
import TrackedLink from '@/components/site/TrackedLink'
import RevealObserver from '@/components/home/RevealObserver'
import HeroOrbitLoader from '@/components/home/HeroOrbitLoader'
import CountUp from '@/components/home/CountUp'
import { WhatsAppIcon } from '@/components/home/icons'
import { faqPageLd } from '@/lib/schema'
import { agency, distribution, founder, mastery, pillars, site } from '@/config/site'
import brain from '@/content/mastery/ai-brain.json'
import './home.css'
import { ogImage } from '@/lib/og'

// Search title and description: WEBSITE-CONTENT.md section 6.
const SEO_TITLE = 'AI Brain + 18 AI Employees for Your Brand, DSP'
const SEO_DESCRIPTION =
  'The AI Brain DSP runs on, with 18 AI Employees for content, design, video, SEO and clients. Learn to build AI agents in Urdu.'

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [ogImage(SEO_TITLE, '/')],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [ogImage(SEO_TITLE, '/').url],
  },
}

// The employee count comes from the AI Brain pack, never typed by hand.
const N = brain.pack.employees

// FAQ (WEBSITE-CONTENT.md 1, Home FAQs). One array feeds the visible list and the
// FAQPage JSON-LD, so the two can never differ. No prices in any answer.
const faqs = [
  { q: 'What is the AI Brain?',
    a: `The memory of your business: who you are, what you sell, who you sell to, your voice and your brand. Your ${N} AI Employees read it before every job.` },
  { q: 'Do I need to know coding?',
    a: 'No. Everything is explained step by step, in Urdu, for beginners.' },
  { q: 'Is it a course or a system?',
    a: `Both. You get the AI Branding System working for your brand, and a ${mastery.modules}-module course that teaches you to build AI agents yourself.` },
  { q: 'What does the AI Branding System include?',
    a: 'All 15 steps a branding agency delivers: strategy, research, positioning, naming, voice, logo and colours, brand guide, business card and company profile, website, content, AI search, customer replies, PR and reviews, employer branding and a monthly brand audit. Then 3 employees help turn the brand into clients.' },
  { q: 'Where do I start?',
    a: 'On the Mastery page. Or message Zara on WhatsApp and ask her anything.' },
]

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const MAIN_LABEL = 'See what you get'

// Proof figures, all from site.ts (each names its dashboard and date there).
const revenueWords = `PKR ${(agency.revenue.pkr / 1_000_000).toLocaleString('en-US')} million`
const attention = distribution.find((d) => d.id === 'attention')

// Three teams, from the AI Brain pack (WEBSITE-CONTENT.md 1, "Three teams").
const teams = brain.teams.map((t) => ({ name: t.name, employees: t.employees }))
// The employee the hero orbit opens on. HeroOrbit falls back to the first
// one if the pack ever drops this name.
const ORBIT_START = 'Brand Strategist'
const TAGLINE = 'Course nahin, system.'

// Full AI branding, in 15 steps (WEBSITE-CONTENT.md 1). The full table is /ai-brain#steps.
const stages = [
  { k: '1. Foundation: who you are', d: 'Brand strategy (mission, vision, values) · Market and competitor research · Positioning and brand story · Naming · Voice and messaging' },
  { k: '2. Identity: how you look', d: 'Logo, colours and fonts · Brand guidelines · Corporate collateral: business card, letterhead, email signature, company profile, pitch deck' },
  { k: '3. Presence: where you are seen and found', d: 'Website, social profiles and Google Business Profile · Content and campaigns: posts, posters, reels, YouTube, ads · AI search: being named by ChatGPT, Gemini and Perplexity' },
  { k: '4. Reputation: what people say about you', d: 'Customer replies · PR, reviews and press releases · Employer branding · Monthly brand audit' },
  { k: 'Then: turn the brand into clients', d: 'Prospects, follow-ups and proposals' },
]

// How it works, in three steps (WEBSITE-CONTENT.md 1).
const steps = [
  { k: 'Watch Module 1.', d: 'In under 30 minutes, you learn how the AI Brain works.' },
  { k: 'Download your AI Brain, or build your own.', d: 'It unlocks when Module 1 is done. Add it to Claude and fill it with your business, your voice and your brand. Or learn to build it yourself in Modules 1 to 3.' },
  { k: 'Put your AI Employees to work.', d: 'They start the next day. In 30 days, with your supervisor, all 15 branding steps are done and your first proposals are out.' },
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

      {/* ============ HERO (WEBSITE-CONTENT.md 1) ============ */}
      {/* Text left, the AI Brain orbit right (HeroOrbit, a client-only chunk
          that loads after this text). The proof strip runs under both. */}
      <section className="hero-dark home-hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="eyebrow">AI BRANDING SYSTEM · {N} AI EMPLOYEES · MASTERY</p>
            <h1>The AI Brain that runs DSP. <em>Now it can run your brand.</em></h1>
            {/* One string, so the paragraph is a single text node: split into
                pieces, the later pieces moved up a line when the web font
                arrived, which counted as layout shift. */}
            <p className="sub">
              {`An AI Brain with ${N} AI Employees that take your brand through all 15 branding steps: strategy, logo and identity, company profile, website, content, AI search, PR and reputation. Then they help you find clients. Plus a ${mastery.modules}-module course that teaches you to build AI agents, from zero to live.`}
            </p>
            <p className="home-tagline">{TAGLINE}</p>
            <p className="sub" style={{ marginTop: '.5rem' }}><em>Pehla module dekhein, phir aapki AI team kaam shuru karti hai.</em></p>
            <TwoPaths theme="dark" />
            <div className="hero-ctas">
              <MainButton cta="home_hero_main" />
              <ZaraButton cta="home_hero_zara" />
            </div>
          </div>
          <HeroOrbitLoader teams={teams} initial={ORBIT_START} />
          {/* Proof strip (shared with /mastery). Every figure from site.ts;
              the numbers count up once when the strip is first seen. */}
          <p className="hero-proofline" aria-label="Proof">
            <span>Teaching and consulting <b>since 2002</b></span>
            <span>Agentic AI course, <b>Harvard University</b></span>
            <span><b>Google and Claude</b> verified AI trainer</span>
            <span><b><CountUp text={mastery.certifiedStudentsDisplay} /></b> DSP students certified by Anthropic and DSP</span>
            <span><b><CountUp text={revenueWords} /></b> in course sales, sold with two AI sales agents</span>
            {attention && <span><b><CountUp text={attention.display} /></b> {attention.metric}</span>}
          </p>
        </div>
      </section>

      {/* ============ THE PROBLEM ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">THE PROBLEM</p>
            <h2>Knowing about AI is not the same as having AI work for you.</h2>
            <p>Most people buy an AI course, watch the videos, and are left with nothing that works.</p>
            <p>No posts going out. No website bringing enquiries. No clients.</p>
          </div>
        </div>
      </section>

      {/* ============ THE ANSWER ============ */}
      <section className="band-paper">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">THE ANSWER</p>
            <h2>We don&apos;t sell you lessons. We hand you the system DSP runs on.</h2>
            <p>
              Your AI Brain remembers your business, your voice, your offers and your customers.
              Your {N} AI Employees read it before every job, so everything they make sounds like you
              and looks like your brand.
            </p>
          </div>
          <p><Link prefetch={false} className="arrow-link" href="/ai-brain">How the AI Brain works →</Link></p>
        </div>
      </section>

      {/* ============ THREE TEAMS ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <h2>Three teams, {N} AI Employees</h2>
          </div>
          {/* Three panels in one perspective: the side ones angled in, the
              middle one forward; hover or focus swings a panel flat. */}
          <div data-reveal="">
            <div className="teams-3d">
              {teams.map((t) => (
                <div className="card team-panel" key={t.name} tabIndex={0} role="group" aria-label={`${t.name}: ${t.employees.length} AI Employees`}>
                  <p className="kicker">{t.name} · {t.employees.length}</p>
                  <h3>{t.name}</h3>
                  <ul>
                    {t.employees.map((e) => <li key={e}>{e}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <p style={{ marginTop: '1.6rem' }}>
            <Link prefetch={false} className="arrow-link" href="/ai-employees">Meet all {N} →</Link>
          </p>
        </div>
      </section>

      {/* ============ FULL AI BRANDING, IN 15 STEPS ============ */}
      <section className="band-paper" id="branding-steps">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">FULL AI BRANDING, IN 15 STEPS</p>
            <h2>Everything a branding agency delivers, done by your AI Employees.</h2>
          </div>
          <div className="grid-3 stages-rise" data-reveal="stagger">
            {stages.map((st) => (
              <div className="card" key={st.k}>
                <h3>{st.k}</h3>
                <p>{st.d}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1.6rem' }}>
            <Link prefetch={false} className="arrow-link" href="/ai-brain#steps">See every step and who does it →</Link>
          </p>
        </div>
      </section>

      {/* ============ HOW IT WORKS, IN THREE STEPS ============ */}
      <section id="how-it-works">
        <div className="wrap">
          <div className="sec-head">
            <h2>How it works, in three steps</h2>
          </div>
          <ol className="grid-3 steps" data-reveal="stagger">
            {steps.map((w, i) => (
              <li className="card" key={w.k}>
                <h3>{i + 1}. {w.k}</h3>
                <p>{w.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ OUR OWN PROOF (the nav's "Agent Hub" anchor) ============ */}
      <section className="band-dark proof-v2" id="agent-hub">
        <div className="wrap">
          <div className="proof-hero" data-reveal="">
            <p className="big"><CountUp text={agency.revenue.display} /></p>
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
              <h2>This is not theory. DSP runs its own admissions on AI agents.</h2>
              <p>
                Zara, our WhatsApp sales agent, handled <b><CountUp text={agency.proof.leads.toLocaleString('en-US')} /> leads</b> and
                closed <b><CountUp text={agency.proof.sales.toLocaleString('en-US')} /> sales</b>, with no human stepping in
                on <b><CountUp text={`${agency.proof.zeroTakeoverPct.toFixed(1)}%`} /></b> of conversations.
              </p>
              <div className="hero-ctas"><ZaraButton cta="home_proof_zara" label="Talk to Zara yourself" /></div>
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

      {/* Student stories: left out until the two testimonial videos are supplied. */}

      {/* ============ THEN LEARN TO BUILD IT YOURSELF ============ */}
      <section className="mastery-block" id="mastery">
        <div className="wrap">
          <div data-reveal="">
            <p className="eyebrow">THEN LEARN TO BUILD IT YOURSELF</p>
            <h2>From &ldquo;what is an AI agent?&rdquo; to your own agent, live on the internet.</h2>
            <p style={{ marginTop: '1rem', color: 'var(--navy-soft)', fontSize: '1.08rem' }}>
              The {mastery.modules}-module course takes you from beginner to a live AI agent, then on to selling
              it to clients. No coding background needed. Taught in Urdu.
            </p>
            <div className="hero-ctas">
              <TrackedLink className="btn btn-gold" href="/mastery#curriculum" event="academy_cta_click" params={{ cta: 'home_modules' }}>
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

      {/* ============ WHO TEACHES YOU ============ */}
      <section>
        <div className="wrap split founder-block">
          <div data-reveal="">
            <h2>Who teaches you</h2>
            <p style={{ marginTop: '1rem', color: 'var(--navy-soft)', fontSize: '1.08rem' }}>
              <b>{founder.name}</b>, founder of DSP. Teaching, training and consulting since 2002 in London, the
              UAE and Pakistan. Agentic AI course, Harvard University. Google and Claude verified AI agentic trainer.
            </p>
            <p style={{ marginTop: '1rem' }}>
              <Link prefetch={false} className="arrow-link" href={founder.path}>About {founder.name} →</Link>
            </p>
          </div>
          <Image className="founder-photo" src={founder.image} alt={`${founder.name}, founder of Digital Services Program`} width={416} height={520} sizes="(max-width: 960px) 60vw, 320px" />
        </div>
      </section>

      {/* ============ FOR BUSINESS OWNERS (kept from the live page) ============ */}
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

      {/* ============ FAQ ============ */}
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

      {/* ============ FINAL ACTION ============ */}
      <section className="band-ink final">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>Your AI Brain and {N} AI Employees, working in 30 days with a supervisor.</h2>
          <p className="home-tagline">{TAGLINE}</p>
          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <MainButton cta="home_final_main" label="Get the AI Branding System" />
          </div>
          <p style={{ marginTop: '1rem' }}>
            WhatsApp:{' '}
            <TrackedLink href={ZARA_HREF} target="_blank" rel="noopener" event="whatsapp_cta_click" params={{ cta: 'home_final_whatsapp' }}>
              {site.whatsappDisplay}
            </TrackedLink>
          </p>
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

      {/* Mobile-only sticky bar: the page's main button, always in reach. */}
      <div className="sticky-wa">
        <MainButton cta="home_sticky_main" />
      </div>
    </SiteShell>
  )
}
