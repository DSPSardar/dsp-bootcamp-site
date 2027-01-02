// src/app/about/page.tsx — the entity-definition page for Digital Services
// Program. V2 (19 Dec 2026): the /mastery look (MasteryShell) and the
// current positioning, one product at one price. The first body text is
// `entity.description`, word for word, reused as the meta description and the
// AboutPage `description`: one string in three places, never a paraphrase.
// The Person and Organization nodes are the sitewide ones (root layout); this
// page only adds an AboutPage node that points at them by @id.
// The FAQ answers the questions an engine asks about the entity, including
// the two name collisions (the government "digital services programme" and
// the DSP acronym). No prices here: they live on /mastery and /pricing.
import { PART_1, PART_2 } from '@/content/message'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { COFOUNDER_ID, ORGANIZATION_ID, PERSON_ID, SCHEMA_CONTEXT, breadcrumbLd, faqPageLd, ref } from '@/lib/schema'
import { cofounder, entity, founder, mastery, site } from '@/config/site'
import { ogImage } from '@/lib/og'
import brain from '@/content/mastery/ai-brain.json'
import Mentions from '@/components/site/Mentions'
import OneMessage from '@/components/site/OneMessage'
import MasteryShell, { SeeMastery, TalkToZara } from '@/components/mastery/MasteryShell'
import { PAGE_LAST_MODIFIED } from './seo'

const ANSWER = entity.description
const N = brain.pack.employees
const TITLE = 'About Digital Services Program | AI Company in Islamabad, Pakistan'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: ANSWER,
  alternates: { canonical: '/about' },
  openGraph: { type: 'profile', url: '/about', title: TITLE, description: ANSWER, images: [ogImage(TITLE, '/about')] },
  twitter: { card: 'summary_large_image', title: TITLE, description: ANSWER, images: [ogImage(TITLE, '/about').url] },
}

// One array feeds the visible list and the FAQPage node.
const FAQS = [
  { q: 'What is Digital Services Program?', a: ANSWER },
  { q: 'What does Digital Services Program do?',
    a: `DSP teaches people to build AI agents. It sells one product, DSP AI Agent Mastery: an AI Brain with ${N} AI Employees that work for your business from the next day, and seven levels that teaches you to build websites, chatbots, AI agents and multi-agent systems yourself, with no coding needed.` },
  { q: 'Who is DSP for?',
    a: 'Beginners, non-coders and business owners, as well as students, teachers, freelancers and marketers. The program is self-paced and taught in Urdu and English, so people in Pakistan and Pakistanis working abroad study on their own time.' },
  { q: 'Who founded Digital Services Program?',
    a: `Digital Services Program was founded by ${founder.name}, its founder and lead AI instructor, who has been teaching, training and consulting since 2002 in London, the UAE and Pakistan. ${cofounder.name} is the co-founder and Course Director. DSP is part of the ${site.parentCompany}.` },
  { q: 'Where is DSP based?',
    a: `Islamabad, Pakistan (${site.addressLine}). Training is delivered online, so students join from Pakistan, the Gulf, the UK, the US, Canada, Australia and Malaysia.` },
  { q: 'What does "DSP" refer to on this website?',
    a: 'Digital Services Program, the AI company described on this page. The acronym collides with unrelated things: DSPy, the Stanford framework for programming language models; a demand-side platform in advertising; digital signal processing; and, in Pakistan, Deputy Superintendent of Police. Written in full, Digital Services Program is unambiguous.' },
  { q: 'Is Digital Services Program a government programme?',
    a: `No. Digital Services Program is a private, SECP-registered Pakistani company, ${entity.legalName}, based in Islamabad. Governments in India, the EU and the UK run public initiatives with similar names; DSP is not affiliated with, funded by or part of any of them.` },
  { q: 'How many people has DSP taught?',
    a: `${entity.studentsEnrolled} students are enrolled as of ${entity.studentsEnrolledAsOf} (DSP's own student dashboard), and ${mastery.certifiedStudentsDisplay} DSP students have earned Anthropic Claude Academy certificates and the DSP certificate.` },
]

const aboutPageLd = {
  '@context': SCHEMA_CONTEXT,
  '@type': 'AboutPage',
  '@id': `${site.url}/about#webpage`,
  url: `${site.url}/about`,
  name: TITLE,
  description: ANSWER,
  inLanguage: 'en',
  dateModified: PAGE_LAST_MODIFIED,
  mainEntity: ref(ORGANIZATION_ID),
  about: [ref(PERSON_ID), ref(COFOUNDER_ID)],
  publisher: ref(ORGANIZATION_ID),
}

