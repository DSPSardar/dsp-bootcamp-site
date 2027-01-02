// src/app/ai-brain/page.tsx — the AI Branding System: one AI Brain, its
// 18 AI Employees and the 15 branding steps they cover (11 Dec 2026).
//
// Copy is WEBSITE-CONTENT.md section 2, word for word. The page wears the
// /mastery visual shell exactly like /ai-employees: ../mastery/mastery.css and
// ../ai-employees/ai-employees.css are imported read-only, no new styles.
// Rules: no price anywhere on this page; every main button reads "Get the AI
// Brain" and goes to /mastery; "Talk to Zara" is the second hero button.
// The 15 steps live at #steps (linked from Home and /mastery): tables on
// desktop, stacked cards on a phone (.stagetable in ai-employees.css).
// The employee count comes from src/content/mastery/ai-brain.json (the pack
// students download), and every DSP figure from src/config/site.ts.
import { TwoPaths, WorkingDay } from '@/components/site/OneSystem'
import type { Metadata } from 'next'
import Link from 'next/link'
import brain from '@/content/mastery/ai-brain.json'
import { ORGANIZATION_ID, breadcrumbLd as breadcrumbLd_build, faqPageLd } from '@/lib/schema'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import TrackedLink from '@/components/site/TrackedLink'
import MasteryClient from '@/app/mastery/MasteryClient'
import { COURSE_ID } from '@/app/mastery/schema'
import { agency, distribution, mastery, site, proofPeriod } from '@/config/site'
import { PAGE_LAST_MODIFIED, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import { TEAMS as SITE_TEAMS } from '@/content/message'
import OneMessage from '@/components/site/OneMessage'
import '@/app/site.css'
import '@/app/mastery/mastery.css'
import '@/app/ai-employees/ai-employees.css'
import { ogImage } from '@/lib/og'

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
    images: [ogImage(SEO_TITLE, '/ai-brain')],
  },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION, images: [ogImage(SEO_TITLE, '/ai-brain').url] },
}

