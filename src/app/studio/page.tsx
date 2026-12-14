// src/app/studio/page.tsx: "The AI Brain at work". Real jobs done by the AI
// Employees, the AI Brain map, the 15 steps, and Zara to try for yourself.
//
// Wears the /mastery shell like /ai-brain and /ai-employees (their CSS is
// imported read-only). No price on this page. "Live" is said about Zara only.
// Data: the 18, the 15 steps and what each employee reads come from
// src/data/brandingSystem.ts; jobs from src/data/studioJobs.ts; every DSP
// figure from src/config/site.ts.
import type { Metadata } from 'next'
import Link from 'next/link'
import brain from '@/content/mastery/ai-brain.json'
import { CLIENT_ROWS, STAGES, TEAMS } from '@/data/brandingSystem'
import { STUDIO_JOBS } from '@/data/studioJobs'
import { STUDENT_BUILDS } from '@/app/mastery/students'
import { agency, site } from '@/config/site'
import { bunnyConfigured } from '@/lib/mastery/bunny'
import { ogImage } from '@/lib/og'
import LazyEmbed from '@/components/site/LazyEmbed'
import ProofCounters from '@/components/site/ProofCounters'
import SiteFooter from '@/components/site/SiteFooter'
import SiteHeader from '@/components/site/SiteHeader'
import TrackedLink from '@/components/site/TrackedLink'
import BrainMap from './BrainMap'
import JobGrid from './JobGrid'
import StationDetail from './StationDetail'
import { MAP_H, MAP_W, RINGS, STATIONS } from './stations'
import { SEO_DESCRIPTION, SEO_TITLE } from './seo'
import '@/app/site.css'
import '@/app/mastery/mastery.css'
import '@/app/ai-employees/ai-employees.css'
import './studio.css'

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: '/studio' },
  openGraph: {
    type: 'website',
    url: '/studio',
    siteName: site.name,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [ogImage(SEO_TITLE, '/studio')],
  },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION, images: [ogImage(SEO_TITLE, '/studio').url] },
}

const N = brain.pack.employees
const TAGLINE = 'Lessons nahi, system.'
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

function ZaraButton({ location }: { location: string }) {
  return (
    <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={ZARA_HREF} event="whatsapp_cta_click" params={{ cta: `studio_${location}_zara` }}>
      Talk to Zara
    </TrackedLink>
  )
}
function BrainButton({ location, main = false, children = 'Get the AI Brain' }: { location: string; main?: boolean; children?: React.ReactNode }) {
  return (
    <TrackedLink className={`btn ${main ? 'btn-gold' : 'btn-ghost'}`} href="/mastery" event="academy_cta_click" params={{ cta: `studio_${location}` }}>
      {children}
    </TrackedLink>
  )
}

