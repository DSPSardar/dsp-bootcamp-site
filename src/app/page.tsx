// src/app/page.tsx — company homepage, V4 (30 Nov 2026): DSP as the
// WhatsApp sales agent specialist. One visitor (a business owner who gets
// WhatsApp inquiries), one promise (every lead answered and closed on
// WhatsApp), one proof (DSP's own sales through Zara), one action (message
// Zara). Mastery keeps one band low on the page as the second door.
//
// Owner rulings, 30 Nov 2026:
//  · No agent prices anywhere on this page — price is discussed on a call.
//  · Zara is the only AI Employee shown here (Adam, Maya and Emma are off
//    the homepage; their own pages stay live).
//  · No Mastery price here either (ruling of 15 Sep 2026 still stands).
//
// Every number is read from src/config/site.ts, where each one names its
// source and date. The hero conversation is labelled "Illustrative".
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import SiteShell from '@/components/site/SiteShell'
import TrackedLink from '@/components/site/TrackedLink'
import ProofCounters from '@/components/site/ProofCounters'
import RevealObserver from '@/components/home/RevealObserver'
import HeroEmployee from '@/components/home/HeroEmployee'
import AgentHubSection from '@/components/home/AgentHubSection'
import GlobalSection from '@/components/home/GlobalSection'
import { CheckIcon, WhatsAppIcon } from '@/components/home/icons'
import { faqPageLd } from '@/lib/schema'
import { agency, founder, mastery, pillars, site } from '@/config/site'
import './home.css'

