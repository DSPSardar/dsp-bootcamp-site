import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { site, mastery, distribution, agency, socials } from '@/config/site'
import { bunnyConfigured, welcomeEmbedPath } from '@/lib/mastery/bunny'
import { EnrolButton as EnrolCta, WhatsAppButton as WhatsAppCta } from '@/components/mastery/CtaButtons'
import AIEmployeesFeed from '@/components/mastery/AIEmployeesFeed'
import EmployeeGrid from '@/components/mastery/EmployeeGrid'
import StickyEnrolBar from '@/components/mastery/StickyEnrolBar'
import LazyEmbed from '@/components/site/LazyEmbed'
import { breadcrumbLd } from '@/lib/schema'
import { masterySchema } from './schema'
import { CANONICAL, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import { STUDENT_BUILDS } from './students'
import brain from '@/content/mastery/ai-brain.json'
import '@/app/site.css'
import SiteHeader from '@/components/site/SiteHeader'
import './mastery.css'
import { ogImage } from '@/lib/og'

// Conversion rewrite (owner copy, 19 Dec 2026, MASTERY-CONVERSION-COPY.md):
// twelve sections, one action. "Enrol now" goes to /mastery/enrol; the second
// action is WhatsApp, on Zara's number (the site's one published number).
// The copy is used word for word: change it only on the owner's word.
// `section` is the section number in that copy file (1 to 12).
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const ENROL_HREF = mastery.checkoutUrl ?? '/mastery/enrol'
// The employee count comes from the AI Brain pack students download.
const N = brain.pack.employees

type Cta = { section: number; location: string; small?: boolean; children?: React.ReactNode; style?: React.CSSProperties }
const EnrolButton = (p: Cta) => <EnrolCta href={ENROL_HREF} {...p} />
const WhatsAppButton = (p: Cta) => <WhatsAppCta href={ZARA_HREF} {...p} />

// V1 · the "AI Employees at work" panel in the hero. An example of a working
// day, labelled as one: never a live feed and never a DSP figure.
const FEED: readonly (readonly [string, string])[] = [
  ['Zara · Sales', 'replied to a new WhatsApp lead'],
  ['Content Creator', 'wrote today’s Facebook post'],
  ['Poster Designer', 'made the poster'],
  ['Follow-up Manager', 'sent the follow-ups'],
  ['SEO & AI Search Specialist', 'updated the Google Business Profile'],
  ['Personal Assistant', 'planned tomorrow'],
]

// Structured data: one JSON-LD @graph (Organization · WebSite · WebPage ·
// Person · Course · FAQPage) built in ./schema.ts, plus the sitewide
// BreadcrumbList. The FAQ and curriculum text the graph carries is mirrored
// from the sections below via ./faqs.ts and ./curriculum.ts:
// `npm run test:schema` keeps them in step, so edit copy in both places.

// Structured data: one JSON-LD @graph (Organization · WebSite · WebPage ·
// Person · Course · FAQPage) built in ./schema.ts, plus the sitewide
// BreadcrumbList. The FAQ and curriculum text the graph carries is mirrored
// from the sections below via ./faqs.ts and ./curriculum.ts —
// `npm run test:schema` keeps them in step, so edit copy in both places.
//
// Section headings are questions (Tier A on-page spec, Sept 2026): each H2
// is the query a beginner types, and the first paragraph under it (class
// "answer") is a 40–60-word direct answer — the passage an answer engine
// lifts. Everything that was on the page before the spec is still here;
// the spec only added and rewrote.

// Fonts cascade from the root layout's next/font trio (Instrument Serif /
// Inter / JetBrains Mono) via the :root variable mapping — no local loads.
// Embed tokens are no longer baked into this page: iframes point at
// /api/video/[videoId], which signs a short-lived token per request.

// Title, description and canonical live in ./seo.ts, shared with the
// JSON-LD graph so <title>, Open Graph, Twitter and schema never drift.
// hreflang alternates are deliberately absent until /mastery/urdu exists.
export const metadata: Metadata = {
  // `absolute` on purpose: the root layout applies a '%s | DSP' template to
  // plain string titles, and SEO_TITLE already ends in '| DSP' — a string
  // here would render the suffix twice.
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  // Next merges `openGraph` shallowly: once this page declares its own block,
  // the root layout's siteName/type/images are NOT inherited. They are
  // restated here; /mastery uses its own share image (the welcome-video thumbnail).
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: CANONICAL,
    siteName: site.name,
    type: 'website',
    // Per-page share card drawn by /og (src/lib/og.ts); og-mastery-ai-brain.jpg
    // says "12 AI Employees" and stays unused.
    images: [ogImage(SEO_TITLE, '/mastery')],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [ogImage(SEO_TITLE, '/mastery').url],
  },
}

