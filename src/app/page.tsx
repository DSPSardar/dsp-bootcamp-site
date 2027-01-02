// src/app/page.tsx — company homepage, V7 (19 Dec 2026). Owner ruling: the
// whole site reads and looks like /mastery, and DSP sells one product at one
// price, AI Mastery. This page is the short version of /mastery: the same two
// parts, the same proof, the same students and instructor, and every main
// button goes to /mastery. Price stays on /mastery and /pricing only (owner
// rule kept from V6). Every number is read from src/config/site.ts or
// ai-brain.json, where each one names its source.
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { agency, distribution, mastery, socials, proofPeriod, founder } from '@/config/site'
import { bunnyConfigured, softwareHouseEmbedPath } from '@/lib/mastery/bunny'
import { faqPageLd } from '@/lib/schema'
import { ogImage } from '@/lib/og'
import brain from '@/content/mastery/ai-brain.json'
import { STUDENT_BUILDS } from '@/app/mastery/students'
import LazyEmbed from '@/components/site/LazyEmbed'
import LevelPath from '@/components/mastery/LevelPath'
import { HEADING, PART_1, PART_2, SUBLINE, SUPPORT } from '@/content/message'
import IntegrationAutomation, { AI_AUTOMATION_ANSWER, AI_INTEGRATION_ANSWER, IntegrationAutomationPill } from '@/components/mastery/IntegrationAutomation'
import MasteryShell, { SeeMastery, TalkToZara } from '@/components/mastery/MasteryShell'

const SEO_TITLE = 'Digital Services Program | AI Agents & AI Training in Islamabad'
const SEO_DESCRIPTION =
  'Digital Services Program is an AI company in Islamabad, Pakistan, teaching AI integration, AI automation and AI agents in Urdu to beginners, non-coders and business owners.'

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title: SEO_TITLE, description: SEO_DESCRIPTION, images: [ogImage(SEO_TITLE, '/')] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION, images: [ogImage(SEO_TITLE, '/').url] },
}

// The employee count comes from the AI Brain pack, never typed by hand.
const N = brain.pack.employees

// One array feeds the visible list and the FAQPage JSON-LD. No prices here.
const faqs = [
  { q: 'What is Digital Services Program?',
    a: 'Digital Services Program (DSP) is an AI company based in Islamabad, Pakistan, founded by Sardar Ghaffar. DSP teaches people to build AI agents through DSP AI Agent Mastery.' },
  { q: 'What does DSP sell?',
    a: `One product: AI Mastery. An AI Brain with ${N} AI Employees that work for your business from the next day, and seven levels that teach you to build websites, chatbots and AI agents yourself.` },
  { q: 'What is AI integration?', a: AI_INTEGRATION_ANSWER },
  { q: 'What is AI automation?', a: AI_AUTOMATION_ANSWER },
  { q: 'Do I need to know coding?',
    a: 'No. You describe what you want in plain words, and AI writes the code. Everything is explained step by step, for beginners.' },
  { q: 'What language is it in?',
    a: 'Lectures are in Urdu and English. Templates, slides and downloads are in English.' },
  { q: 'What if I get stuck?',
    a: 'A supervisor helps you for the first 30 days, Sardar debugs your project on WhatsApp, and you can bring any problem to the weekend live session.' },
  { q: 'Where do I start?',
    a: 'On the AI Mastery page. Or message Zara on WhatsApp and ask her anything.' },
]

