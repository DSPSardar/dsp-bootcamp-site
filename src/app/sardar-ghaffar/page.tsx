// src/app/sardar-ghaffar/page.tsx — the founder's entity page. V2 (19 Dec
// 2026): the /mastery look (MasteryShell) and the current positioning, one
// product. This is the ONE URL the founder's Person node (src/lib/schema.ts,
// PERSON_ID) points at, and the target of every byline on the site. Every
// fact comes from src/config/site.ts (`founder`, `entity`) so the name,
// title, one-sentence description and credential links match /about,
// /mastery and the off-site profiles. The Urdu paragraph is real content for
// the Urdu-speaking audience (lang="ur").
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { entity, founder, mastery, site, socials } from '@/config/site'
import { getAllPosts } from '@/lib/posts'
import { ORGANIZATION_ID, PERSON_ID, SCHEMA_CONTEXT, breadcrumbLd, ref } from '@/lib/schema'
import Mentions from '@/components/site/Mentions'
import MasteryShell, { SeeMastery, TalkToZara } from '@/components/mastery/MasteryShell'
import { PAGE_LAST_MODIFIED } from './seo'

const CANONICAL = `${site.url}${founder.path}`
const TITLE = `${founder.name} | Founder of Digital Services Program`
const DESCRIPTION = founder.description

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: founder.path },
  openGraph: {
    type: 'profile',
    url: founder.path,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: founder.image, width: 640, height: 800, alt: `${founder.name}, founder of Digital Services Program` }],
  },
}

// ProfilePage whose mainEntity is the sitewide Person node (root layout).
const profilePageLd = {
  '@context': SCHEMA_CONTEXT,
  '@type': 'ProfilePage',
  '@id': `${CANONICAL}#webpage`,
  url: CANONICAL,
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: ['en', 'ur'],
  dateModified: PAGE_LAST_MODIFIED,
  mainEntity: ref(PERSON_ID),
  about: ref(PERSON_ID),
  publisher: ref(ORGANIZATION_ID),
}

const frameworks = [
  { name: 'Agent = Claude + Job Description + Tools + Loop', what: 'The four-part formula every DSP build starts from.' },
  { name: 'The 7-Part Job Description', what: 'Role, Goal, Audience, Tone, Steps, Rules, Examples: how a system prompt is written at DSP.', href: '/frameworks/7-part-job-description' },
  { name: 'The Memory Ladder', what: 'From a single prompt to RAG: which kind of memory an agent needs, and when.', href: '/frameworks/memory-ladder' },
  { name: 'The Agent Idea Filter', what: 'The test an idea passes before anyone builds it.', href: '/frameworks/agent-idea-filter' },
  { name: 'The AI Brain', what: 'One memory of your business that every AI Employee reads before it works.' },
  { name: 'The AI Employee', what: 'An agent with a job, tools and a loop, deployed to a live URL: the project every Mastery student ships.', href: '/what-is-an-ai-employee' },
] as const