export default function MasteryPage() {
  const welcomeSrc = welcomeEmbedPath
  // Real student stories, in the order of the copy file. A card plays its
  // video only when the recording is on Bunny; otherwise it is a text card.
  const stories = STUDENT_BUILDS.map((v) => ({ ...v, src: bunnyConfigured && v.guid ? `/api/video/${v.guid}` : null }))
  // DSP's own published figures come from config, never typed here by hand.
  const revenueWords = `PKR ${(agency.revenue.pkr / 1_000_000).toLocaleString('en-US')} million`
  const leads = agency.proof.leads.toLocaleString('en-US')
  const attention = distribution.find((d) => d.id === 'attention')
  return (
    <>
    {/* Main site nav (AI Employees · Pricing · Blog …) so visitors can leave /mastery */}
    <div className="dsp-site mastery-sitebar"><SiteHeader /></div>
    <div className="page-mastery" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(masterySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'AI Agent Mastery', path: '/mastery' }])) }} />
<nav className="nav"><div className="wrap">
  <a className="logo" href="#top">DSP <span>·</span> AI Agent Mastery</a>
  <div className="navlinks">
    <a href="#students">Students</a><a href="#what-you-get">What you get</a><a href="#how-it-works">How it works</a><a href="#instructor">Instructor</a><a href="#included">Price</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta"><EnrolButton section={0} location="nav" small /></div>
</div></nav>

<main>
{/* 1. HERO. No price up here (owner rule). */}
<header className="hero page-first"><div className="wrap">
  <div>
    <p className="hero-label">DSP AI AGENT MASTERY · ZERO TO MASTER</p>
    <p className="hero-tagline">Course nahin, system.</p>
    <h1>Your own AI Brain and {N} AI Employees, working for you the next day.</h1>
    <p className="lead hero-sub">Download your AI Brain in 10 minutes. Then, in 30 days, learn to build it all yourself: websites, chatbots, AI agents and multi-agent systems, tested and deployed as a full production system. No coding. In Urdu and English, with a supervisor for the first 30 days and Sardar Ghaffar debugging your project on WhatsApp.</p>
    <div className="cta-row hero-cta-top">
      <EnrolButton section={1} location="hero" />
      <WhatsAppButton section={1} location="hero" />
    </div>
    <p className="hero-refund">Refund during Module 1, before you download the AI Brain.</p>
  </div>
  <AIEmployeesFeed lines={FEED} />
</div>

{/* 2. PROOF STRIP, directly under the hero */}
<div className="wrap proofwrap" id="proof">
  <ul className="proofbar">
    <li><b>{revenueWords}</b><span>in Mastery sales, sold by two AI sales agents</span></li>
    <li><b>{leads}</b><span>leads handled by our AI sales employee Zara</span></li>
    <li><b>{mastery.certifiedStudentsDisplay}</b><span>students certified by Anthropic and DSP</span></li>
    <li><b>{mastery.studentCompaniesDisplay}</b><span>students have started their own companies</span></li>
    {attention && <li><b>{attention.display}</b><span><a className="il" href={socials.facebook} target="_blank" rel="noopener">{attention.metric}</a></span></li>}
  </ul>
  <p className="proof-cred">Teaching and consulting since 2002 · Agentic AI course, Harvard University · Google and Claude verified AI trainer</p>