export default function HomePage() {
  const leads = agency.proof.leads.toLocaleString('en-US')
  const attention = distribution.find((d) => d.id === 'attention')
  const stories = STUDENT_BUILDS.map((v) => ({ ...v, src: bunnyConfigured && v.guid ? `/api/video/${v.guid}` : null }))

  return (
    <MasteryShell
      navTitle="Digital Services Program"
      navLinks={[
        { href: '#part-1', label: 'Part 1: Download it' },
        { href: '#part-2', label: 'Part 2: Seven levels' },
        { href: '#students', label: 'Students' },
        { href: '#instructor', label: 'Instructor' },
        { href: '#faq', label: 'FAQ' },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faqs)) }} />

      {/* 1. HERO */}
      <header className="hero page-first"><div className="wrap">
        <div className="hero-copy">
          <IntegrationAutomationPill />
          <p className="hero-label">DIGITAL SERVICES PROGRAM · AN AI COMPANY</p>
          <p className="hero-tagline hero-tagline-xl">With AI, anyone can build. No code needed.</p>
          <h1>{HEADING}</h1>
          <p className="hero-tagline">{SUBLINE}</p>
          <p className="lead hero-sub">Digital Services Program (DSP) is an AI company in Islamabad, Pakistan, with step by step AI training in Urdu. DSP teaches beginners, non-coders and business owners to build AI agents through <Link className="il" href="/mastery">DSP AI Agent Mastery</Link>, with an AI Brain and {N} AI Employees. First, an AI team that works for you from tomorrow. Then, the skills to build your own AI, step by step.</p>
          <div className="hero-parts">
            <a className="hero-part" href="#part-1">
              <span className="hp-label">{PART_1.label}</span>
              <span className="hp-h">{PART_1.title}</span>
              <span className="hp-line">{PART_1.line}</span>
              <span className="hp-go">See your AI team ↓</span>
            </a>
            <a className="hero-part" href="#part-2">
              <span className="hp-label">{PART_2.label}</span>
              <span className="hp-h">{PART_2.title}</span>
              <span className="hp-line">{PART_2.line}</span>
              <span className="hp-go">See what you&apos;ll build ↓</span>
            </a>
          </div>
          <div className="cta-row hero-cta-top">
            <SeeMastery location="home_hero" />
            <TalkToZara location="home_hero" />
          </div>
          <p className="hero-refund">{SUPPORT} No coding needed · Urdu and English · Lifetime access</p>
        </div>
      </div>

      {/* 2. PROOF STRIP — same figures as /mastery, all from config */}
      <div className="wrap proofwrap" id="proof">
        <h2 className="proof-h">THE SYSTEM OUR COMPANY, DSP, RUNS ON. THE RESULTS ARE REAL.</h2>
        <ul className="proofbar">
          <li className="wide"><b>{agency.revenue.headline}</b><em className="proof-time">{proofPeriod}</em><span>{agency.revenue.proofLabel}</span></li>
          <li><b>{leads}</b><em className="proof-time">{proofPeriod}</em><span>leads handled by our own AI sales employee</span></li>
          <li><b>{mastery.certifiedStudentsDisplay}</b><em className="proof-time">{proofPeriod}</em><span>students certified by Anthropic and our company</span></li>
          <li><b>{mastery.studentCompaniesDisplay}</b><em className="proof-time">{proofPeriod}</em><span>students have started their own companies</span></li>
          {attention && <li><b>{attention.display}</b>{attention.highlight && <em className="proof-time">{attention.highlight}</em>}<span><a className="il" href={socials.facebook} target="_blank" rel="noopener">{attention.metric}</a></span></li>}
        </ul>
        <p className="proof-cred"><span className="proof-who">Led by our founder, <a href={founder.path}>{founder.name}</a></span><span className="proof-creds"><em className="proof-time">Harvard University</em> Agentic AI Foundations · Teaching and consulting since 2002 · Google-certified AI Agentic Trainer</span></p>
      </div></header>

      {/* AI INTEGRATION + AI AUTOMATION (owner, 26 Dec 2026), shared with /mastery */}
      <IntegrationAutomation>
        <SeeMastery location="home_integration_automation" label="Learn both in AI Mastery" />
        <TalkToZara location="home_integration_automation" />
      </IntegrationAutomation>

      {/* 3. PART 1 */}
      <section id="part-1"><div className="wrap">
        <p className="part-label">{PART_1.label}</p>
        <h2>{PART_1.title}</h2>
        <p className="lead wide"><em>Using ChatGPT, Claude or Gemini on their own is like hiring an employee with no memory. Every chat starts from zero.</em></p>
        <p className="lead wide"><b>Your AI Brain fixes that. It holds your business, your voice and your goals, and every AI Employee reads it before starting work.</b></p>
        <div className="steps steps-3">
          <div className="step"><div className="sn">1</div><p>Download your AI Brain after Module 1.</p></div>
          <div className="step"><div className="sn">2</div><p>Install it in Claude in under 25 minutes. Your supervisor helps you.</p></div>
          <div className="step"><div className="sn">3</div><p>Tomorrow, give your first task to an AI Employee by name.</p></div>
        </div>
        <p className="lead wide"><Link className="il" href="/ai-employees">See the {N} AI Employees</Link> · <Link className="il" href="/about">About Digital Services Program</Link></p>
        <div className="cta-row sec-cta"><SeeMastery location="home_part_1" label="Explore DSP AI Agent Mastery" /></div>
      </div></section>

      {/* 4. PART 2 */}
      <section id="part-2" className="band"><div className="wrap">
        <p className="part-label">{PART_2.label}</p>
        <h2 className="h2-big">{PART_2.title}</h2>
        <p className="lead wide">Step by step, you build websites, web apps, chatbots, AI agents and multi-agent systems, then test, secure and deploy them, in seven levels.</p>
        {softwareHouseEmbedPath && (
          <div id="software-house" style={{ marginBlock: '36px 44px' }}>
            <p className="lead wide"><b>Watch how it works.</b> One human, an AI Brain and a ten-role AI software engineering team take a client brief to a live product. 76 seconds.</p>
            <div style={{ width: 'min(1100px, 100%)', marginTop: 18 }}>
              <LazyEmbed src={softwareHouseEmbedPath} title="How to run a software house with an AI Brain, an AI software engineering team and one human in the loop" poster="/software-house-poster.jpg" load="click" style={{ borderRadius: '12px' }} />
            </div>
          </div>
        )}
        <h3 className="sub-h">The seven levels</h3>
        <LevelPath />
        <div className="cta-row sec-cta"><SeeMastery location="home_part_2" label="See the full curriculum" /></div>
      </div></section>

      {/* 5. STUDENTS */}
      <section id="students"><div className="wrap">
        <h2>They started where you are.</h2>
        <div className="stories">
          {stories.map((v) => (
            <div className="card" key={v.name} style={{ padding: '18px' }}>
              {v.src && <LazyEmbed src={v.src} title={`${v.name}, DSP student story`} portrait={Boolean(v.portrait)}
                style={{ maxWidth: v.portrait ? '300px' : undefined, margin: v.portrait ? '0 auto' : undefined, borderRadius: '12px' }} />}
              <div className="by">{v.name} · {v.where}</div>
              <p className="built">{v.line}</p>
            </div>
          ))}
        </div>
        <p className="muted" style={{ marginTop: '22px' }}>Results depend on the work each student puts in.</p>
        <div className="cta-row sec-cta"><SeeMastery location="home_students" /></div>
      </div></section>

      {/* 6. INSTRUCTOR */}
      <section id="instructor" className="band"><div className="wrap">
        <h2>Learn from someone who runs his company this way.</h2>
        <div className="who">
          <div className="portrait"><Image src="/mastery/sardar.jpg" alt="Sardar Ghaffar, founder and lead instructor, Digital Services Program" width={640} height={800} /></div>
          <div>
            <h3><Link href="/sardar-ghaffar">Sardar Ghaffar</Link>, founder of Digital Services Program</h3>
            <ul className="getlist">
              <li>Teaching, training and consulting since 2002, in London, the UAE and Pakistan</li>
              <li>Agentic AI Foundations, Harvard University (2026)</li>
              <li>Google-certified AI Agentic Trainer · Gemini Certified Educator</li>
            </ul>
            <p className="keyline">Our company, DSP, sells Mastery with the same AI Employees it teaches you to run.</p>
          </div>
        </div>
      </div></section>

      {/* 7. FAQ */}
      <section id="faq"><div className="wrap">
        <h2>Questions</h2>
        <div className="faq" style={{ maxWidth: '820px' }}>
          {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div></section>

      {/* 8. FINAL CALL */}
      <section className="final"><div className="wrap">
        <p className="hero-tagline">With AI, anyone can build. No code needed.</p>
        <h2>Your AI Brain is waiting with {N} AI Employees.</h2>
        <p className="lead final-sub">Your AI team starts tomorrow. Your skills grow every day after.</p>
        <div className="cta-row" style={{ justifyContent: 'center' }}>
          <SeeMastery location="home_final" />
          <TalkToZara location="home_final" />
        </div>
      </div></section>
    </MasteryShell>
  )
}