const N = brain.pack.employees
const MAIN_LABEL = 'Get the AI Brain'
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`

// The 18 AI Employees, one line each (WEBSITE-CONTENT.md 2).
const LINES: { name: string; people: [string, string][] }[] = [
  {
    name: 'lines 1',
    people: [
      ['Outreach Expert', 'finds the right prospects and drafts the first message.'],
      ['Competitor Analyst', 'studies your competitors and shows the gap you can win.'],
      ['Proposal Writer', 'turns a call into a clear proposal with a price.'],
      ['Follow-up Manager', 'tracks every lead and drafts the next message, so nobody is forgotten.'],
    ],
  },
  {
    name: 'lines 2',
    people: [
      ['Brand Strategist', 'sets your mission, values, positioning, story and names, and checks every quarter that the brand still matches.'],
      ['Content Creator', 'posts, scripts, captions and emails in your voice.'],
      ['Social Growth Strategist', 'what to post, when, and why.'],
      ['YouTube Growth Strategist', 'video ideas, titles, descriptions and thumbnails.'],
      ['Ads Reviewer', 'reads your ad results and says what to stop, keep and test.'],
      ['SEO & AI Search Specialist', 'helps you get found on Google, Google Maps, and in answers from ChatGPT, Gemini and Perplexity.'],
      ['PR & Reputation Manager', 'replies to reviews, writes press releases, tracks what people say about you, and drafts crisis replies.'],
      ['Brand Designer', 'your logo, colours and brand rules, kept in one place.'],
      ['Poster Designer', 'clean, on-brand posters and social graphics.'],
      ['Video Editor', 'turns raw recordings into clean videos and short clips.'],
    ],
  },
  {
    name: 'lines 3',
    people: [
      ['Personal Assistant', 'plans your day and prepares you for meetings.'],
      ['Customer Support', 'drafts replies to questions and complaints.'],
      ['Software Engineer', 'builds your website, apps and tools, with a full dev team behind it.'],
      ['Presentation Designer', 'turns notes into a clear slide deck.'],
    ],
  },
]
// The job lines above are regrouped under the site's four teams (message.ts).
const LINE_OF = new Map(LINES.flatMap((t) => t.people).map((p) => [p[0], p]))
const TEAMS: { name: string; people: [string, string][] }[] = SITE_TEAMS.map((t) => ({
  name: t.name,
  people: t.employees.map((n) => { const p = LINE_OF.get(n); if (!p) throw new Error(`/ai-brain: no job line for "${n}"`); return p }),
}))
// Running number 01–18 across the teams.
const ALL = TEAMS.flatMap((t) => t.people)
const NUM = new Map(ALL.map(([name], i) => [name, String(i + 1).padStart(2, '0')]))
// The list above and the pack students download must agree, or the build stops.
if (ALL.length !== N) {
  throw new Error(`/ai-brain lists a different number of AI Employees than ai-brain.json (${N})`)
}

// The 15 steps of the AI Branding System, in 4 stages (WEBSITE-CONTENT.md 2).
type StepRow = [string, string, string, string] // #, step, what you get, AI Employees
const STAGES: { name: string; rows: StepRow[] }[] = [
  {
    name: 'Stage 1. Foundation: who you are',
    rows: [
      ['1', 'Brand strategy', 'Mission, vision, values, purpose', 'Brand Strategist'],
      ['2', 'Market and competitor research', 'Your customer, your competitors, the gap you can win', 'Competitor Analyst'],
      ['3', 'Positioning and brand story', 'Why you, your promise, your story, tagline', 'Brand Strategist, Content Creator'],
      ['4', 'Naming and brand architecture', 'Names for products and sub-brands, and how they fit together', 'Brand Strategist'],
      ['5', 'Voice and messaging', 'How you sound, key messages, words to use and avoid', 'Brand Strategist, Content Creator'],
    ],
  },
  {
    name: 'Stage 2. Identity: how you look',
    rows: [
      ['6', 'Visual identity', 'Logo, colours, fonts, image style', 'Brand Designer'],
      ['7', 'Brand guidelines', 'A one-page brand guide', 'Brand Designer'],
      ['8', 'Corporate collateral', 'Business card, letterhead, email signature, invoice, company profile, pitch deck, social and WhatsApp profile kit', 'Brand Designer, Presentation Designer'],
    ],
  },
  {
    name: 'Stage 3. Presence: where you are seen and found',
    rows: [
      ['9', 'Digital presence', 'Website, social profiles, Google Business Profile', 'Software Engineer, SEO & AI Search Specialist'],
      ['10', 'Content and campaigns', 'Posts, posters, reels, YouTube videos, ads', 'Content Creator, Poster Designer, Video Editor, Social Growth Strategist, YouTube Growth Strategist, Ads Reviewer'],
      ['11', 'AI search visibility', 'Being named when people ask ChatGPT, Gemini or Perplexity', 'SEO & AI Search Specialist'],
    ],
  },
  {
    name: 'Stage 4. Reputation: what people say about you',
    rows: [
      ['12', 'Customer experience', 'On-brand replies and support answers, your day and meetings organised', 'Customer Support, Personal Assistant'],
      ['13', 'PR and reputation', 'Review replies, press releases, media pitches, brand mention tracking, crisis replies', 'PR & Reputation Manager'],
      ['14', 'Employer branding', 'Why work with you, company LinkedIn, job posts, culture posts', 'Content Creator, Brand Strategist'],
      ['15', 'Brand audit', 'A check every quarter that everything is still on brand, and a monthly report', 'Brand Strategist, PR & Reputation Manager'],
    ],
  },
]
// Then: turn the brand into clients. Not a branding step.
const CLIENT_ROWS: [string, string, string][] = [
  ['Find', 'A prospect list and first messages', 'Outreach Expert'],
  ['Follow up', 'Every lead tracked, the next message drafted', 'Follow-up Manager'],
  ['Close', 'A clear proposal with a price', 'Proposal Writer'],
]
// Every employee named in the steps must be one of the 18, or the build stops.
for (const who of [...STAGES.flatMap((st) => st.rows.map((r) => r[3])), ...CLIENT_ROWS.map((r) => r[2])]) {
  for (const name of who.split(', ')) {
    if (!NUM.has(name)) throw new Error(`/ai-brain #steps names "${name}", who is not one of the AI Employees`)
  }
}
if (STAGES.flatMap((st) => st.rows).length !== 15) throw new Error('/ai-brain #steps must list exactly 15 steps')