</div></header>

{/* 3. STUDENT STORIES. Real students on camera; cards come from ./students.ts */}
<section id="students"><div className="wrap">
  <h2>They started where you are.</h2>
  <div className="stories">
    {stories.map((v) => (
      <div className="card" key={v.name} style={{padding:'18px'}}>
        {v.src && <LazyEmbed
          src={v.src}
          title={`${v.name}, DSP student story`}
          portrait={Boolean(v.portrait)}
          style={{
            maxWidth:v.portrait?'300px':undefined,
            margin:v.portrait?'0 auto':undefined,
            borderRadius:'12px',
          }}
        />}
        <div className="by">{v.name} · {v.where}</div>
        <p className="built">{v.line}</p>
      </div>
    ))}
  </div>
  <p className="muted" style={{marginTop:'22px'}}>Results depend on the work each student puts in.</p>
  <div className="cta-row sec-cta"><EnrolButton section={3} location="students" /></div>
</div></section>

{/* 4. THE PROBLEM */}
<section id="problem" className="band"><div className="wrap">
  <h2>You don&apos;t need more AI lessons. You need AI doing the work.</h2>
  <p className="lead wide">Most courses give you videos and leave you alone. You finish them, and nothing in your business has changed. Mastery gives you the system DSP runs on: an AI Brain that knows your business, and {N} AI Employees that write, design, sell and follow up for you.</p>
  <p className="keyline">This is the same system that sold <b className="num">{revenueWords}</b> of this course.</p>
</div></section>

