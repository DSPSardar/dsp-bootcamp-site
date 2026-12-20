// src/app/agents/case-studies/page.tsx — Problem → Architecture → Result.
// V2 (19 Dec 2026): the /mastery look (MasteryShell). DSP sells one product
// (AI Mastery), so these are proof of the method taught there, not an
// agency offer: no sales wording about client builds or subscriptions.
import type { Metadata } from 'next'
import { breadcrumbLd } from '@/lib/schema'
import MasteryShell, { SeeMastery, TalkToZara } from '@/components/mastery/MasteryShell'
import Link from 'next/link'
import { mastery } from '@/config/site'
import { ogImage } from '@/lib/og'

export const metadata: Metadata = {
  title: { absolute: 'Case Studies: AI Agent Systems | Digital Services Program' },
  description:
    'How Digital Services Program (DSP) builds production AI agent systems: the RankPilot 7-agent SEO system and multi-tenant restaurant phone-agent deployments, told as Problem → Architecture → Result.',
  alternates: { canonical: '/agents/case-studies' },
  openGraph: {
    type: 'website',
    url: '/agents/case-studies',
    title: 'Case Studies: AI Agent Systems | Digital Services Program',
    description: 'Real agent systems in production: RankPilot 7-agent SEO and restaurant phone AI.',
    images: [ogImage('Case Studies: AI Agent Systems | Digital Services Program', '/agents/case-studies')],
  },
}

type CaseStudy = {
  id: string
  kicker: string
  title: string
  problem: string
  architecture: string[]
  result: string
}

const CASES: CaseStudy[] = [
  {
    id: 'rankpilot',
    kicker: 'Multi-agent system · SEO',
    title: 'RankPilot — a 7-agent SEO system',
    problem:
      'SEO content production is a pipeline problem: keyword research, competitor analysis, briefs, drafts, on-page optimisation, internal linking, and QA — each step a different skill, each handoff a place where quality dies. Done by hand it is slow; done by one generic AI prompt it is mediocre.',
    architecture: [
      'Seven specialised agents, one per pipeline stage — researcher, competitor analyst, brief writer, drafter, on-page optimiser, internal-linker, and QA reviewer.',
      'An orchestrator routes work between them and enforces stage gates: no draft starts without an approved brief, nothing ships without passing QA rules.',
      'Each agent has its own job description, tools, and knowledge — the QA agent literally holds the style guide and checks the others\' work against it.',
    ],
    result:
      'A content pipeline that runs end-to-end with human review at the gates instead of human labour at every stage — consistent briefs, consistent drafts, and QA that never gets tired. The same pattern, one agent per job with gates between them, is how the AI Employees in DSP AI Agent Mastery work together.',
  },
  {
    id: 'restaurant',
    kicker: 'Voice agent · US restaurants',
    title: 'Restaurant phone-ordering agent, multi-tenant',
    problem:
      'US restaurants lose orders every day to unanswered phones — the rush hour that fills the dining room is the same hour the phone gets dropped. Hiring for the phone is expensive; missing the call is worse. And every restaurant that wants an AI answer can\'t wait months for a custom build.',
    architecture: [
      'A single multi-tenant voice-agent platform: each restaurant is configuration — menu, prices, hours, specials — not a new codebase.',
      'The agent answers on the first ring, takes the order conversationally, handles menu questions, and confirms the order back to the caller.',
      'Completed orders are delivered to the restaurant by text and email the moment the call ends; guardrails keep the agent inside its menu and policies.',
    ],
    result:
      'Restaurants go live in days, not months. Every call answered, every order captured, no hold music, and one platform serves them all.',
  },
]

export default function CaseStudiesPage() {
  return (
    <MasteryShell navTitle="Case Studies" navLinks={CASES.map((c) => ({ href: `#${c.id}`, label: c.title.split(' — ')[0] }))}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'Case studies', path: '/agents/case-studies' }])) }} />

      {/* HERO */}
      <header className="hero page-first"><div className="wrap">
        <div className="hero-copy">
          <p className="hero-label">CASE STUDIES · DIGITAL SERVICES PROGRAM</p>
          <h1>Problem. Architecture. Result.</h1>
          <p className="lead hero-sub">How Digital Services Program (DSP) builds AI agent systems, told the way an engineer would tell it, not the way a brochure would. The same methods are taught step by step in <Link className="il" href="/mastery">DSP AI Agent Mastery</Link>.</p>
        </div>
      </div></header>

      {/* CASES */}
      {CASES.map((c, i) => (
        <section key={c.id} id={c.id} className={i % 2 === 0 ? 'band' : undefined}><div className="wrap">
          <p className="part-label">{c.kicker.toUpperCase()}</p>
          <h2>{c.title}</h2>
          <div className="grid3">
            <div className="card"><div className="k">Problem</div><p>{c.problem}</p></div>
            <div className="card"><div className="k">Architecture</div>{c.architecture.map((a, j) => <p key={j} style={{ marginBottom: '.7rem' }}>{a}</p>)}</div>
            <div className="card"><div className="k">Result</div><p>{c.result}</p></div>
          </div>
        </div></section>
      ))}

      {/* FINAL CALL */}
      <section className="final"><div className="wrap">
        <p className="hero-tagline">The miracle of AI: everyone is a programmer now. No code needed.</p>
        <h2>Learn to build the next one yourself.</h2>
        <div className="cta-row" style={{ justifyContent: 'center' }}>
          <SeeMastery location="cases_final" label={`${mastery.shortName}, ${mastery.priceDisplay} one-time`} />
          <TalkToZara location="cases_final" />
        </div>
      </div></section>
    </MasteryShell>
  )
}