export default function SardarGhaffarPage() {
  const posts = getAllPosts()

  return (
    <MasteryShell
      navTitle={founder.name}
      navLinks={[
        { href: '#who', label: 'Who he is' },
        { href: '#frameworks', label: 'What he teaches' },
        { href: '#writing', label: 'Writing' },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: founder.name, path: founder.path }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageLd) }} />

      {/* 1. HERO */}
      <header className="hero page-first"><div className="wrap">
        <div className="who" style={{ alignItems: 'center' }}>
          <div className="hero-copy">
            <p className="hero-label">{founder.jobTitle.toUpperCase()} · DIGITAL SERVICES PROGRAM</p>
            <h1>{founder.name}</h1>
            <p className="lead hero-sub">{founder.description}</p>
            <div className="cta-row hero-cta-top">
              <SeeMastery location="founder_hero" label={`Learn from him: ${mastery.shortName}`} />
              <a className="btn btn-ghost" href={founder.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="portrait"><Image src={founder.image} alt={`${founder.name}, founder of Digital Services Program`} width={640} height={800} priority /></div>
        </div>
      </div></header>

      {/* 2. WHO HE IS */}
      <section id="who" className="band"><div className="wrap">
        <h2>Teaching technology since 2002. Building AI agents since they existed.</h2>
        <p className="lead wide">{founder.name} (full name {founder.alternateName}) founded <Link className="il" href="/about">Digital Services Program</Link> in {site.city}, {site.country}, together with its Course Director, Sundus Khan. DSP is an AI company that sells one product, <Link className="il" href="/mastery">{mastery.name}</Link>: an AI Brain with AI Employees from day one, and a self-paced program in Urdu and English that teaches people to build AI agents themselves.</p>
        <p className="lead wide">He teaches the DSP method himself: students describe an agent in plain words, Claude writes the code, and every student finishes with an AI Employee running at a live URL.</p>
        <ul className="getlist">
          <li>Founder &amp; Lead Instructor, Digital Services Program (DSP), Islamabad</li>
          <li>Agentic AI course, Harvard University</li>
          <li>Google Certified AI Agentic Trainer · Gemini Certified Educator (2025–2028)</li>
          <li>Anthropic (Claude)-verified educator</li>
          <li>24+ years in IT in London, the UAE and Pakistan; teaching since 2002</li>
          <li>Founder, {site.parentCompany}</li>
          <li>Teaches in Urdu and English to students in {entity.areaServed.length} countries</li>
        </ul>
        <div className="grid3" style={{ marginTop: '36px' }}>
          <a className="card" href={founder.credentials[0].url} target="_blank" rel="noopener noreferrer">
            <Image src="/gemini-certified-educator-badge.png" alt="Gemini Certified Educator badge issued by Google for Education" width={72} height={72} />
            <h3 style={{ marginTop: '12px' }}>Gemini Certified Educator</h3>
            <p>Issued by Google for Education, valid to Oct 2028. Verify credential ↗</p>
          </a>
          <a className="card" href={founder.credentials[1].url} target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element -- external Kaggle SVG badge, served as-is */}
            <img src="/kaggle-vibecoding-agents-badge.svg" alt="Google/Kaggle 5-Day AI Agents: Intensive Vibe Coding Course certification badge" width={72} height={72} />
            <h3 style={{ marginTop: '12px' }}>Google/Kaggle: 5-Day AI Agents</h3>
            <p>Certified by Google, Intensive Vibe Coding Course, 2026. Verify credential ↗</p>
          </a>
          <div className="card">
            <div className="k">Find him elsewhere</div>
            <ul className="getlist" style={{ marginTop: '10px' }}>
              <li><a className="il" href={founder.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="il" href={socials.youtube} target="_blank" rel="noopener noreferrer">YouTube: @DigitalServicesProgram</a></li>
              <li><a className="il" href={socials.github} target="_blank" rel="noopener noreferrer">GitHub: DSPSardar</a></li>
              <li><a className="il" href={founder.udemy} target="_blank" rel="noopener noreferrer">Udemy: free AI agents course in Urdu</a></li>
              <li><a className="il" href={socials.facebook} target="_blank" rel="noopener noreferrer">Facebook: Digital Services Program</a></li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: '28px' }}><Mentions dark /></div>
      </div></section>

      {/* 3. URDU */}
      <section><div className="wrap">
        <p className="part-label">اردو میں</p>
        <p lang="ur" dir="rtl" className="lead wide" style={{ fontSize: '1.25rem', lineHeight: 1.9 }}>
          سردار غفار ڈیجیٹل سروسز پروگرام (DSP) اسلام آباد کے بانی اور لیڈ انسٹرکٹر ہیں۔ وہ 2002 سے ٹیکنالوجی پڑھا رہے ہیں اور لندن، متحدہ عرب امارات اور پاکستان میں 24 سال سے زیادہ آئی ٹی کا تجربہ رکھتے ہیں۔ گوگل اور اینتھروپک (Claude) سے تصدیق شدہ AI ٹرینر ہیں اور DSP AI Agent Mastery میں اردو اور انگریزی میں سکھاتے ہیں کہ بغیر کوڈنگ سیکھے AI ایجنٹ کیسے بنائے، لانچ کیے اور بیچے جاتے ہیں۔
        </p>
      </div></section>

      {/* 4. FRAMEWORKS */}
      <section id="frameworks" className="band"><div className="wrap">
        <h2>What he teaches: the DSP frameworks.</h2>
        <p className="lead wide">Named, repeatable methods every DSP student learns and every DSP build uses.</p>
        <div className="grid3">
          {frameworks.map((f) => (
            <div className="card" key={f.name}>
              <h3>{'href' in f ? <Link className="il" href={f.href}>{f.name}</Link> : f.name}</h3>
              <p>{f.what}</p>
            </div>
          ))}
        </div>
      </div></section>

      {/* 5. WRITING */}
      <section id="writing"><div className="wrap">
        <h2>{posts.length} articles on the DSP blog.</h2>
        <p className="lead wide">Plus the program itself: <Link className="il" href={mastery.url}>{mastery.name}</Link>.</p>
        <ul className="getlist" style={{ columns: 2, columnGap: '2rem' }}>
          {posts.map((p) => (
            <li key={p.slug} style={{ breakInside: 'avoid' }}>
              <Link className="il" href={`/blog/${p.slug}`}>{p.title}</Link>{' '}
              <span className="muted" style={{ fontSize: '12px' }}>· <time dateTime={p.date}>{p.date.slice(0, 10)}</time></span>
            </li>
          ))}
        </ul>
      </div></section>

      {/* 6. FINAL CALL */}
      <section className="final"><div className="wrap">
        <p className="hero-tagline">The miracle of AI: everyone is a programmer now. No code needed.</p>
        <h2>Learn from him.</h2>
        <div className="cta-row" style={{ justifyContent: 'center' }}>
          <SeeMastery location="founder_final" label={`Explore ${mastery.shortName}`} />
          <TalkToZara location="founder_final" />
        </div>
      </div></section>
    </MasteryShell>
  )
}