export const metadata: Metadata = {
  title: { absolute: 'WhatsApp AI Sales Agent for Business | Digital Services Program' },
  description:
    'Zara answers every WhatsApp lead in seconds, qualifies them and closes the sale. She sold PKR 8 million for our own business. Live on your number in 7 days.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Your best salesperson never sleeps. | DSP',
    description:
      'A WhatsApp AI sales agent that answers every lead in seconds, qualifies them and closes the sale. Proven on DSP’s own business.',
    images: [{ url: '/og-card.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your best salesperson never sleeps. | DSP',
    description: 'A WhatsApp AI sales agent that answers every lead in seconds and closes the sale. Proven on DSP’s own business.',
    images: ['/og-card.png'],
  },
}

// FAQ — the objections a business owner raises first. Mirrored in FAQPage
// JSON-LD. No prices in any answer.
const faqs = [
  { q: 'Will customers know they are talking to AI?',
    a: 'Zara introduces herself by name and never pretends to be a person. Most customers care about one thing: a fast, correct answer.' },
  { q: 'What if she says something wrong?',
    a: 'She only uses the facts and prices you approve. When she is not sure, she hands the chat to your team instead of guessing.' },
  { q: 'Does it work on my existing WhatsApp number?',
    a: 'It runs on the official WhatsApp Business Platform from Meta. We set it up on your business number or a new one, whichever you prefer.' },
  { q: 'Can my team still reply themselves?',
    a: 'Yes. Any chat can be taken over by a human, and handed back to Zara when you are done.' },
  { q: 'Which languages does she speak?',
    a: 'English, Urdu and Roman Urdu. She replies the way your customer wrote.' },
  { q: 'How long until she is live?',
    a: `${agency.proof.daysToLive} days from the day you give us your product details and prices.` },
  { q: 'Will she message people who never contacted me?',
    a: 'No. Zara answers people who message you first. We do not send bulk messages to bought lists.' },
  { q: 'What do I need to start?',
    a: 'A WhatsApp Business number, your product details, and 30 minutes of your time.' },
  { q: 'What results should I expect?',
    a: 'It depends on your leads, your offer and your price. Our own sales came from our own leads and our own course. We will give you an honest estimate on the first call.' },
]

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const CALL_HREF = '/contact'

const problems = [
  { t: 'Slow replies', d: 'A lead answered in one minute buys. A lead answered tomorrow forgets you.' },
  { t: 'Tired teams', d: 'People answer the same ten questions all day, then miss the one buyer who was ready.' },
  { t: 'No follow-up', d: '“I will think about it” is where most sales end. Nobody messages them again.' },
]

const steps = [
  { t: 'We learn your business', d: 'One call. Your products, your prices, the common questions, and how your best salesperson talks.' },
  { t: 'We train your agent', d: 'She gets your knowledge, your tone and your rules: what to say, what never to say, and when to call a human.' },
  { t: 'She starts selling', d: 'On your WhatsApp Business number. You watch every conversation in your dashboard and step in whenever you want.' },
]

const does = [
  { t: 'Replies in seconds', d: '2 PM or 2 AM, the first answer arrives before the customer puts the phone down.' },
  { t: 'Qualifies every lead', d: 'She asks the right questions and tells you who is hot, who is warm and who is only looking.' },
  { t: 'Speaks your customer’s language', d: 'English, Urdu or Roman Urdu. She replies the way your customer wrote.' },
  { t: 'Handles the hard questions', d: 'Fees, installments, “let me think about it”. She has an answer you approved.' },
  { t: 'Takes the payment proof', d: 'She collects the screenshot and sends it to you. A sale counts only when you confirm the money.' },
  { t: 'Knows when to step back', d: 'Complaints, refunds and unusual requests go straight to a human, with the full chat attached.' },
]

const fitYes = [
  'Customers already message you on WhatsApp',
  'You run ads or post content and inquiries arrive daily',
  'Your team repeats the same answers all day',
  'You sell courses, property, clinic visits, travel, services or products with a clear offer',
]
const fitNo = [
  'You have no leads coming in yet',
  'You want an agent that sends bulk messages to strangers',
  'Every sale needs a custom quote written by an expert',
  'You want to replace your whole team on day one',
]

function ZaraButton({ cta, label = 'Talk to Zara on WhatsApp', light = false }: { cta: string; label?: string; light?: boolean }) {
  return (
    <TrackedLink
      className={light ? 'btn btn-ghost-light' : 'btn btn-gold'}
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

      {/* ============ 01 · HERO ============ */}
      <section className="hero-dark home-hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">The WhatsApp Sales Agent</p>
            <h1>Your best salesperson <em>never sleeps.</em></h1>
            <p className="sub">
              Zara answers every WhatsApp lead in seconds, qualifies them, and closes the sale.
              She sold PKR 8 million for our own business. Now she can sell for yours.
            </p>
            <div className="hero-ctas">
              <ZaraButton cta="home_hero_zara" />
              <TrackedLink className="btn btn-ghost-light" href={CALL_HREF} event="agents_cta_click" params={{ cta: 'home_hero_call' }}>
                Book a free setup call
              </TrackedLink>
            </div>
            <p className="hero-under">Live in {agency.proof.daysToLive} days. Your number. Your brand. Your customers.</p>
            <p className="hero-proofline" aria-label="DSP's own results">
              <span><b>{agency.revenue.display}</b> sold on WhatsApp</span>
              <span><b>{agency.proof.leads.toLocaleString('en-US')}</b> leads handled</span>
              <span><b>{agency.proof.zeroTakeoverPct}%</b> with no human takeover</span>
            </p>
          </div>
          <HeroEmployee />
        </div>
      </section>

      {/* ============ 02 · THE PROBLEM ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">The problem</p>
            <h2>Your leads are not cold. They are waiting.</h2>
            <p>
              Someone sees your ad at 11 PM and messages you on WhatsApp. You reply at 10 AM. By then
              they have asked three other businesses, and one of them answered. You did not lose that
              sale to a better product. You lost it to a faster reply.
            </p>
          </div>
          <div className="grid-3" data-reveal="stagger">
            {problems.map((p) => (
              <div className="card" key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
          <p className="closing-line">You are already paying for these leads. Zara makes sure none of them are wasted.</p>
          <div className="hero-ctas"><ZaraButton cta="home_problem_zara" /></div>
        </div>
      </section>

      {/* ============ 03 · THE PROOF STORY ============ */}
      <section className="band-dark proof-v2" id="results">
        <div className="wrap">
          <div className="proof-hero" data-reveal="">
            <p className="eyebrow">We are our own first customer</p>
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
              <h2>We did not build this for a pitch deck. We built it to sell our own course.</h2>
              <p>
                In 2026 our Facebook page reached 15 million views. Thousands of people messaged us on
                WhatsApp, at every hour, in English, Urdu and Roman Urdu. No team could answer them all.
              </p>
              <p>
                So we built Zara. She answered every message, explained the program, handled the fee
                question, asked for payment, and handed the difficult conversations to a human.
              </p>
            </div>
            <div className="proof-grid" data-reveal="stagger">
              <ProofCounters />
              <p className="proof-note">
                Sales and time-to-live: {agency.hubName}, DSP account, as of {fmtDate(agency.proof.asOf)}.
                Leads and zero-takeover rate: {agency.proof.kpiSource}, as of {fmtDate(agency.proof.kpiAsOf)}.
                These are DSP&apos;s own figures. Your results depend on your leads, your offer and your price.
              </p>
            </div>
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

      {/* ============ 04 · THE REAL DASHBOARD (Agent Hub) ============ */}
      <AgentHubSection />

      {/* ============ 05 · HOW IT WORKS ============ */}
      <section id="how-it-works">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">How it works</p>
            <h2>Live in {agency.proof.daysToLive} days. Three steps.</h2>
          </div>
          <ol className="grid-3 steps" data-reveal="stagger">
            {steps.map((s, i) => (
              <li className="card" key={s.t}>
                <p className="kicker">Step {i + 1}</p>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="closing-line">You stay in control. Every chat is visible. Every payment is confirmed by you.</p>
          <div className="hero-ctas">
            <TrackedLink className="btn btn-gold" href={CALL_HREF} event="agents_cta_click" params={{ cta: 'home_steps_call' }}>
              Book a free setup call
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* ============ 06 · WHAT THE AGENT DOES ============ */}
      <section className="band-paper">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">What Zara does</p>
            <h2>One agent. The whole sale.</h2>
          </div>
          <div className="grid-3" data-reveal="stagger">
            {does.map((d) => (
              <div className="card" key={d.t}>
                <h3>{d.t}</h3>
                <p>{d.d}</p>
              </div>
            ))}
          </div>
          <p className="closing-line">She does the hundred conversations. You do the five that need you.</p>
          <div className="hero-ctas"><ZaraButton cta="home_does_zara" /></div>
        </div>
      </section>

      {/* ============ 07 · LIVE DEMO ============ */}
      <section className="band-teal" id="demo">
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">Live demo</p>
            <h2>Do not take our word for it. Take hers.</h2>
            <p>
              Zara is live right now on our own WhatsApp number. Message her as if you were a customer.
              Ask the price. Push back. Try Urdu. See how she sells. Then imagine her answering your customers.
            </p>
          </div>
          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <ZaraButton cta="home_demo_zara" label="Message Zara on WhatsApp" />
          </div>
          <ul className="prompts" aria-label="Things to ask Zara">
            <li>&ldquo;What is the fee?&rdquo;</li>
            <li>&ldquo;Mujhe sochne ka time chahiye&rdquo;</li>
            <li>&ldquo;Can I pay in installments?&rdquo;</li>
          </ul>
          <p className="small-print" style={{ textAlign: 'center' }}>No form. No signup. Opens WhatsApp directly.</p>
        </div>
      </section>

      {/* ============ 08 · WHO IT IS FOR ============ */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Who it is for</p>
            <h2>Built for businesses that sell in the chat.</h2>
          </div>
          <div className="grid-2 fit" data-reveal="stagger">
            <div className="card">
              <h3>Zara is right for you if</h3>
              <ul className="check-list">
                {fitYes.map((t) => <li key={t}><CheckIcon /> {t}</li>)}
              </ul>
            </div>
            <div className="card not">
              <h3>Zara is not for you if</h3>
              <ul className="check-list">
                {fitNo.map((t) => <li key={t}><span className="x" aria-hidden="true">×</span> {t}</li>)}
              </ul>
            </div>
          </div>
          <p className="closing-line">We say no to businesses we cannot help. If Zara is not a fit, we will tell you on the first call.</p>
        </div>
      </section>

      {/* ============ 09 · GET STARTED (no prices — owner ruling) ============ */}
      <section className="band-ink final">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>One salesperson who works every hour of every day.</h2>
          <p>
            A sales rep answers for 8 hours. Zara answers for 24. She never takes leave and never forgets a follow-up.
          </p>
          <p>
            Tell us what you sell and how your customers buy. We will show you exactly what Zara would do for you.
          </p>
          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <TrackedLink className="btn btn-gold" href={CALL_HREF} event="agents_cta_click" params={{ cta: 'home_start_call' }}>
              Book a free setup call
            </TrackedLink>
            <ZaraButton cta="home_start_zara" label="Message Zara first" light />
          </div>
        </div>
      </section>

      {/* ============ 10 · FOUNDER AND TRUST ============ */}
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
      <GlobalSection />

      {/* ============ 11 · SECOND DOOR: MASTERY ============ */}
      <section className="mastery-block" id="mastery">
        <div className="wrap">
          <div data-reveal="">
            <p className="eyebrow">Not a business owner?</p>
            <h2>Learn to build agents like Zara.</h2>
            <p style={{ marginTop: '1rem', color: 'var(--navy-soft)', fontSize: '1.08rem' }}>
              {mastery.name}{' '}is the full program behind this page, taught by the founder. Recorded
              lectures, one real AI agent built from an empty folder to a live URL, then your own.
            </p>
            <ul className="facts">
              <li><CheckIcon /> {mastery.modules} modules · {mastery.lectureHours} hours of recorded lectures</li>
              <li><CheckIcon /> Self-paced · {mastery.access.toLowerCase()} access</li>
              <li><CheckIcon /> One month of supervised support and weekend live sessions</li>
              <li><CheckIcon /> Taught in Urdu and English · materials in English</li>
              <li><CheckIcon /> No coding background needed</li>
              <li><CheckIcon /> Four certificates — three issued by Anthropic, one by DSP</li>
            </ul>
            <div className="hero-ctas">
              <TrackedLink className="btn btn-gold" href="/mastery" event="academy_cta_click" params={{ cta: 'home_mastery' }}>
                See AI Agent Mastery
              </TrackedLink>
              <Link prefetch={false} className="btn btn-ghost" href="/mastery/curriculum">See all {mastery.modules} modules</Link>
            </div>
          </div>
          <div className="offer" data-reveal="">
            <p className="k">What you leave with</p>
            <p className="offer-title">One AI agent, live on a public URL. Then your own.</p>
            <ul>
              <li><CheckIcon /> A working AI agent, built by you from an empty folder to a live URL</li>
              <li><CheckIcon /> Job description, memory, tools, APIs, MCP, testing, security, deployment</li>
              <li><CheckIcon /> Selling agents to clients: discovery, proposal and pricing templates</li>
              <li><CheckIcon /> A DSP Master certificate with a public verification page showing your agent</li>
            </ul>
            <div className="certs">
              {certs.map((c) => (
                <figure key={c.name}>
                  <Image src={c.img} alt={`${c.name} certificate, ${c.by}`} width={450} height={302} sizes="(max-width: 560px) 45vw, 12vw" />
                  <figcaption>{c.name}</figcaption>
                </figure>
              ))}
            </div>
            <TrackedLink className="paylink" href="/mastery" event="academy_cta_click" params={{ cta: 'home_offer_program' }}>
              See the full program, format and curriculum →
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* ============ 12 · FAQ ============ */}
      <section className="band-paper">
        <div className="wrap">
          <div className="sec-head center">
            <p className="eyebrow">FAQ</p>
            <h2>The questions every owner asks first.</h2>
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

      {/* ============ 13 · FINAL CTA ============ */}
      <section className="band-ink final">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>Tonight, someone will message your business. Who answers?</h2>
          <p>Meet the agent that answers every time.</p>
          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <ZaraButton cta="home_final_zara" />
            <TrackedLink className="btn btn-ghost-light" href={CALL_HREF} event="agents_cta_click" params={{ cta: 'home_final_call' }}>
              Book a free setup call
            </TrackedLink>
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

      {/* Mobile-only sticky action: the same WhatsApp button, always in reach. */}
      <div className="sticky-wa">
        <ZaraButton cta="home_sticky_zara" />
      </div>
    </SiteShell>
  )
}
