import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { site, mastery, distribution, agency, socials, proofPeriod, founder, entity } from '@/config/site'
import { bunnyConfigured, welcomeEmbedPath } from '@/lib/mastery/bunny'
import { EnrolButton as EnrolCta, WhatsAppButton as WhatsAppCta } from '@/components/mastery/CtaButtons'
import EmployeeGrid from '@/components/mastery/EmployeeGrid'
import LazyEmbed from '@/components/site/LazyEmbed'
import { breadcrumbLd } from '@/lib/schema'
import { masterySchema } from './schema'
import { CANONICAL, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import { STUDENT_BUILDS } from './students'
import { LEVELS } from '@/content/mastery/levels'
import { DELIVERABLES as RUBRIC_DELIVERABLES } from '@/content/mastery/rubric'
import { CHECKED, OPTIONAL, PRODUCTION, REQUIRED } from '@/content/mastery/tools-costs'
import brain from '@/content/mastery/ai-brain.json'
import '@/app/site.css'
import SiteHeader from '@/components/site/SiteHeader'
import './mastery.css'
import { ogImage } from '@/lib/og'

// 2027 sales page (owner decisions, 30 Dec 2026, from docs/mastery-2027/K):
// sixteen sections in this order — hero · proof · demo · transformation ·
// AI Brain + AI Employees · seven levels · portfolio · curriculum · students ·
// founder · support · graduation · certificates · investment · FAQ · final.
// The four rules the owner changed that day: (1) the hero carries text links
// to the demo and the price, and one Enrol + WhatsApp pair sits after the
// student stories; (2) the h1 is the largest line, the sitewide tagline sits
// above it; (3) this order replaces the 27 Dec one, and the two-part story is
// told once (use it in section 7, build it in sections 5 and 8), never merged;
// since 30 Dec 2026 (evening) the sections carry no "Part 1"/"Part 2" labels,
// because the seven levels are the one public structure
// into one sentence; (4) the seven levels are always visible, the sixteen
// modules sit under them in the accordion. Price only in section 14 and the
// enrol page. Every figure comes from site.ts with its source and date.
// `section` on a button is its number here (1 to 16), 0 for the top bar.
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const ENROL_HREF = mastery.checkoutUrl ?? '/mastery/enrol'
// The employee count comes from the AI Brain pack students download.
const N = brain.pack.employees

type Cta = { section: number; location: string; small?: boolean; className?: string; children?: React.ReactNode; style?: React.CSSProperties }
const EnrolButton = (p: Cta) => <EnrolCta href={ENROL_HREF} {...p} />
const WhatsAppButton = (p: Cta) => <WhatsAppCta href={ZARA_HREF} {...p} />

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

// The twelve Graduation Challenge deliverables (docs/mastery-2027/J; the
// brief and rubric live in the Module 16 vault inside the course).
const DELIVERABLES = RUBRIC_DELIVERABLES.map((d) => d.name)

// Example projects for section 6. Illustrative, labelled as such on the card:
// the student's own business replaces them (owner, 30 Dec 2026).
const EXAMPLES = [
  { k: 'Clinic', h: 'Appointment reminders that reschedule', p: 'Reads tomorrow\u2019s list from the sheet, messages each patient, offers two new slots to anyone who cancels, and asks the receptionist before moving anything.' },
  { k: 'Tuition centre', h: 'A parent-query assistant', p: 'Answers fees, timings and syllabus questions from the centre\u2019s own documents, logs every unanswered question, and hands anything about a specific child to a teacher.' },
  { k: 'Property agent', h: 'Lead follow-up that never forgets', p: 'Replies to new enquiries with matching listings, follows up on a schedule, and keeps a pipeline sheet the agent reads each morning.' },
] as const

// Structured data: one JSON-LD @graph (Organization · WebSite · WebPage ·
// Person · Course · FAQPage · VideoObject) built in ./schema.ts, plus the
// sitewide BreadcrumbList. The FAQ and curriculum text the graph carries is
// mirrored from the sections below via ./faqs.ts and ./curriculum.ts:
// `npm run test:schema` keeps them in step, so edit copy in both places.

// Title, description and canonical live in ./seo.ts, shared with the
// JSON-LD graph so <title>, Open Graph, Twitter and schema never drift.
export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: CANONICAL,
    siteName: site.name,
    type: 'website',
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
  // Real student stories; a card plays its video only when the recording is on Bunny.
  const stories = STUDENT_BUILDS.map((v) => ({ ...v, src: bunnyConfigured && v.guid ? `/api/video/${v.guid}` : null }))
  // DSP's own published figures come from config, never typed here by hand.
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
  <a className="logo" href="#top" aria-label="DSP AI Agent Mastery">DSP<i className="logo-rest"> <span>·</span> AI Agent Mastery</i></a>
  <div className="navlinks">
    <a href="#ai-team">Your AI team</a><a href="#levels">Levels</a><a href="#curriculum">Curriculum</a><a href="#students">Students</a><a href="#graduation">Graduation</a><a href="#included">Price</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta"><WhatsAppButton section={0} location="nav" className="btn btn-gold btn-sm">Talk to Zara</WhatsAppButton><EnrolButton section={0} location="nav" small /></div>
</div></nav>

<main>
{/* 01. HERO. No price and no button here; two text links instead (rule 1). */}
<header className="hero page-first"><div className="wrap">
  <div className="hero-copy">
    <p className="hero-label edition" aria-label="DSP AI Agent Mastery, 2027 edition">
      <span className="ed-brand"><span className="ed-dsp">DSP</span> AI Agent Mastery</span>
      <span className="ed-stamp" aria-hidden="true"><span className="ed-year">2027</span><span className="ed-word">Edition</span></span>
    </p>
    <p className="hero-tagline">With AI, anyone can build. No code needed.</p>
    <h1>Learn AI. Build AI. Run a business with AI.</h1>
    <p className="lead hero-sub">One AI Brain. {N} AI Employees. {mastery.modules} practical modules in {LEVELS.length} levels. From your first AI instruction to your own deployed AI system, taught in Urdu and English, built for people who have never written code.</p>
    <p className="hero-refund">No coding needed · Urdu and English · 30 days with a supervisor · Full refund during Module 1</p>
  </div>
</div>

{/* 02. PROOF STRIP. Every cell names its source and date; a chip only where
    the source period is six months (owner, 27 Dec 2026). */}
<div className="wrap proofwrap" id="proof">
  <h2 className="proof-h">WE RUN OUR OWN COMPANY ON THIS. THE NUMBERS ARE FROM OUR DASHBOARDS.</h2>
  <ul className="proofbar">
    <li className="wide"><b>{agency.revenue.headline}</b><em className="proof-time">{proofPeriod}</em><span>{agency.revenue.proofLabel}</span></li>
    <li><b>{entity.studentsEnrolled}</b><span>students enrolled, fee recorded (DSP Reports, {fmtDate(entity.studentsEnrolledAsOf)})</span></li>
    <li><b>{leads}</b><span>leads handled by our own AI sales employee (Agent Hub Reports, 90-day view, {fmtDate(agency.proof.kpiAsOf)})</span></li>
    {attention && <li><b>{attention.display}</b>{attention.highlight && <em className="proof-time">{attention.highlight}</em>}<span><a className="il" href={socials.facebook} target="_blank" rel="noopener">{attention.metric}</a> (Page Insights, {attention.period})</span></li>}
  </ul>
  <p className="proof-src">{agency.revenue.footnote}</p>
</div></header>

{/* 03. THE DEMO VIDEO, straight under the proof. */}
{welcomeSrc && (
<section id="welcome" className="band"><div className="wrap">
  <h2>Watch it working before you read another word.</h2>
  <p className="lead wide">Sardar shows the AI Brain, the {N} AI Employees doing real work, and the course inside the student dashboard. Recorded, in Urdu and English.</p>
  <div className="demo-video">
      <LazyEmbed
        src={welcomeSrc}
        title="Build your AI Brain and AI Employees with DSP AI Agent Mastery"
        caption="Watch it working: the AI Brain and the AI Employees, recorded in our own workspace"
        poster={mastery.welcomePoster ?? undefined}
        load="click"
        style={{borderRadius:'20px',border:'1px solid var(--line)'}}
      />
  </div>
</div></section>
)}

{/* 04. THE TRANSFORMATION, in one paragraph. */}
<section id="why"><div className="wrap">
  <h2>From &ldquo;I use ChatGPT sometimes&rdquo; to &ldquo;I run my work on an AI team I built.&rdquo;</h2>
  <p className="lead wide">Most people who join have used ChatGPT or Claude and felt the ceiling: every chat starts from zero, nothing remembers your business, nothing acts. In the first week you install an AI Brain that holds your business, your voice and your goals, and {N} AI Employees who read it before they work. In the first month, with a supervisor, they produce real posts, proposals, replies and plans for you, and you approve every one. After that you learn, level by level, how the system is made, until you can build, test, secure and deploy one for any business and hand it over like a professional.</p>
  <p className="keyline">You describe the work. AI does the work. You give the final yes.</p>
</div></section>

{/* 05. THE AI BRAIN AND THE AI EMPLOYEES first (owner, 30 Dec 2026, late: "AI Brain + 18
    Employees first, then how to build them"): what a student USES from week one. */}
<section id="ai-team" className="band"><div className="wrap">
  <p className="part-label">WHAT YOU USE FROM WEEK ONE</p>
  <h2>Your AI team, at work from the first week.</h2>
  <p className="lead wide"><em>Using ChatGPT, Claude or Gemini on their own is like hiring an employee with no memory. Every chat starts from zero, and you explain your business again and again.</em></p>
  <p className="lead wide"><b>Your AI Brain fixes that. It holds your business, your voice and your goals, and every AI Employee reads it before starting work.</b></p>
  <p className="lead wide">Install your AI Brain and {N} AI Employees in Claude. The install itself takes under 25 minutes, with your supervisor on the call. From the next day, they write, design, sell and follow up for your business. They keep work moving while you&apos;re away, and check in with you before anything goes out.</p>
  <h3 className="sub-h">Meet your {N} AI Employees</h3>
  <EmployeeGrid compact />
  <h3 className="sub-h">Build your brand with them</h3>
  <p className="lead wide">The AI Branding System takes you through 15 steps in 4 stages, Foundation, Identity, Presence and Reputation, with these Employees doing the work and you approving it.</p>
  <p className="muted">The AI Employees run inside Claude on your account. Module 3 shows the free route; a paid Claude plan is optional.</p>
</div></section>

{/* 06. THE SEVEN LEVELS, always visible (rule 4). Data: src/content/mastery/levels.ts */}
<section id="levels"><div className="wrap">
  <h2>Seven levels. One system you build from the first week to the last.</h2>
  <p className="lead wide">Each level ends with something you made, checked against a published standard. Levels are learning milestones, not formal qualifications; the certificate at the end is proof of a working project, not of attendance.</p>
  <ol className="levels">
    {LEVELS.map((l) => (
      <li key={l.n}>
        <div className="lvl-n">Level {l.n}</div>
        <h3>{l.name}</h3>
        <p className="lvl-can"><b>After it you can</b> {l.promise}</p>
        <p className="lvl-made"><b>You have made</b> {l.artefact}.</p>
      </li>
    ))}
  </ol>
  <p className="md"><a className="il" href="#curriculum">See all {mastery.modules} modules ↓</a></p>
</div></section>

{/* 07. PORTFOLIO. The twelve deliverables and three illustrative examples. */}
<section id="portfolio" className="band"><div className="wrap">
  <h2>Not a certificate of watching. A portfolio you can open in front of a client.</h2>
  <p className="lead wide">Every module ends with one thing you submit. By graduation you have twelve. That is what a client or employer can ask to see, and most graduates of most courses have none of it.</p>
  <ul className="chips" aria-label="The twelve graduation deliverables">
    {DELIVERABLES.map((d) => <li key={d}>{d}</li>)}
  </ul>
  <div className="grid3" style={{marginTop:'28px'}}>
    {EXAMPLES.map((e) => (
      <div className="card" key={e.k}><div className="k">{e.k} · Example project</div><h3>{e.h}</h3><p>{e.p}</p><p className="muted" style={{marginTop:'10px',fontSize:'13px'}}>Illustrative. Your own business replaces it, from Module 1.</p></div>
    ))}
  </div>
</div></section>

{/* 08. THE CURRICULUM: what a student LEARNS TO BUILD. Sixteen modules under their
    seven levels; titles and Outcome lines are mirrored in ./curriculum.ts (test:schema). */}
<section id="modules"><div className="wrap">
  <p className="part-label">WHAT YOU LEARN TO BUILD · SEVEN LEVELS</p>
  <h2 id="curriculum">Sixteen modules, in teaching order. Open any one.</h2>
  <p className="lead wide">You have used the system. Now you learn how it is made: websites, web apps, AI agents and multi-agent systems, connected to real tools, on a schedule, then tested, secured and deployed as production systems. <b>You describe what you want. AI writes the code. You ship it.</b></p>
  <div className="acc acc-levels">
    <h3 className="lvl-h">Level 1 · AI Explorer</h3>
    <details><summary><span className="n">01</span>AI Foundations for your AI Brain<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Understand what an LLM and an AI Employee are, what each can&apos;t do, and why one AI Brain matters more than any single tool.</div><div><b>You build</b>5 ideas through the Agent Idea Filter, one chosen with a clear user and success condition.</div></div></details>
    <details><summary><span className="n">02</span>Feeding the Brain: Context Engineering<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Write the Context files your AI Brain runs on and explain why context, not prompts, decides whether an AI Employee works.</div><div><b>You build</b>Your JD v2 with three real test inputs and a note on what you changed.</div></div></details>
    <h3 className="lvl-h">Level 2 · AI Operator</h3>
    <details><summary><span className="n">03</span>One Brain, any model: your Claude toolkit<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Set up your Claude toolkit and know why your AI Brain stays the same whichever model you run it on later.</div><div><b>You build</b>A working Claude Project and a completed setup checklist.</div></div></details>
    <details><summary><span className="n">04</span>How your Brain remembers: RAG &amp; Memory<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Give your AI Brain knowledge and memory using the Memory Ladder; pick the right rung.</div><div><b>You build</b>Five grounded answers from a knowledge base and memory across two sessions.</div></div></details>
    <h3 className="lvl-h">Level 3 · AI Agent Builder</h3>
    <details><summary><span className="n">05</span>Hire your first AI Employee<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build a real AI Employee with a Job Description, a facts file and tools that complete a multi-step task and confirm before acting.</div><div><b>You build</b>A demo of your AI Employee doing its real job for your business, end to end, plus its architecture on one page.</div></div></details>
    <details><summary><span className="n">06</span>Giving Employees hands: Integrate and Automate<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Connect your AI Brain to your tools with APIs and MCP, then put your AI Employees on a schedule.</div><div><b>You build</b>A real action sent by email or Sheets from your Employee through a connector, on a schedule.</div></div></details>
    <h3 className="lvl-h">Level 4 · AI Automation Specialist</h3>
    <details><summary><span className="n">07</span>Giving Employees hands: MCP<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Understand what MCP standardises and connect one real tool to your AI Employee with the setup guide.</div><div><b>You build</b>An MCP tool executing from the agent, result visible in the external app.</div></div></details>
    <details><summary><span className="n">08</span>The AI Team: 18 Employees working together<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Turn one Employee into a business system: one team, many clients, notifications, and when multi-agent is justified.</div><div><b>You build</b>your AI Employee serving two businesses from one deployment.</div></div></details>
    <h3 className="lvl-h">Level 5 · AI Application Developer</h3>
    <details><summary><span className="n">09</span>Vibe Coding<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build working software by describing it with Claude Code: PLAN → BUILD ONE FEATURE → TEST → COMMIT → NEXT.</div><div><b>You build</b>Your AI Employee running locally, on video.</div></div></details>
    <details><summary><span className="n">10</span>Your home base online: Websites<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Ship your business website from a one-page spec with Claude Code, no hand-written code, live on the internet.</div><div><b>You build</b>your business&apos;s four pages, desktop and mobile screenshots.</div></div></details>
    <details><summary><span className="n">11</span>Git &amp; GitHub<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Version-control every project: commit and push with Claude Code, with the command card for branches, restores and permission fixes.</div><div><b>You build</b>A public repo with ten meaningful commits.</div></div></details>
    <h3 className="lvl-h">Level 6 · AI Systems Engineer</h3>
    <details><summary><span className="n">12</span>Testing &amp; Observability<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Test systematically with the DSP 10-Question Test Sheet and the Edge Case Bank, and keep a test log of every fix.</div><div><b>You build</b>The completed sheet, three fixes with before/after, and a log.</div></div></details>
    <details><summary><span className="n">13</span>Security<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Protect keys, block prompt injection, limit what the agent can do and spend, handle data responsibly.</div><div><b>You build</b>A 15-point checklist signed off and ten injection attempts logged.</div></div></details>
    <details><summary><span className="n">14</span>Deployment<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Put your AI Employee on a public HTTPS URL with hosted backend, env vars and go-live QA.</div><div><b>You build</b>The live URL — share it in the group.</div></div></details>
    <h3 className="lvl-h">Level 7 · AI Entrepreneur</h3>
    <details><summary><span className="n">15</span>Presence in AI<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build pages that Google and AI assistants can find, read and quote, for your own brand first, then for clients. No ranking or citation is promised; the method and its checklist are.</div><div><b>You build</b>Your first Presence page: one target query → research → live URL → scored against the pipeline checklist. Open from day one, no prerequisites.</div></div></details>
    <details><summary><span className="n">16</span>Get paid: Selling AI Solutions<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Find clients, run discovery, then price and propose your AI Employee: proposal, statement of work and getting paid, with Presence in AI as a monthly retainer.</div><div><b>You build</b>A discovery sheet and a proposal for a real business.</div></div></details>
  </div>
  <p className="md" style={{marginTop:'18px',color:'var(--muted)'}}>About {mastery.lectureHours} hours of lessons today, cut into short chapters, plus {mastery.bonusHours} hours of bonus classes; every new or re-recorded lesson is included. Every module, its outcome and what you build, on one page: <Link className="il" href="/mastery/curriculum">the full curriculum</Link>.</p>
</div></section>

{/* 09. STUDENT STORIES, then the first in-flow action (rule 1). */}
<section id="students" className="band"><div className="wrap">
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
  <div className="cta-row sec-cta" style={{marginTop:'28px'}}>
    <EnrolButton section={9} location="students" />
    <WhatsAppButton section={9} location="students" className="btn btn-ghost">Ask on WhatsApp</WhatsAppButton>
  </div>
</div></section>

{/* 10. FOUNDER AND INSTRUCTOR */}
<section id="instructor"><div className="wrap">
  <h2>Learn from someone who runs his company this way.</h2>
  <div className="who">
    <div className="portrait"><Image src="/mastery/sardar.jpg" alt="Sardar Ghaffar, founder and lead instructor, Digital Services Program" width={640} height={800} /></div>
    <div>
      <h3><Link href="/sardar-ghaffar">Sardar Ghaffar</Link>, founder of DSP, an AI company</h3>
      <p className="lead wide">I run DSP, an AI company in Islamabad, and the business runs on the same AI Employees you&apos;ll install: one of them answers our leads and recorded our sales. I&apos;ve taught technology since 2002 in London, the UAE and Pakistan, and for the last two years I&apos;ve taught Pakistanis to build AI agents in Urdu, with no code. I&apos;ll show you what works, where it breaks and what it costs, and I&apos;ll debug your project with you on the weekend sessions.</p>
      <ul className="getlist">
        <li>Agentic AI Foundations, Harvard Online (2026)</li>
        <li><a className="il" href={founder.credentials[0].url} target="_blank" rel="noopener noreferrer">Gemini Certified Educator, Google for Education</a></li>
        <li><a className="il" href={founder.credentials[1].url} target="_blank" rel="noopener noreferrer">Google/Kaggle AI Agents Intensive certification</a></li>
      </ul>
      <p className="keyline">Our company, DSP, sells this course with the same AI Employees it teaches you to run.</p>
    </div>
  </div>
</div></section>

{/* 11. MENTORSHIP AND SUPPORT: exactly what is promised, and what ends after day 30. */}
<section id="support" className="band"><div className="wrap">
  <h2>You are never on your own. Here is exactly what that means.</h2>
  <p className="lead wide">Two different things, kept apart on purpose: <b>30 days of personal supervision</b>, which start the day you enrol and end on day 30, and <b>the self-paced programme</b>, sixteen modules in seven levels with lifetime access and no end date. Most students reach Level 2 or 3 inside the 30 days; the rest is yours at your own pace.</p>
  <ul className="getlist">
    <li><b>Days 1 to 30:</b> a personal supervisor, from the AI Brain install on day one to your first level badges.</li>
    <li><b>Every weekend:</b> a live debugging session with Sardar, recorded.</li>
    <li><b>Any hour:</b> Ustad, the AI tutor in your dashboard, trained on the course materials.</li>
    <li><b>The group:</b> the DSP WhatsApp group of students and alumni, with Sardar in it.</li>
    <li><b>After day 30:</b> the remaining levels at your own pace, with the weekend sessions, the group and Ustad. Only the personal supervisor ends.</li>
  </ul>
</div></section>

{/* 12. THE GRADUATION CHALLENGE: one definition, from site.ts */}
<section id="graduation"><div className="wrap">
  <h2>The final project: build something a real business could use, and prove it.</h2>
  <p className="lead wide">{mastery.graduationDefinition}</p>
  <ul className="chips" aria-label="Graduation deliverables">
    {DELIVERABLES.map((d) => <li key={d}>{d}</li>)}
  </ul>
  <p className="md" style={{marginTop:'16px',color:'var(--muted)'}}>The brief and the 100-mark rubric are public: <Link href="/mastery/graduation" className="il">read the full rubric, the pass rules and the review procedure</Link>. Students have the same document inside the course from day one.</p>
</div></section>

{/* 13. CERTIFICATES, described as what they are. */}
<section id="certificates"><div className="wrap">
  <h2>Four things you can show. One of them opens a live project.</h2>
  <div className="certrow">
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'18px'}}>
    {[
      { img: '/mastery/cert-dsp-master.jpg', name: 'DSP AI Agent Mastery certificate', by: 'Issued when you pass the Graduation Challenge. Its verification page shows your result, your live project and your repository. DSP\u2019s own certificate, not an accredited qualification.', alt: 'DSP AI Agent Mastery certificate with verifiable URL' },
      { img: '/mastery/cert-claude-101.jpg', name: 'Claude 101', by: 'Completion badge issued by Anthropic (Claude Academy). Free and public; Module 3 walks you through it.', alt: 'Claude 101 completion badge from Claude Academy, Anthropic' },
      { img: '/mastery/cert-claude-code-101.jpg', name: 'Claude Code 101', by: 'Completion badge issued by Anthropic (Claude Academy).', alt: 'Claude Code 101 completion badge from Claude Academy, Anthropic' },
      { img: '/mastery/cert-claude-cowork.jpg', name: 'Introduction to Claude Cowork', by: 'Completion badge issued by Anthropic (Claude Academy).', alt: 'Introduction to Claude Cowork completion badge from Claude Academy, Anthropic' },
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

{/* 14. INVESTMENT. The only place on this page the price appears. */}
<section id="included" className="band"><div className="wrap">
  <h2>One payment. Everything. For as long as the programme exists.</h2>
  <div className="stack" id="pricing">
    <ul>
      <li className="hi"><span>Your AI Brain with {N} AI Employees and the 15-step AI Branding System</span></li>
      <li><span>{mastery.modules} modules in {LEVELS.length} levels, from your first AI instruction to a deployed system</span></li>
      <li><span>30 days with a personal supervisor; weekend live sessions, the group and Ustad after that</span></li>
      <li className="hi"><span>The Graduation Challenge, reviewed against the published rubric</span></li>
      <li><span>Lifetime access: every new and re-recorded lesson included, for as long as DSP offers the programme</span></li>
    </ul>
    <aside className="pricebox">
      <div className="big">{mastery.priceDisplay}<small>one time</small></div>
      <EnrolButton section={14} location="price" />
      <WhatsAppButton section={14} location="price" style={{marginTop:'10px'}}>Ask on WhatsApp</WhatsAppButton>
      <div className="guarantee">{mastery.refundPolicy}</div>
      <div className="pay">Bank transfer · JazzCash · Easypaisa</div>
      <p className="paynote">Paying from outside Pakistan? <WhatsAppCta href={ZARA_HREF} section={14} location="price-abroad" className="il">Message us on WhatsApp</WhatsAppCta> for the current options.</p>
    </aside>
  </div>
  <div className="tscroll" tabIndex={0} role="region" aria-label="Scrollable comparison: a typical recorded AI course and DSP AI Agent Mastery" style={{marginTop:'40px'}}>
    <table className="cmp">
      <thead><tr><th scope="col"><span style={{position:'absolute',left:'-9999px'}}>What you compare</span></th><th scope="col">A typical recorded AI course</th><th scope="col">DSP AI Agent Mastery</th></tr></thead>
      <tbody>
        <tr><th scope="row">On day one</th><td>videos</td><td>an installed AI team working on your business, plus the course</td></tr>
        <tr><th scope="row">Help</th><td>a forum, or none</td><td>a supervisor for 30 days, weekend live debugging, an AI tutor</td></tr>
        <tr><th scope="row">How you finish</th><td>a certificate of completion</td><td>a live project reviewed against a public rubric, plus three Anthropic completion badges</td></tr>
        <tr><th scope="row">Language</th><td>English</td><td>Urdu and English, with the English terms you need for clients</td></tr>
      </tbody>
    </table>
  </div>
</div></section>

{/* 14b. TOOLS AND OPERATING COSTS (owner QA pass, 30 Dec 2026): every price read from the
    vendor's own page on the date in tools-costs.ts; required / optional / production kept apart. */}
<section id="costs"><div className="wrap">
  <h2>What the tools cost. Required, optional, and what a live system pays.</h2>
  <p className="lead wide">The course fee is the only payment DSP takes. The tools below are the vendors&apos; own prices, read from their pricing pages on {CHECKED}; when one changes, this table changes with it.</p>
  {[
    { k: 'Required to finish', rows: REQUIRED, note: 'Everything you need for all seven levels and the Graduation Challenge, except Claude Code.' },
    { k: 'Optional', rows: OPTIONAL, note: 'Claude Code (used from Level 5) is the one tool with no free route: a paid Claude plan or prepaid API credit. The rest are shortcuts and practice tools.' },
    { k: 'When a system goes live for a client', rows: PRODUCTION, note: 'What a deployed agent costs its owner. You meet these at Level 6 and quote them in the Graduation cost estimate.' },
  ].map((g) => (
    <div key={g.k} style={{marginTop:'28px'}}>
      <h3 className="sub-h">{g.k}</h3>
      <p className="muted" style={{marginTop:'4px'}}>{g.note}</p>
      <div className="tscroll" tabIndex={0} role="region" aria-label={`Scrollable table: ${g.k}`} style={{marginTop:'12px'}}>
        <table className="costs">
          <thead><tr><th scope="col">Tool</th><th scope="col">Used for</th><th scope="col">What it costs</th><th scope="col">Source</th></tr></thead>
          <tbody>
            {g.rows.map((r) => (
              <tr key={r.tool}><th scope="row">{r.tool}</th><td>{r.use}</td><td>{r.cost}</td><td><a className="il" href={r.source} target="_blank" rel="noopener noreferrer">{new URL(r.source).hostname.replace(/^www\./,'')}</a></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ))}
  <p className="md" style={{marginTop:'18px',color:'var(--muted)'}}>No figure here is an estimate of your business: the course never quotes a running cost it has not measured, and the Graduation Challenge asks you to measure yours.</p>
</div></section>

{/* 15. FAQ: the owner's ten, word for word, plus three (30 Dec 2026). Mirrored in ./faqs.ts */}
<section id="faq"><div className="wrap">
  <h2>Questions</h2>
  <div className="faq" style={{maxWidth:'820px'}}>
    <details><summary>Do I need to know coding?</summary><p>No. You describe what you want in plain words, and AI writes the code.</p></details>
    <details><summary>How much time do I need each day?</summary><p>About an hour a day for 30 days. Lifetime access means you can go slower.</p></details>
    <details><summary>Do I need a powerful laptop?</summary><p>No. Any Windows or Mac from roughly the last six years with 8 GB of RAM is enough. Setup guides for both are in Module 3.</p></details>
    <details><summary>Which tools does it use?</summary><p>Claude, Claude Code, GitHub and Vercel. Everything except Claude Code has a free tier, and the running-costs table on this page says what each one costs. Your supervisor helps you set up the AI Brain in Claude.</p></details>
    <details><summary>Do I need a paid Claude plan?</summary><p>Not for the AI Brain and the AI Employees: they run in a free Claude Project. Claude Code, used from Level 5, needs a paid Claude plan or prepaid API credit; the running-costs table on this page gives the current prices.</p></details>
    <details><summary>What language is it in?</summary><p>Lectures are in Urdu and English. Templates, slides and downloads are in English.</p></details>
    <details><summary>What if I get stuck?</summary><p>A supervisor helps you for the first 30 days, Sardar debugs your project on WhatsApp, and you can bring any problem to the weekend live session.</p></details>
    <details><summary>Do I use the AI Employees, or learn to build them?</summary><p>Both. Your AI Brain and 18 AI Employees work for you from the first week. The seven levels then teach you to build websites, apps and AI agents yourself.</p></details>
    <details><summary>How do I pay?</summary><p>Bank transfer, JazzCash or Easypaisa.</p></details>
    <details><summary>Can I get a refund?</summary><p>Yes. Full refund if you ask during Module 1, before you download the AI Brain.</p></details>
    <details><summary>What does it cost to run the AI Employees each month?</summary><p>They run inside Claude on your account: the free tier is enough to start and a paid plan is optional. When you deploy your own agent in Level 6 you measure its real cost per conversation and set a spending cap; the cost estimate is one of the twelve graduation deliverables.</p></details>
    <details><summary>Is the certificate recognised?</summary><p>It is DSP&apos;s own certificate, not an accredited qualification. Its value is that anyone can open its verification page and see your live project, your code and the rubric it was marked against, which is more than a certificate of attendance can offer.</p></details>
    <details><summary>What happens after the 30 days?</summary><p>The personal supervisor ends. The weekend live sessions, the group, Ustad and every module stay, for as long as the programme exists.</p></details>
  </div>
</div></section>

{/* 16. FINAL CALL + FOOTER */}
<section className="final" id="checkout"><div className="wrap">
  <p className="hero-tagline">With AI, anyone can build. No code needed.</p>
  <h2>Your AI Brain is waiting with {N} AI Employees. Your skills grow every level after.</h2>
  <p className="lead final-sub">Install your AI team this week. Build your own by graduation. Show both to a client.</p>
  <div className="cta-row" style={{justifyContent:'center'}}>
    <EnrolButton section={16} location="final" />
    <WhatsAppButton section={16} location="final" />
  </div>
</div></section>

</main>

<footer><div className="wrap">
  <span>© 2026 <Link href="/">{site.companyLine}</Link> · WhatsApp <WhatsAppCta href={ZARA_HREF} section={16} location="footer" className="">{site.whatsappDisplay}</WhatsAppCta> · <a href={`mailto:${site.email}`}>{site.email}</a></span>
  <span className="foot-social">
    <a href={socials.facebook} target="_blank" rel="noopener" aria-label="DSP on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.200-.1-2.200-.1-2.200 0-3.700 1.300-3.700 3.800v2.400H8.100v3h2.500V21z"/></svg></a>
    <a href={socials.youtube} target="_blank" rel="noopener" aria-label="DSP on YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg></a>
    <a href={socials.linkedin} target="_blank" rel="noopener" aria-label="DSP on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h2.900v1.700c.5-1 1.700-2 3.500-2 3.600 0 4.600 2.300 4.600 5.500V21h-3v-6.200c0-1.500-.5-2.500-1.900-2.500-1.500 0-2.100 1-2.100 2.500V21H9z"/></svg></a>
  </span>
  <span>Privacy · Terms · Refund policy · <Link href="/blog">Free lessons on the blog</Link></span>
</div></footer>

    </div>
    </>
  )
}