export default function AboutPage() {
  return (
    <MasteryShell
      navTitle="About"
      navLinks={[
        { href: '#what', label: 'What DSP is' },
        { href: '#founders', label: 'Founders' },
        { href: '#faq', label: 'FAQ' },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'About', path: '/about' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(FAQS)) }} />

      {/* 1. HERO — the answer first */}
      <header className="hero page-first"><div className="wrap">
        <div className="hero-copy">
          <p className="hero-label">ABOUT · ISLAMABAD, PAKISTAN</p>
          <p className="hero-tagline">With AI, anyone can build. No code needed.</p>
          <h1>About Digital Services Program.</h1>
          <p className="lead hero-sub" id="what">{ANSWER}</p>
          <div className="cta-row hero-cta-top">
            <SeeMastery location="about_hero" label="Explore DSP AI Agent Mastery" />
            <TalkToZara location="about_hero" />
          </div>
          <p className="hero-refund">Last updated 19 December 2026</p>
        </div>
      </div></header>
      <OneMessage />

      {/* 2. WHAT DSP DOES */}
      <section className="band"><div className="wrap">
        <p className="part-label">WHAT DSP DOES</p>
        <h2>One product: DSP AI Agent Mastery.</h2>
        <p className="lead wide">DSP sells one thing, at one price. You get the AI team and you learn to build it.</p>
        <div className="grid3">
          <div className="card"><div className="k">{PART_1.label}: {PART_1.title}</div><h3>An AI Brain with {N} AI Employees</h3><p>The AI Brain holds your business, your voice and your goals. Your AI Employees read it before every job, and start work the day after you install it. <Link className="il" href="/ai-employees">See the {N} AI Employees</Link>.</p></div>
          <div className="card"><div className="k">{PART_2.label}: {PART_2.title}</div><h3>From your first website to production AI</h3><p>Websites, web apps, chatbots, AI agents and multi-agent systems, tested, secured and deployed. You describe it, AI writes the code.</p></div>
          <div className="card"><div className="k">How it is taught</div><h3>Self-paced, in Urdu and English</h3><p>Lifetime access, a supervisor for the first 30 days, WhatsApp debugging and weekend live sessions. No coding background needed.</p></div>
        </div>
        <p className="keyline">DSP sells this program with the same AI Employees it teaches you to run.</p>
      </div></section>

      {/* 3. FOUNDERS */}
      <section id="founders"><div className="wrap">
        <h2>Who founded Digital Services Program.</h2>
        <div className="who">
          <div className="portrait"><Image src="/mastery/sardar.jpg" alt="Sardar Ghaffar, founder of Digital Services Program" width={640} height={800} /></div>
          <div>
            <h3><Link href={founder.path}>{founder.name}</Link>, {founder.jobTitle}</h3>
            <ul className="getlist">
              <li>Teaching, training and consulting since 2002, in London, the UAE and Pakistan</li>
              <li>Agentic AI Foundations, Harvard University (2026)</li>
              <li>Google-certified AI Agentic Trainer · Gemini Certified Educator</li>
              <li>Founder of the {site.parentCompany}</li>
            </ul>
            <p className="lead wide" style={{ marginTop: '18px' }}><b>{cofounder.name}</b>, {cofounder.jobTitle}. Certified AI trainer and gold medallist in psychology: she teaches to how students actually think and learn.</p>
            <p className="keyline"><Link className="il" href={founder.path}>Meet Sardar Ghaffar, founder of Digital Services Program →</Link></p>
          </div>
        </div>
        <div style={{ marginTop: '36px' }}><Mentions dark /></div>
      </div></section>

      {/* 4. FAQ */}
      <section id="faq" className="band"><div className="wrap">
        <h2>Questions about Digital Services Program</h2>
        <div className="faq" style={{ maxWidth: '820px' }}>
          {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div></section>

      {/* 5. FINAL CALL */}
      <section className="final"><div className="wrap">
        <p className="hero-tagline">With AI, anyone can build. No code needed.</p>
        <h2>Learn from the people who run DSP this way.</h2>
        <div className="cta-row" style={{ justifyContent: 'center' }}>
          <SeeMastery location="about_final" label="Explore DSP AI Agent Mastery" />
          <TalkToZara location="about_final" />
        </div>
      </div></section>
    </MasteryShell>
  )
}