export default function StudioPage() {
  // The first job with a screen recording leads the page. No recording, no player.
  const lead = bunnyConfigured ? STUDIO_JOBS.find((job) => job.recording)?.recording : undefined
  const jobs = STUDIO_JOBS.map((job) => ({
    ...job,
    team: TEAMS.find((t) => t.people.some(([name]) => name === job.employee))?.name ?? '',
  }))
  // The same stories as /mastery, in the same order; a card needs its video here.
  const stories = STUDENT_BUILDS.filter((s) => s.guid).slice(0, 3)
  return (
    <>
    <div className="dsp-site mastery-sitebar"><SiteHeader /></div>
    <main className="page-mastery page-aiemp page-studio" id="top">

{/* 1 · HERO */}
<header className="hero page-first"><div className="wrap">
  <div>
    <p className="studio-tagline">{TAGLINE}</p>
    <h1>Watch the <em>AI Brain</em> work.</h1>
    <p className="lead">One AI Brain, {N} AI Employees, real jobs.</p>
    <div className="cta-row">
      <ZaraButton location="hero" />
      <BrainButton location="hero" />
    </div>
  </div>
  {lead && (
    <div className="hero-video">
      <LazyEmbed src={`/api/video/${lead.guid}`} title={lead.title} poster={lead.poster} load="click" />
    </div>
  )}
</div></header>

{/* 2 · PROOF */}
<section id="proof" className="tight"><div className="wrap">
  <h2>DSP runs its own admissions on an AI Employee.</h2>
  <p className="answer">Zara answers DSP&apos;s WhatsApp. These are her numbers.</p>
  <div className="studio-proof"><ProofCounters /></div>
  <p className="muted">
    Sales and time-to-live: {agency.hubName}, DSP account, as of {fmtDate(agency.proof.asOf)}.
    Leads and zero-takeover rate: {agency.proof.kpiSource}, as of {fmtDate(agency.proof.kpiAsOf)}.
    These are DSP&apos;s own figures. Your results depend on your leads, your offer and your price.
  </p>
</div></section>

{/* 3 · REAL JOBS */}
<section id="jobs"><div className="wrap">
  <div className="eyebrow">Real jobs</div>
  <h2>What was asked, who did it, and what came back.</h2>
  <p className="answer">Work DSP&apos;s own AI Employees did for DSP. The request is shown exactly as it was typed.</p>
  <JobGrid jobs={jobs} videos={bunnyConfigured} />
</div></section>

{/* 4 · THE AI BRAIN MAP (drawing on desktop; on a phone, or without
    JavaScript, the list does the same job) */}
<section id="map"><div className="wrap">
  <div className="eyebrow">The AI Brain map</div>
  <h2>One AI Brain in the centre. {N} AI Employees around it.</h2>
  <p className="answer">Every AI Employee reads your AI Brain before it starts, so the work always fits your business.</p>
  <BrainMap stations={STATIONS} rings={RINGS.map(({ rx, ry }) => ({ rx, ry }))} width={MAP_W} height={MAP_H} />
  <div className="studio-teams">
    {TEAMS.map((t, ti) => (
      <div key={t.name}>
        <h3><span className={`team-key key-${ti + 1}`} aria-hidden="true" />{t.name} · {t.people.length}</h3>
        {STATIONS.filter((st) => st.ring === ti).map((st) => (
          <details key={st.id} id={st.id}>
            <summary>{st.name}</summary>
            <StationDetail station={st} />
          </details>
        ))}
      </div>
    ))}
  </div>
  <p><Link prefetch={false} className="paylink" href="/ai-employees">Meet all {N} AI Employees →</Link></p>
  <div className="studio-agents">
    <h3>WhatsApp AI Employees on {agency.hubName}</h3>
    <p className="answer">These {agency.employees.length} are separate from the {N} above. They talk to customers on WhatsApp and phone.</p>
    <ul>
      {agency.employees.map((e) => (
        <li key={e.id}><Link prefetch={false} href={`/ai-employees/${e.id}`}><b>{e.name}</b> <span>{e.role}</span></Link></li>
      ))}
    </ul>
  </div>
</div></section>

{/* 5 · THE 15 BRANDING STEPS */}
<section id="steps"><div className="wrap">
  <div className="eyebrow">The 15 branding steps</div>
  <h2>Four stages, from who you are to what people say about you.</h2>
  <div className="studio-stages">
    {STAGES.map((st) => (
      <div key={st.name}>
        <h3>{st.name}</h3>
        <ol start={Number(st.rows[0][0])}>
          {st.rows.map(([n, step, what]) => (
            <li key={n}><b>{step}</b> <span>{what}</span></li>
          ))}
        </ol>
      </div>
    ))}
  </div>
  <p className="studio-then">Then {CLIENT_ROWS.length} AI Employees turn the brand into clients.</p>
</div></section>

{/* 6 · TRY IT YOURSELF: the one thing on this page called live */}
<section id="try" className="tight"><div className="wrap">
  <div className="samesys-box">
    <h2>Don&apos;t take the page&apos;s word for it. Ask Zara.</h2>
    <p className="answer">Zara is live on WhatsApp now. Ask her anything about the AI Brain.</p>
    <div className="cta-row"><ZaraButton location="try" /></div>
  </div>
</div></section>

{/* 7 · STUDENT STORIES (src/app/mastery/students.ts, unchanged) */}
<section id="students"><div className="wrap">
  <div className="eyebrow">Students</div>
  <h2>What students built, in their own words.</h2>
  <div className="studio-stories">
    {stories.map((s) => (
      <article className="card" key={s.guid}>
        {bunnyConfigured && (
          <LazyEmbed src={`/api/video/${s.guid}`} title={`${s.name}, DSP student story`} portrait={Boolean(s.portrait)} load="click" />
        )}
        <p className="built"><b>{s.built}</b>{s.line}</p>
        <div className="by">{s.name} · {s.where}</div>
      </article>
    ))}
  </div>
  <p className="muted">Results depend on the work you put in. These are individual students, not a promise of income.</p>
</div></section>

{/* 8 · FINAL ACTION */}
<section className="final"><div className="wrap">
  <p className="studio-tagline">{TAGLINE}</p>
  <h2>Get the AI Brain with {N} AI Employees.</h2>
  <div className="cta-row">
    <BrainButton location="final" main>Get the AI Brain with {N} AI Employees</BrainButton>
  </div>
</div></section>
    </main>
    <div className="dsp-site"><SiteFooter /></div>
    </>
  )
}