{/* 5. WHAT YOU GET */}
<section id="what-you-get"><div className="wrap">
  <h2>Everything you get in Mastery</h2>
  <ul className="getlist">
    <li>Your own AI Brain, the same system DSP runs on</li>
    <li>{N} AI Employees in three teams: {brain.teams.map((t) => `${t.name} (${t.employees.length})`).join(', ')}.</li>
  </ul>
  <EmployeeGrid />
  <ul className="getlist" style={{marginTop:'22px'}}>
    <li>The AI Branding System: 15 branding steps in 4 stages, Foundation, Identity, Presence, Reputation</li>
    <li>{mastery.modules} modules, from zero to building AI agents, no coding</li>
  </ul>
  {/* Owner addition, 19 Dec 2026: Mastery also teaches how to build the
      system. Every line is a module outcome from curriculum.ts, with the
      module number the accordion below shows. */}
  <h3 id="build" style={{marginTop:'34px'}}>You also learn to build them yourself.</h3>
  <p className="lead" style={{marginTop:'8px',maxWidth:'820px'}}>Websites, chatbots, AI agents, multi-agent systems, testing and deployment: every phase of a full production system.</p>
  <ul className="getlist" style={{marginTop:'14px'}}>
    <li>Build your own AI Employee, with a job description, tools and a loop that finishes real tasks (Module 5)</li>
    <li>Connect it to WhatsApp and other services with APIs and MCP (Modules 6, 7)</li>
    <li>Ship a website that AI reads and cites, from a one-page spec, no hand-written code (Module 10)</li>
    <li>Test it, secure it and put it live on a public URL (Workshops)</li>
    <li>Capstone: build, deploy and pitch your own original agent for a real use case</li>
    <li>Get paid: sell it as a monthly retainer, or be the person companies hire to run their AI team (Module 11)</li>
  </ul>
  <details className="fullcur" id="curriculum">
    <summary>See full curriculum</summary>
    <div className="fullcur-body">
  <div className="acc">
    <details><summary><span className="n">01</span>AI Foundations for your AI Brain<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Understand what an LLM and an AI Employee are, what each can&apos;t do, and why one AI Brain matters more than any single tool.</div><div><b>You build</b>5 ideas through the Agent Idea Filter, one chosen with a clear user and success condition.</div></div></details>
    <details><summary><span className="n">02</span>Feeding the Brain: Context Engineering<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Write the Context files your AI Brain runs on and explain why context, not prompts, decides whether an AI Employee works.</div><div><b>You build</b>Your JD v2 with three real test inputs and a note on what you changed.</div></div></details>
    <details><summary><span className="n">03</span>One Brain, any model: Claude, ChatGPT, Gemini<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Know the models your AI Brain can run on and why the Brain stays the same whichever you pick.</div><div><b>You build</b>A working Claude Project and a completed setup checklist.</div></div></details>
    <details><summary><span className="n">04</span>How your Brain remembers: RAG &amp; Memory<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Give your AI Brain knowledge and memory using the Memory Ladder; pick the right rung.</div><div><b>You build</b>Five grounded answers from a knowledge base and memory across two sessions.</div></div></details>
    <details><summary><span className="n">05</span>Hire your first AI Employee<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build a real AI Employee with a Job Description, tools and a loop that completes a multi-step task and asks for your yes.</div><div><b>You build</b>A demo of your AI Employee taking a full order, plus its architecture on one page.</div></div></details>
    <details><summary><span className="n">06</span>Giving Employees hands: APIs<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Connect an AI Employee to WhatsApp and one external service; keep keys safe; handle errors and cost.</div><div><b>You build</b>An order sent by email/Sheets from the agent, with a clean repo history.</div></div></details>
    <details><summary><span className="n">07</span>Giving Employees hands: MCP<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Connect an AI Employee to real tools via MCP and explain what MCP standardises.</div><div><b>You build</b>An MCP tool executing from the agent, result visible in the external app.</div></div></details>
    <details><summary><span className="n">08</span>The AI Team: 18 Employees working together<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Turn one Employee into a business system: one team, many clients, notifications, and when multi-agent is justified.</div><div><b>You build</b>your AI Employee serving two cafés from one deployment.</div></div></details>
    <details><summary><span className="n">09</span>Presence in AI<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>When someone asks ChatGPT, Gemini, Claude or Google AI for your service, your brand is the one it names. Build it for yourself, then run it for clients.</div><div><b>You build</b>Your first Dominance page: one query → live URL → SEO Win Score. Open from day one, no prerequisites.</div></div></details>
    <details><summary><span className="n">10</span>Your home base that AI reads: Websites<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Ship the website AI reads and cites, from a one-page spec, no hand-written code.</div><div><b>You build</b>the AI Employee&apos;s four pages, desktop and mobile screenshots.</div></div></details>
    <details><summary><span className="n">11</span>Get paid: Selling AI Solutions<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Two paths, same system: sell Presence in AI as a monthly retainer, or be the person companies hire to run their AI team.</div><div><b>You build</b>A discovery sheet and a proposal for a real business.</div></div></details>
    <details><summary><span className="n">12</span>Workshop: Vibe Coding<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build working software by describing it with Claude Code: PLAN → BUILD ONE FEATURE → TEST → COMMIT → NEXT.</div><div><b>You build</b>Your AI Employee, Part 1 running locally, on video.</div></div></details>
    <details><summary><span className="n">13</span>Workshop: Git &amp; GitHub<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Version-control every project: commit, push, branch, recover a mistake, fix permission errors.</div><div><b>You build</b>A public repo with ten meaningful commits.</div></div></details>
    <details><summary><span className="n">14</span>Workshop: Testing &amp; Observability<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Test systematically with the DSP 10-Question Test Sheet and read logs to diagnose.</div><div><b>You build</b>The completed sheet, three fixes with before/after, and a log.</div></div></details>
    <details><summary><span className="n">15</span>Workshop: Security<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Protect keys, block prompt injection, limit what the agent can do and spend, handle data responsibly.</div><div><b>You build</b>A 15-point checklist signed off and ten injection attempts logged.</div></div></details>
    <details><summary><span className="n">16</span>Workshop: Deployment<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Put your AI Employee on a public HTTPS URL with hosted backend, env vars and go-live QA.</div><div><b>You build</b>The live URL — share it in the group.</div></div></details>
  </div>
      <h3 style={{marginTop:'36px'}}>Your first 30 days</h3>
  <div className="tscroll" tabIndex={0} role="region" aria-label="Your first 30 days" style={{maxWidth:'880px'}}>
    <table className="glance">
      <thead><tr><th scope="col">When</th><th scope="col">What happens</th></tr></thead>
      <tbody>
        <tr><th scope="row">Day 1</th><td>Enrol and start Module 1.</td></tr>
        <tr><th scope="row">After Module 1 (under 30 minutes on how the AI Brain works)</th><td>Your AI Brain unlocks. Download it. Your supervisor contacts you.</td></tr>
        <tr><th scope="row">Week 1</th><td>AI Brain filled. Mission, values, positioning, logo, brand guide, business card and company profile.</td></tr>
        <tr><th scope="row">Week 2</th><td>First week of posts, posters and short videos.</td></tr>
        <tr><th scope="row">Week 3</th><td>Website pages, Google profile, search and AI-search plan, review replies.</td></tr>
        <tr><th scope="row">Week 4</th><td>Prospect list, first messages, first proposal, first brand audit.</td></tr>
        <tr><th scope="row">After 30 days</th><td>Keep going through the 16 modules at your own pace, with lifetime access.</td></tr>
      </tbody>
    </table>
  </div>
      <p className="md" style={{marginTop:'18px',color:'var(--muted)'}}>Every module, its outcome and what you build, on one page: <Link className="il" href="/mastery/curriculum">the full curriculum</Link>.</p>
    </div>
  </details>
  <ul className="getlist" style={{marginTop:'22px'}}>
    <li>A supervisor with you for the first 30 days</li>
    <li>Sardar Ghaffar on WhatsApp to debug your project, plus weekend live debugging sessions (recorded)</li>
    <li>4 credentials: 3 Claude Academy badges issued by Anthropic (Claude 101, Claude Code 101, Introduction to Claude Cowork) and the DSP Master certificate</li>
    <li>Lifetime access</li>
  </ul>
  <div className="cta-row sec-cta"><EnrolButton section={5} location="what_you_get" /></div>