// How it is set up: 30 days with a supervisor.
const WEEKS: [string, string, string][] = [
  ['1. Foundation and identity', 'Download and install your AI Brain. Fill it with your business, offers, customers and voice. Mission, values and positioning. Logo, colours, brand guide, business card and company profile.', 'Brand Strategist, Competitor Analyst, Brand Designer, Presentation Designer, Personal Assistant'],
  ['2. Be seen', 'Your first week of posts, posters and short videos, all on brand.', 'Content Creator, Poster Designer, Video Editor, Social Growth Strategist, YouTube Growth Strategist'],
  ['3. Be found and trusted', 'Website pages, Google Business Profile, search and AI-search plan, ready replies for customer questions, review replies.', 'Software Engineer, SEO & AI Search Specialist, Customer Support, PR & Reputation Manager'],
  ['4. Get clients', 'Prospect list, first messages, first proposal, a review of any ads you run, and your first brand audit.', 'Outreach Expert, Follow-up Manager, Proposal Writer, Ads Reviewer, Brand Strategist'],
]

// AI Brain FAQs. One array feeds the visible list and the FAQPage node.
// "Which tools does it work with?" is the owner's answer (11 Dec 2026).
const faqs = [
  { q: 'When do I get the AI Brain?',
    a: 'As soon as you finish Module 1 of Mastery. Module 1 shows you how the AI Brain works in under 30 minutes, and your AI Employees can start the next day.' },
  { q: 'Is this full branding, or only social media?',
    a: 'Full branding: strategy, identity, corporate collateral, website, content, AI search, PR, reputation and employer branding. All 15 steps are on this page.' },
  { q: 'Do I need coding?',
    a: 'No. Your supervisor helps you set it up step by step.' },
  { q: 'Which tools does it work with?',
    a: 'It runs in Claude. Your supervisor helps you set it up.' },
  { q: 'Will it get me sales or followers?',
    a: "It does the work and shows you the numbers. No one can honestly guarantee sales, followers or rankings, and we don't." },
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
    <a href="#what">AI Brain</a><a href="#steps">15 steps</a><a href="#team">The {N}</a><a href="#setup">30 days</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta"><MainButton location="nav" small /></div>
</div></nav>

{/* HERO */}
<header className="hero page-first"><div className="wrap" style={{ gridTemplateColumns: '1fr' }}>
  <div style={{ maxWidth: '860px' }}>
    <div className="eyebrow">THE AI BRANDING SYSTEM</div>
    <h1>One <em>AI Brain</em>. <em>{N} AI Employees</em>. Your brand, run by AI.</h1>
    <p className="lead">The same system our company, DSP, runs on, set up for your brand or business in 30 days, with a supervisor beside you at every step.</p>
    <p className="lead"><em>Aapka business, aapki awaaz, aapki AI team.</em></p>
    <TwoPaths theme="dark" />
    <ul className="pillars">
      <li><b>1</b><span>AI Brain</span></li>
      <li><b>{N}</b><span>AI Employees</span></li>
      <li><b>15</b><span>Branding steps</span></li>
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
    <li className="hl"><b>Harvard University</b><span>Agentic AI Foundations</span></li>
    <li><b>Google</b><span>certified AI Agentic Trainer</span></li>
    <li><b>{mastery.certifiedStudentsDisplay}</b><em className="proof-time">{proofPeriod}</em><span>students certified by Anthropic and our company, DSP</span></li>
    <li className="wide"><b>{agency.revenue.headline}</b><em className="proof-time">{proofPeriod}</em><span>{agency.revenue.proofLabel}</span></li>
    {attention && <li><b>{attention.display}</b>{attention.highlight && <em className="proof-time">{attention.highlight}</em>}<span>{attention.metric}</span></li>}
  </ul>
</div></header>
<OneMessage />

{/* WHAT IS THE AI BRAIN? */}
<section id="what" className="tight"><div className="wrap">
  <div className="samesys-box">
    <div className="eyebrow">What is the AI Brain?</div>
    <h2>Think of it as the memory of your business.</h2>
    <p className="answer">It holds who you are, what you sell, who you sell to, your prices, your proof, your voice and your brand colours.</p>
    <p className="answer">Every AI Employee reads it before it starts. That is why a post written on Monday and a poster made on Friday sound and look like the same brand.</p>
  </div>
</div></section>

{/* WHAT "AI BRANDING" MEANS HERE */}
<section id="branding" className="tight"><div className="wrap">
  <div className="eyebrow">What &ldquo;AI branding&rdquo; means here</div>
  <h2>Everything people see and hear from you, consistent and on time.</h2>
  <p className="answer">Your brand is your posts, posters, videos, website, Google listing and the replies you send. The AI Branding System makes all of it come out in your voice, on time, without hiring a team.</p>
</div></section>

{/* THE 15 STEPS (anchor #steps, linked from Home and /mastery) */}
<section id="steps"><div className="wrap">
  <div className="eyebrow">The 15 steps of the AI Branding System</div>
  <h2>Full corporate branding. Every step has an AI Employee on it.</h2>
  <p className="answer">Everything is written once in your AI Brain. Every employee reads it before it starts, so your story, your logo and your press release all sound and look like one company.</p>
  {STAGES.map((st) => (
    <div key={st.name} style={{ marginTop: '36px' }}>
      <h3>{st.name}</h3>
      <div className="tscroll" tabIndex={0} role="region" aria-label={st.name}>
        <table className="stagetable">
          <thead><tr><th scope="col">#</th><th scope="col">Step</th><th scope="col">What you get</th><th scope="col">AI Employees</th></tr></thead>
          <tbody>
            {st.rows.map(([n, step, what, who]) => (
              <tr key={n}>
                <td className="stage-n">{n}</td>
                <th scope="row">{step}</th>
                <td data-label="What you get">{what}</td>
                <td data-label="AI Employees">{who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ))}
  <div style={{ marginTop: '36px' }}>
    <h3>Then: turn the brand into clients</h3>
    <div className="tscroll" tabIndex={0} role="region" aria-label="Then: turn the brand into clients">
      <table className="stagetable">
        <thead><tr><th scope="col">Step</th><th scope="col">What you get</th><th scope="col">AI Employees</th></tr></thead>
        <tbody>
          {CLIENT_ROWS.map(([step, what, who]) => (
            <tr key={step}>
              <th scope="row">{step}</th>
              <td data-label="What you get">{what}</td>
              <td data-label="AI Employees">{who}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div></section>

{/* TWO WAYS IN */}
<section id="two-ways"><div className="wrap">
  <div className="eyebrow">Two ways in</div>
  <h2>Learn to build it, or download it ready-made.</h2>
  <div className="emps two" style={{ marginTop: '28px' }}>
    <article className="emp">
      <h4>Learn to build it.</h4>
      <p className="emp-job">In Modules 1 to 3 you learn the four parts of an AI Brain: context engineering (your business written so AI understands it), instructions (the rules every employee follows), skills (jobs you repeat, saved once) and projects (one place per job, so work carries on the next day).</p>
    </article>
    <article className="emp">
      <h4>Download it ready-made.</h4>
      <p className="emp-job">Module 1 shows you how the AI Brain works in under 30 minutes. Then your AI Brain unlocks. Add it to Claude, fill in your business, and the next day your AI Employees start work.</p>
    </article>
  </div>
  <p className="answer" style={{ marginTop: '24px' }}>Both are included in DSP AI Agent Mastery.</p>
</div></section>

{/* THE 18 AI EMPLOYEES */}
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
    <Link className="paylink" href="/ai-employees">See each employee →</Link>
  </div>
</div></section>

{/* HOW IT IS SET UP */}
<WorkingDay />

<section id="setup"><div className="wrap">
  <h2>How it is set up: 30 days with a supervisor</h2>
  <p className="answer">First, watch Module 1. Your AI Brain unlocks when it is done, and the 30 days begin.</p>
  <div className="tscroll" tabIndex={0} role="region" aria-label="The 30-day setup">
    <table className="stagetable">
      <thead><tr><th scope="col">Week</th><th scope="col">What happens</th><th scope="col">AI Employees at work</th></tr></thead>
      <tbody>
        {WEEKS.map(([week, what, who]) => (
          <tr key={week}><th scope="row">{week}</th><td data-label="What happens">{what}</td><td data-label="AI Employees at work">{who}</td></tr>
        ))}
      </tbody>
    </table>
  </div>
  <p className="lead" style={{ marginTop: '24px' }}>By day 30 all 15 branding steps are done: a clear brand, a full identity kit, a site that can be found, a reputation you manage, and your first proposals out, run by your AI Brain.</p>
</div></section>

{/* THE RULE EVERY EMPLOYEE FOLLOWS */}
<section className="tight"><div className="wrap">
  <div className="samesys-box">
    <div className="eyebrow">The rule every employee follows</div>
    <h2>Nothing goes out without your yes.</h2>
    <p className="answer">Your AI Employees prepare the work. You approve it. They never invent results, prices or testimonials.</p>
  </div>
</div></section>

{/* OUR OWN PROOF (kept from the live page; same text and figures as Home) */}
<section id="proof" className="tight"><div className="wrap">
  <div className="eyebrow">OUR OWN PROOF</div>
  <p className="answer">
    This is not theory. Our company, DSP, runs its own admissions on AI agents. Zara, our WhatsApp sales agent, handled{' '}
    {agency.proof.leads.toLocaleString('en-US')} leads and closed {agency.proof.sales.toLocaleString('en-US')} sales,
    with no human stepping in on {agency.proof.zeroTakeoverPct.toFixed(1)}% of conversations.
  </p>
  <p className="muted" style={{ fontSize: '13px', maxWidth: '820px' }}>
    Sales and time-to-live: {agency.hubName}, DSP account, as of {fmtDate(agency.proof.asOf)}.
    Leads and zero-takeover rate: {agency.proof.kpiSource}, as of {fmtDate(agency.proof.kpiAsOf)}.
    These are DSP&apos;s own figures. Your results depend on your leads, your offer and your price.
  </p>
</div></section>

{/* OWN BUSINESS OR AGENCY */}
<section className="tight"><div className="wrap">
  <h2>Use it for your own business, or start an agency</h2>
  <p className="answer">Run your own brand with it, or use the built-in agency starter kit to offer the same services to clients. Packages, client onboarding and a monthly report are already inside.</p>
</div></section>

{/* AI BRAIN FAQS */}
<section id="faq"><div className="wrap">
  <h2>AI Brain FAQs</h2>
  <div className="faq" style={{ maxWidth: '820px', marginTop: '28px' }}>
    {faqs.map((f) => (
      <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
    ))}
  </div>
</div></section>

{/* FINAL ACTION. id="pricing" is only MasteryClient's hook: the sticky bar
    hides while this block is on screen. There is no price here. */}
<section className="final" id="pricing"><div className="wrap">
  <h2>Get your AI Brain and {N} AI Employees.</h2>
  <p className="lead">It comes with DSP AI Agent Mastery.</p>
  <div className="cta-row" style={{ justifyContent: 'center' }}>
    <MainButton location="final" />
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