</div></section>

{/* 6. HOW IT WORKS. Replaces both the three-step start and "how to start". */}
<section id="how-it-works" className="band"><div className="wrap">
  <h2>How it works</h2>
  <div className="steps">
    <div className="step"><div className="sn">1</div><p>Module 1 (under 30 minutes): learn how the AI Brain works.</p></div>
    <div className="step"><div className="sn">2</div><p>Your AI Brain unlocks. Download it and add it to Claude. Your supervisor helps you set it up.</p></div>
    <div className="step"><div className="sn">3</div><p>Next day, your AI Employees start work.</p></div>
    <div className="step"><div className="sn">4</div><p>30 days with a supervisor, while you learn to build it all yourself.</p></div>
  </div>
</div></section>

{/* 7. A WORKING DAY: the six stages, then the demo video */}
<section id="working-day"><div className="wrap">
  <h2>A day with your AI Employees</h2>
  <div className="grid3">
    <div className="card"><div className="k">01 · Morning</div><h3>One page to start</h3><p>Personal Assistant: what worked, what is booked, what is next.</p></div>
    <div className="card"><div className="k">02 · Research</div><h3>Know the market</h3><p>Competitor Analyst and SEO &amp; AI Search Specialist find what people are asking for.</p></div>
    <div className="card"><div className="k">03 · Create</div><h3>Make the content</h3><p>Content Creator, Poster Designer and Video Editor draft the day&apos;s posts, posters and videos.</p></div>
    <div className="card"><div className="k">04 · You</div><h3>Check and approve</h3><p>You read it, fix it and decide. Nothing goes out without you.</p></div>
    <div className="card"><div className="k">05 · Sell</div><h3>Reach out and follow up</h3><p>Outreach Expert, Proposal Writer and Follow-up Manager work the leads.</p></div>
    <div className="card"><div className="k">06 · Learn</div><h3>Feed it back</h3><p>What brought calls and sales goes into your AI Brain for next week.</p></div>
  </div>
  <p className="keyline">Results go back into the AI Brain.</p>
  <div className="demo-video" id="welcome">
    <p className="lead">Watch the demo first.</p>
    {welcomeSrc && (
      <LazyEmbed
        src={welcomeSrc}
        title="Build your AI Brain and AI Employees with DSP AI Agent Mastery"
        caption="Watch it working: the AI Brain and the AI Employees, live"
        poster={mastery.welcomePoster ?? undefined}
        load="click"
        style={{borderRadius:'20px',border:'1px solid var(--line)'}}
      />
    )}
  </div>
</div></section>

{/* 8. WHO IT'S FOR (the beginner section is merged in) */}
<section id="who" className="band"><div className="wrap">
  <h2>Built for people who have never written code</h2>
  <div className="grid3">
    <div className="card"><div className="k">Students &amp; graduates</div><h3>Skills a job description asks for</h3><p>Leave with a live agent on GitHub and a certificate that verifies what you built — not what you watched.</p></div>
    <div className="card"><div className="k">Teachers &amp; trainers</div><h3>Automate the admin, keep the teaching</h3><p>Build an agent that answers parent queries, grades against a rubric, or drafts lesson plans from your notes.</p></div>
    <div className="card"><div className="k">Freelancers</div><h3>Add a paid service line</h3><p>Deliver agents to clients using the same discovery, proposal and pricing templates <Link className="il" href="/agents">DSP&apos;s own agency</Link> uses. See <Link className="il" href="/agents/case-studies">real client results</Link> and DSP&apos;s own <Link className="il" href="/pricing">pricing for done-for-you agents</Link> to calibrate yours.</p></div>
    <div className="card"><div className="k">Marketers</div><h3>Agents that run your pipeline</h3><p>Lead qualification, follow-up sequences, content research — built by you, connected to your tools.</p></div>
    <div className="card"><div className="k">Business owners</div><h3>Your first AI employee</h3><p>A booking, ordering or support agent for your own business, running on WhatsApp, web or email — the way <Link className="il" href="/ai-employees/zara">Zara, our sales AI Employee</Link>, runs DSP&apos;s admissions.</p></div>
    <div className="card"><div className="k">Working abroad</div><h3>Learn in Urdu and English, on your own time</h3><p>Lectures are taught in an Urdu–English mix, with English materials. Study at 6 am in Dubai or midnight in Manchester. Nothing is live-only.</p></div>
  </div>
  <p className="keyline">If you can use WhatsApp, you can run your AI Employees.</p>
  <p className="roman">Urdu aur English mein, bilkul shuru se.</p>
  <div className="cta-row sec-cta"><EnrolButton section={8} location="who" /></div>
</div></section>

{/* 9. YOUR INSTRUCTOR: one section, with the badges and certificate images in one row */}
<section id="instructor"><div className="wrap">
  <div className="who">
    <div className="portrait"><Image src="/mastery/sardar.jpg" alt="Sardar Ghaffar, founder and lead instructor, Digital Services Program" width={640} height={800} /></div>
    <div>
      <div className="eyebrow">Your instructor</div>
      <h2><Link href="/sardar-ghaffar">Sardar Ghaffar</Link>, founder of DSP, an AI company</h2>
      <ul className="getlist">
        <li>Teaching, training and consulting since 2002, in London, the UAE and Pakistan</li>
        <li>Agentic AI course, Harvard University</li>
        <li>Google and Claude verified AI agentic trainer</li>
        <li>DSP sells its own course with the same AI agents it teaches.</li>
      </ul>
    </div>
  </div>
  <div className="certrow" id="certificates">
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'18px',marginBottom:'44px'}}>
    {[
      { img: '/mastery/cert-claude-101.jpg', name: 'Claude 101', by: 'Anthropic, USA', alt: 'Claude 101 completion badge from Claude Academy, Anthropic' },
      { img: '/mastery/cert-claude-code-101.jpg', name: 'Claude Code 101', by: 'Anthropic, USA', alt: 'Claude Code 101 completion badge from Claude Academy, Anthropic' },
      { img: '/mastery/cert-claude-cowork.jpg', name: 'Introduction to Claude Cowork', by: 'Anthropic, USA', alt: 'Introduction to Claude Cowork completion badge from Claude Academy, Anthropic' },
      { img: '/mastery/cert-dsp-master.jpg', name: 'DSP AI Agent Mastery', by: 'Digital Services Program', alt: 'DSP AI Agent Mastery certificate with verifiable URL' },
    ].map((c) => (
      <div className="card" key={c.name} style={{padding:'14px',display:'flex',flexDirection:'column'}}>
        <div style={{position:'relative',paddingTop:'66%',borderRadius:'10px',overflow:'hidden',background:'var(--ink)',border:'1px solid var(--line)'}}>
          <Image src={c.img} alt={c.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" style={{objectFit:'cover'}} />
        </div>
        <div className="by" style={{marginTop:'12px'}}>{c.name}</div>
        <div className="muted" style={{fontSize:'13px'}}>{c.by}</div>
      </div>
    ))}
  </div>
  </div>
</div></section>

{/* 10. PRICE */}
<section id="included" className="band"><div className="wrap">
  <h2>One payment. Lifetime access.</h2>
  <div className="stack" id="pricing">
    <ul>
      <li className="hi"><span>Your own AI Brain, the same system DSP runs on</span></li>
      <li className="hi"><span>{N} AI Employees in three teams</span></li>
      <li><span>The AI Branding System: 15 branding steps in 4 stages</span></li>
      <li><span>{mastery.modules} modules, from zero to building AI agents, no coding</span></li>
      <li className="hi"><span>A supervisor with you for the first 30 days, and Sardar Ghaffar on WhatsApp to debug your project</span></li>
      <li><span>4 credentials and lifetime access</span></li>
    </ul>
    <aside className="pricebox">
      <div className="big">{mastery.priceDisplay}<small>one time</small></div>
      <EnrolButton section={10} location="price" />
      <WhatsAppButton section={10} location="price" style={{marginTop:'10px'}}>Ask on WhatsApp</WhatsAppButton>
      <div className="guarantee">Full refund during Module 1, before you download the AI Brain.</div>
      <div className="pay">Bank transfer · JazzCash · Easypaisa</div>
    </aside>
  </div>
  <div className="tscroll" tabIndex={0} role="region" aria-label="Scrollable comparison: a typical AI course and DSP Mastery" style={{marginTop:'40px'}}>
    <table className="cmp">
      <thead><tr><th scope="col"><span style={{position:'absolute',left:'-9999px'}}>What you compare</span></th><th scope="col">Typical AI course</th><th scope="col">DSP Mastery</th></tr></thead>
      <tbody>
        <tr><th scope="row">You get</th><td>videos</td><td>a working AI Brain and {N} AI Employees</td></tr>
        <tr><th scope="row">Help</th><td>forum or none</td><td>a supervisor for 30 days and WhatsApp debugging</td></tr>
        <tr><th scope="row">At the end</th><td>a certificate</td><td>a system running your business, plus 4 credentials</td></tr>
      </tbody>
    </table>
  </div>
</div></section>

{/* 11. FAQ: ten questions, mirrored word for word in ./faqs.ts */}
<section id="faq"><div className="wrap">
  <h2>Questions</h2>
  <div className="faq" style={{maxWidth:'820px'}}>
    <details><summary>Do I need to know coding?</summary><p>No.</p></details>
    <details><summary>How much time do I need each day?</summary><p>About an hour a day for 30 days, or four sessions a week for eight weeks. Each module is one to three lectures plus a build. Lifetime access means you can go slower — the only thing that doesn&apos;t work is stopping.</p></details>
    <details><summary>What do I need: laptop, phone?</summary><p>Any Windows or Mac machine from roughly the last six years with 8 GB of RAM is enough. Claude Code runs in a terminal, the model runs in Anthropic&apos;s cloud, and your agent is hosted on Vercel — the heavy work never happens on your machine.</p></details>
    <details><summary>Which tools does it work with?</summary><p>It runs in Claude. Your supervisor helps you set it up.</p></details>
    <details><summary>Do I need a paid Claude plan?</summary><p>PKR 30,000 covers the entire program, lifetime. You will need a Claude account to build with during the modules — Module 3 walks you through setup and the free-tier route, and a paid Claude plan is optional if you choose to upgrade. GitHub and Vercel are free for what this program uses. No other purchase is required to finish.</p></details>
    <details><summary>What language is it in?</summary><p>Urdu and English.</p></details>
    <details><summary>What if I get stuck?</summary><p>A supervisor for 30 days, Sardar on WhatsApp, weekend live sessions.</p></details>
    <details><summary>Which certificates do I get?</summary><p>3 Claude Academy badges and the DSP Master certificate.</p></details>
    <details><summary>How do I pay?</summary><p>Bank transfer, JazzCash or Easypaisa.</p></details>
    <details><summary>Can I get a refund?</summary><p>Yes, during Module 1, before you download the AI Brain.</p></details>
  </div>
</div></section>

{/* 12. FINAL CALL + FOOTER */}
<section className="final" id="checkout"><div className="wrap">
  <p className="hero-tagline">Course nahin, system.</p>
  <h2>Your AI Brain is waiting with {N} AI Employees.</h2>
  <div className="cta-row" style={{justifyContent:'center'}}>
    <EnrolButton section={12} location="final" />
    <WhatsAppButton section={12} location="final" />
  </div>
</div></section>

</main>

<footer><div className="wrap">
  <span>© 2026 <Link href="/">{site.companyLine}</Link> · WhatsApp <WhatsAppCta href={ZARA_HREF} section={12} location="footer" className="">{site.whatsappDisplay}</WhatsAppCta> · <a href={`mailto:${site.email}`}>{site.email}</a></span>
  <span className="foot-social">
    <a href={socials.facebook} target="_blank" rel="noopener" aria-label="DSP on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.200-.1-2.200-.1-2.200 0-3.700 1.300-3.700 3.800v2.400H8.100v3h2.500V21z"/></svg></a>
    <a href={socials.youtube} target="_blank" rel="noopener" aria-label="DSP on YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg></a>
    <a href={socials.linkedin} target="_blank" rel="noopener" aria-label="DSP on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h2.900v1.700c.5-1 1.700-2 3.500-2 3.600 0 4.600 2.300 4.600 5.500V21h-3v-6.200c0-1.500-.5-2.500-1.900-2.500-1.500 0-2.100 1-2.100 2.500V21H9z"/></svg></a>
  </span>
  <span><Link href="/blog">Free lessons on the blog</Link> · Privacy · Terms · Refund policy</span>
</div></footer>

<StickyEnrolBar enrolHref={ENROL_HREF} whatsappHref={ZARA_HREF} />
    </div>
    </>
  )
}
