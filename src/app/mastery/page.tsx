import type { Metadata } from 'next'
import AskSardarCard from '@/components/sardar/AskSardarCard'
import Image from 'next/image'
import Link from 'next/link'
import { site, mastery, entity, distribution, agency } from '@/config/site'
import { bunnyConfigured, welcomeEmbedPath } from '@/lib/mastery/bunny'
import { badges } from '@/lib/mastery/course'
import { getPostBySlug } from '@/lib/posts'
import TrackedLink from '@/components/site/TrackedLink'
import MasteryClient from './MasteryClient'
import LazyEmbed from '@/components/site/LazyEmbed'
import { breadcrumbLd } from '@/lib/schema'
import { masterySchema } from './schema'
import { CANONICAL, PAGE_UPDATED_DISPLAY, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import { STUDENT_BUILDS } from './students'
import brain from '@/content/mastery/ai-brain.json'
import '@/app/site.css'
import SiteHeader from '@/components/site/SiteHeader'
import './mastery.css'
import { ogImage } from '@/lib/og'

// Buttons (AI Branding System launch, 11 Dec 2026, WEBSITE-CONTENT.md
// section 5): every main button reads "Enrol now" and goes to /mastery/enrol
// (begin_enrol), and "Talk to Zara" is the second button — the same label,
// terracotta colour and WhatsApp number as the site header, so a buyer can
// still talk before paying. This replaces the WhatsApp-first "Enrol now"
// buttons and the separate "Pay directly" links (owner ruling 2026-08-30).
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const ENROL_HREF = mastery.checkoutUrl ?? '/mastery/enrol'
// The employee count comes from the AI Brain pack students download.
const N = brain.pack.employees
// The employees a student uses every day (owner-approved list, 13 Dec 2026).
// Names must match ai-brain.json exactly; they are marked in the team list.
const DAILY = new Set(['Outreach Expert', 'Proposal Writer', 'Follow-up Manager', 'Content Creator', 'Poster Designer', 'Video Editor', 'SEO & AI Search Specialist', 'Personal Assistant', 'Customer Support'])

function EnrolButton({ location, small = false, children = 'Enrol now' }: { location: string; small?: boolean; children?: React.ReactNode }) {
  return (
    <TrackedLink className={`btn btn-gold${small ? ' btn-sm' : ''}`} href={ENROL_HREF} event="begin_enrol" params={{ cta: 'enrol_now', location }}>{children}</TrackedLink>
  )
}
function ZaraButton({ location }: { location: string }) {
  return (
    <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={ZARA_HREF} event="whatsapp_cta_click" params={{ cta: `mastery_${location}_zara` }}>Talk to Zara</TrackedLink>
  )
}

// 5.2 · Part 2 of "What you get": the 16 modules in one line each (draft copy,
// WEBSITE-CONTENT.md). The full outcomes live in the #curriculum accordion.
const PHASES: { name: string; mods: [number, string, string][] }[] = [
  { name: 'Phase 0. Foundations', mods: [
    [1, 'AI Foundations', 'what AI agents are, what they can\'t do, and choosing your first agent idea.'],
    [2, 'Prompting and Context Engineering', 'writing instructions that make AI do the job right.'],
    [3, 'Claude, ChatGPT and Gemini', 'setting up your tools and your first working Claude Project.'],
  ] },
  { name: 'Phase 1. Building', mods: [
    [4, 'Vibe Coding', 'building software by describing it to Claude Code.'],
    [5, 'Websites', 'shipping a real multi-page website with forms.'],
    [6, 'Git and GitHub', 'saving, versioning and recovering your work.'],
  ] },
  { name: 'Phase 2. Agents', mods: [
    [7, 'AI Agents', 'your first agent that completes a multi-step task.'],
    [8, 'APIs', 'connecting your agent to the Claude API and outside services, safely.'],
    [9, 'RAG and Memory', 'giving your agent knowledge and memory.'],
    [10, 'MCP', 'connecting your agent to tools like Sheets, Calendar and Gmail.'],
  ] },
  { name: 'Phase 3. Production', mods: [
    [11, 'Testing and Observability', 'testing properly and reading logs.'],
    [12, 'Security', 'protecting keys, blocking prompt injection, limiting what an agent can spend and do.'],
    [13, 'Deployment', 'putting your agent live on a public web address.'],
  ] },
  { name: 'Phase 4. Business', mods: [
    [14, 'Multi-Agent and Business Automation', 'one agent serving many clients.'],
    [15, 'Selling AI Solutions', 'finding clients, pricing, proposals and getting paid.'],
    [16, 'AI Search Dominance Engine', 'getting pages cited by Google and AI assistants, and selling SEO retainers.'],
  ] },
]

// "Free lessons before you enrol" — six existing blog posts that preview a
// module each. Slugs are the blog's frozen URLs; titles come from posts.json
// so they never drift from the post itself.
//
// Every slug must be a post that still EXISTS, not one that redirects. The
// consolidation (2026-09-18) merged 31 posts into six targets, and this list
// named one of the merged ones — the agent-loop post — as its Module 7
// preview. Two things had to change:
//
//   M07 "AI Agents" is "Job Description + Tools + Loop", and the agent loop
//   now lives inside what-is-an-ai-agent, so that post is Module 7's preview.
//   M01 "AI Foundations" is "explain what an LLM and an agent are", and the
//   LLM explainer was merged into the ML/DL/AI post, so that covers Module 1.
//
// Each module therefore previews the post that actually carries its outcome,
// and no two entries share a slug (they render `key={l.slug}` and the post's
// own title, so a repeat would duplicate both).
//
// scripts/check-internal-links.mjs enforces all of this: every slug here must
// be a live post, and nothing in the repo may link a redirected slug.
const FREE_LESSONS = [
  { slug: 'how-to-learn-ai-in-2026-a-roadmap-for-complete-beginners', module: 'Start here' },
  { slug: 'machine-learning-vs-deep-learning-vs-ai-whats-the-difference', module: 'Module 1 preview' },
  { slug: 'how-to-write-effective-ai-prompts-the-skill-everyone-needs', module: 'Module 2 preview' },
  { slug: 'vibe-coding-explained', module: 'Module 4 preview' },
  { slug: 'what-is-an-ai-agent', module: 'Module 7 preview' },
  { slug: 'multi-agent-systems-when-ais-work-as-a-team', module: 'Module 14 preview' },
]
  .map((l) => ({ ...l, post: getPostBySlug(l.slug) }))
  // Never drop a dead slug quietly. The old `.filter(l => l.post)` turned a
  // broken reference into a silently shorter list — six free lessons becoming
  // five with nothing failing anywhere. Now it says so, and outside a
  // production build it stops the build outright.
  .filter((l) => {
    if (l.post) return true
    const msg = `FREE_LESSONS: no published post for slug "${l.slug}" — it was renamed, unpublished, or merged away and now redirects. Point it at a live post.`
    if (process.env.NODE_ENV !== 'production') throw new Error(msg)
    console.warn(`[mastery] ${msg}`)
    return false
  })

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
  // Real student stories. A card plays its video only when the recording is
  // on Bunny; otherwise it is a text card. Video cards are listed first.
  const stories = STUDENT_BUILDS
    .map((v) => ({ ...v, src: bunnyConfigured && v.guid ? `/api/video/${v.guid}` : null }))
    .sort((a, b) => Number(Boolean(b.src)) - Number(Boolean(a.src)))
  // Proof strip under the hero: DSP's own published figures (config `distribution`),
  // never typed here by hand.
  const revenueWords = `PKR ${(agency.revenue.pkr / 1_000_000).toLocaleString('en-US')} million`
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
    <a href="#employees">AI Brain</a><a href="#curriculum">16 modules</a><a href="#support">Support</a><a href="#certificates">Certificates</a><a href="#included">What&apos;s included</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta"><EnrolButton location="nav" small /></div>
</div></nav>

{/* 1. HERO (no price up here — owner, 10 Dec 2026). Copy: WEBSITE-CONTENT.md 4 */}
<header className="hero page-first"><div className="wrap">
  <div>
    <p className="hero-roman hero-roman-top">Apna kaam shuru karein, ya behtar job hasil karein. Yehi future hai.</p>
    <h1><em>{N} AI Employees.</em><br />One AI Brain.<br /><span className="h1-tail">Ready to work for your brand.</span></h1>
    <p className="lead hero-sub">Each one does one job well, reads your AI Brain first, and asks for your yes before anything goes out.</p>
    <div className="hero-two">
      <p className="hero-two-title">Two ways it pays · Same system. Two paths.</p>
      <div className="hero-two-grid">
        <div><span className="pk">Path 1</span><h2>Run a full marketing company on your own.</h2><p>Take clients, deliver the work of a team and keep the costs of one person.</p></div>
        <div><span className="pk">Path 2</span><h2>Bring the skills top companies pay the most for.</h2><p>Walk into a job as the person who can run a team of AI Employees.</p></div>
      </div>
    </div>
    <div className="cta-row hero-cta-top">
      <EnrolButton location="hero" />
      <ZaraButton location="hero" />
    </div>
    <p className="lead hero-promise">The AI Branding System: learn to build it, or download it ready-made. 30 minutes today to set up your AI Brain. Tomorrow, {N} AI Employees start working for your brand. <em>Lessons nahi, system.</em></p>
    <ol className="promise-steps">
      <li><b>Today · 30 min</b><span>Sardar walks you through setting up your AI Brain in one install video. No coding needed.</span></li>
      <li><b>Tomorrow</b><span>{N} AI Employees start the work for your brand.</span></li>
      <li><b>30 days</b><span>A supervisor by your side, plus {mastery.modules} modules to build and sell agents yourself.</span></li>
    </ol>
    <p className="byline">Your teacher: <Link href="/sardar-ghaffar">Sardar Ghaffar</Link>, founder of DSP. Sardar studied agentic AI at Harvard University (as a student), is a Google-verified AI Agentic Trainer and an Anthropic-verified educator · Last updated {PAGE_UPDATED_DISPLAY}</p>
  </div>
  <div className="hero-video" id="welcome">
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
    {/* The video (00-W09) names 18 AI Employees, matching the pack. */}
    <p className="hero-video-note">Five minutes: the AI Brain, the 18 AI Employees, and how one person runs a business with them.</p>
  </div>
</div>
<div className="wrap proofwrap">
  <p className="proof-title">Who teaches you: <b>Sardar Ghaffar</b>, and what his students have done</p>
  <ul className="proofbar">
    {/* Order set by the owner, 10 Dec 2026. No Facebook follower count here.
        Each item names who it is about, so no one reads Harvard as the teacher. */}
    <li><b>Since 2002</b><span>Sardar has taught and consulted for 24 years</span></li>
    <li className="hl"><b>Studied at Harvard</b><span>Sardar completed an agentic AI course at Harvard University</span></li>
    <li><b>Google and Claude</b><span>Sardar is a verified AI trainer with both</span></li>
    <li><b>{mastery.certifiedStudentsDisplay}</b><span>Sardar&apos;s DSP students certified by Anthropic and DSP</span></li>
    <li><b>{revenueWords}</b><span>in DSP course sales, sold by two AI sales agents</span></li>
    {attention && <li><b>{attention.display}</b><span>{attention.metric}</span></li>}
  </ul>
</div></header>

{/* SAME SYSTEM — the one claim no other course can make */}
<section id="same-system" className="samesys"><div className="wrap">
  <div className="samesys-box">
    <div className="eyebrow">Not a classroom exercise</div>
    <h2>You get the system we run DSP on.</h2>
    <p className="answer">The AI Brain and the {N} AI Employees in this course are the same setup Sardar Ghaffar uses every day to run Digital Services Program. You install the same AI Brain, the same employees and the same way of working, and DSP students are already using it in their own work.</p>
    <ul className="samesys-points">
      <li><b>Proven</b><span>It runs a real company every day, not a demo.</span></li>
      <li><b>Current</b><span>Built in December 2026 on Claude&apos;s newest features.</span></li>
      <li><b>Kept up to date</b><span>Every update is yours, with lifetime access.</span></li>
    </ul>
  </div>
</div></section>

{/* STUDENT BUILDS — real students on camera; cards come from ./students.ts */}
<section id="students"><div className="wrap">
  <div className="eyebrow">Students</div>
  <h2>What have students actually built with this course?</h2>
  <p className="answer">Real builds by real students, in their own words. Taha, founder of MC Square, now builds booking systems and AI portals for clients such as ATW Tour &amp; Travels and Hawk Batteries. Another needed a website for his company and had been quoted a lot of money by developers in Pakistan and India; he followed the lessons and now builds the website and dashboard himself. A professional with twelve years in EdTech took the course to upgrade her skills in agentic AI and recommends it. Another student came for practical skills in AI agents, automation and prompt engineering, and says the training changed how she works.</p>
  <p className="lead" style={{marginBottom:'36px'}}>{entity.studentsEnrolled} paying students have enrolled through DSP Agent Hub so far. These stories are from the live cohorts this program was recorded in, and more are added as students give permission to name them.</p>
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:'28px'}}>
    {stories.map((v) => (
      <div className="card" key={v.built} style={{padding:'18px'}}>
        {v.src && <LazyEmbed
          src={v.src}
          title={`${v.name} — DSP student story`}
          portrait={Boolean(v.portrait)}
          style={{
            maxWidth:v.portrait?'300px':undefined,
            margin:v.portrait?'0 auto':undefined,
            borderRadius:'12px',
          }}
        />}
        <p className="built"><b>{v.built}</b>{v.line}</p>
        <div className="by">{v.name} · {v.where}</div>
      </div>
    ))}
  </div>
  <p className="muted" style={{marginTop:'22px'}}>Results depend on the work you put in. These are individual students, not a promise of income.</p>
</div></section>

{/* 2. AI BRAIN + 18 AI EMPLOYEES — what they are, then the three headline inclusions */}
<section id="employees"><div className="wrap">
  <div className="eyebrow">AI Brain + {N} AI Employees</div>
  <h2>What is the AI Brain, and what do the {N} AI Employees do?</h2>
  <p className="answer">The AI Brain is one place that holds who you are, how you work and your business details. You add it to Claude once, and every chat starts where the last one stopped. {N} AI Employees arrive with it: four to get clients, ten for marketing and brand, and four to run the business. You say the name and give the task.</p>
  <p className="lead" style={{marginBottom:'32px'}}>Sardar explains why every new chat with ChatGPT, Claude, Grok or Gemini starts from zero, and how one AI Brain fixes it: a single place that holds your context, skills, project details and instructions. Then the AI agents you build on top of it, step by step, for getting clients, marketing and running the business. Recorded by Sardar himself, not a marketing team.</p>
  <div className="stars">
    <div className="star star-brain">
      <span className="star-tag">Included &middot; no extra fee</span>
      <h3>Your own <em>AI Brain</em> + <em>{N} AI Employees</em></h3>
      <p>One download, one install video. {N} ready-made AI employees that work from your own business details, ready the day you install them.</p>
      <div className="teams">
        {brain.teams.map((t) => (
          <div className="team" key={t.name}><b>{t.name}</b><ul>{t.employees.map((e) => <li key={e} className={DAILY.has(e) ? 'daily' : undefined}>{e}</li>)}</ul></div>
        ))}
      </div>
      <p className="daily-note">Marked &ldquo;daily&rdquo;: the {DAILY.size} you will use every day.</p>
    </div>
    <div className="star star-sup">
      <span className="star-tag">30 days</span>
      <h3>A supervisor with you <em>on every step</em></h3>
      <p>You are never left alone with the videos. For your first 30 days a DSP supervisor teaches you step by step, checks your progress and keeps you moving until your agent is live.</p>
    </div>
    <div className="star star-wa">
      <span className="star-tag">On WhatsApp</span>
      <h3>Stuck? <em>Sardar debugs your project</em> with you</h3>
      <p>Send your error on WhatsApp. Sardar Ghaffar helps you debug your own project, so no error stops you from finishing.</p>
    </div>
  </div>
</div></section>

{/* 3. HOW THE AI BRAIN WORKS — three steps and one example task */}
<section id="how-brain"><div className="wrap">
  <div className="eyebrow">How it works</div>
  <div className="demo">
    <div>
      <h2>How do I start using my AI Employees?</h2>
      <p className="answer">Three steps, shown live in one install video. Download your AI Brain from your student dashboard, add it to Claude and paste one prompt, then call an employee by name and give it a task. Each employee works from the business details you saved in your Brain, so you do not explain yourself again in every chat.</p>
      <ul className="milestones">
        <li><span className="mnum">Step 1</span><div><b>Download your AI Brain</b><span>One download from your dashboard. All {N} AI Employees come inside it.</span></div></li>
        <li><span className="mnum">Step 2</span><div><b>Add it to Claude</b><span>Paste one prompt and fill in your own business details. The install video shows every click.</span></div></li>
        <li><span className="mnum">Step 3</span><div><b>Give the task</b><span>Say the employee&apos;s name and what you need. It answers as someone who already knows your business.</span></div></li>
      </ul>
    </div>
    <div className="chat" aria-label="Example of giving a task to an AI Employee">
      <div className="bar"><i></i> Example · giving a task to your AI Employees</div>
      <div className="msgs">
        <div className="m u">Proposal Writer, a salon owner in Lahore wants a WhatsApp booking agent. Write the proposal.</div>
        <div className="m a">Done. I used your services, prices and tone from your AI Brain. The proposal covers scope, timeline, price and the next step.</div>
        <div className="m u">Good. Follow-up Manager, write the message I send if she has not replied in three days.</div>
        <div className="m t">→ both employees worked from the same AI Brain</div>
        <div className="m a">Here it is: short, polite, one clear question. Do you want it in Urdu or English?</div>
      </div>
    </div>
  </div>
  <div className="cta-row" style={{justifyContent:'center',marginTop:'40px'}}>
    <EnrolButton location="build" />
    <ZaraButton location="build" />
  </div>
  <p className="paynote" style={{textAlign:'center'}}><Link className="paylink" href="/studio">See real jobs the AI Employees have done</Link></p>
</div></section>

{/* A WORKING DAY: six steps, from the one-person system deck (13 Dec 2026) */}
<section id="working-day"><div className="wrap">
  <div className="eyebrow">One working day</div>
  <h2>What does a working day with {N} AI Employees look like?</h2>
  <p className="answer">Six steps. You ask your Personal Assistant for one page to start the day. Competitor Analyst and the SEO specialist research your market. Content Creator, Poster Designer and Video Editor draft the day&apos;s posts. You check and approve. Outreach Expert, Proposal Writer and Follow-up Manager work your leads. What worked goes back into your AI Brain.</p>
  <div className="grid3">
    <div className="card"><div className="k">01 · Morning</div><h3>One page to start</h3><p>Personal Assistant: what worked, what is booked, what is next.</p></div>
    <div className="card"><div className="k">02 · Research</div><h3>Know the market</h3><p>Competitor Analyst and SEO &amp; AI Search Specialist find what people are asking for.</p></div>
    <div className="card"><div className="k">03 · Create</div><h3>Make the content</h3><p>Content Creator, Poster Designer and Video Editor draft the day&apos;s posts, posters and videos.</p></div>
    <div className="card"><div className="k">04 · You</div><h3>Check and approve</h3><p>You read it, fix it and decide. Nothing goes out without you.</p></div>
    <div className="card"><div className="k">05 · Sell</div><h3>Reach out and follow up</h3><p>Outreach Expert, Proposal Writer and Follow-up Manager work the leads.</p></div>
    <div className="card"><div className="k">06 · Learn</div><h3>Feed it back</h3><p>What brought calls and sales goes into your AI Brain for next week.</p></div>
  </div>
</div></section>

<section><div className="wrap">
  <div className="eyebrow">Why this exists</div>
  <h2>Can a beginner with no coding background really build an AI agent?</h2>
  <p className="answer">Yes. You describe what you want in plain words and Claude Code writes the code; your job is to plan, direct, test and ship, which is exactly what the 16 modules teach. If you can write a clear WhatsApp message, you can write the Job Description that runs an agent. That is the whole gap this program closes — and it is a smaller gap than it looks from the outside.</p>
  <p className="lead" style={{marginBottom:'36px'}}>You already use AI every day. You still can&apos;t build with it. Here is why, and what changes.</p>
  <div className="grid3">
    <div className="card"><div className="k">Where most people are</div><h3>Chatting, not building</h3><p>You ask Claude or ChatGPT a question, copy the answer, and start again tomorrow. Nothing you made on Monday is still working for you on Friday.</p></div>
    <div className="card"><div className="k">What stops them</div><h3>Every tutorial assumes you code</h3><p>Free material jumps from &quot;what is an agent&quot; straight to Python and API keys, so you stop at the first error nobody explains.</p></div>
    <div className="card"><div className="k">What changes here</div><h3>You describe it — then you ship it</h3><p>Sixteen modules, one build at a time, ending in a live URL that keeps running after you close the laptop, and a system you can sell to someone else.</p></div>
  </div>
</div></section>

{/* ONE-PARAGRAPH ANSWER + AT A GLANCE */}
<section id="what"><div className="wrap">
  <div className="eyebrow">In one paragraph</div>
  <h2>What is this AI agent course, in one paragraph?</h2>
  <p className="answer">DSP AI Agent Mastery is a self-paced AI agent course for complete beginners. You install your own AI Brain with {N} AI Employees, then across 16 modules you build a working AI agent from zero to a live URL using Claude Code and learn to sell agents like it to real businesses. Lectures are in Urdu and English, with a supervisor for your first 30 days. {mastery.priceDisplay} one-time, lifetime access.</p>
  <div className="tscroll" style={{maxWidth:'780px'}}>
    <table className="glance">
      <caption style={{position:'absolute',left:'-9999px'}}>DSP AI Agent Mastery at a glance</caption>
      <tbody>
        <tr><th scope="row">Level</th><td>Complete beginner — no coding</td></tr>
        <tr><th scope="row">Format</th><td>Self-paced video, 30+ hours, 16 modules</td></tr>
        <tr><th scope="row">Language</th><td>Urdu–English lectures, English materials</td></tr>
        <tr><th scope="row">AI Brain</th><td>Your own AI Brain + {N} AI Employees, one download</td></tr>
        <tr><th scope="row">Project</th><td>One guided AI agent build → live URL, plus your own capstone</td></tr>
        <tr><th scope="row">Support</th><td>30-day supervisor · WhatsApp debugging with Sardar · live weekend session</td></tr>
        <tr><th scope="row">Certificates</th><td>DSP Master certificate (verifiable URL) + 3 Claude Academy badges from Anthropic</td></tr>
        <tr><th scope="row">Price</th><td>{mastery.priceDisplay} one-time · bank transfer, JazzCash, Easypaisa</td></tr>
      </tbody>
    </table>
  </div>
</div></section>

{/* WHAT YOU GET, IN TWO PARTS (WEBSITE-CONTENT.md 5.2) + CREDENTIALS (5.3).
    Part 2 is a one-line list on purpose: the #curriculum accordion below is
    the one the schema test mirrors, so it is not repeated as <details>. */}
<section id="what-you-get"><div className="wrap">
  <div className="eyebrow">What you get</div>
  <h2>What you get, in two parts</h2>
  <h3 style={{marginTop:'24px'}}>Part 1. The AI Branding System, ready to use</h3>
  <ul className="getlist">
    <li>Your AI Brain and {N} AI Employees, the same system DSP runs on, covering all 15 branding steps: strategy, identity, corporate collateral, website and AI search, content, PR and reputation. It unlocks as soon as you finish Module 1.</li>
    <li>Learn it or download it: Modules 1 to 3 teach you to build an AI Brain yourself (context engineering, instructions, skills, projects), or download it ready-made after Module 1 and put the employees to work the next day.</li>
    <li>A supervisor with you at every step for 30 days</li>
    <li>Sardar Ghaffar himself on WhatsApp to debug your project</li>
    <li>Weekend live debugging sessions</li>
    <li>Agency starter kit: packages, client onboarding and monthly report</li>
  </ul>
  <h3 style={{marginTop:'36px'}}>Part 2. The 16-module course: build AI agents, from zero to live</h3>
  {PHASES.map((ph) => (
    <div key={ph.name} style={{marginTop:'18px'}}>
      <div className="eyebrow">{ph.name}</div>
      <ol className="getlist" start={ph.mods[0][0]}>
        {ph.mods.map(([n, t, line]) => (<li key={n}><b>{t}:</b> {line}</li>))}
      </ol>
    </div>
  ))}
  <p className="lead" style={{marginTop:'18px'}}>Capstone: your own agent for a real use case, reviewed by the DSP team.</p>
</div></section>

{/* YOUR FIRST 30 DAYS (WEBSITE-CONTENT.md 4) */}
<section id="first-30-days"><div className="wrap">
  <h2>Your first 30 days</h2>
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
  <h3 style={{marginTop:'36px'}}>Credentials</h3>
  <ul className="getlist">
    <li>DSP Master certificate, on completing the capstone</li>
    <li>3 Claude Academy badges issued by Anthropic: Claude 101, Claude Code 101, Introduction to Claude Cowork</li>
    <li>{mastery.certifiedStudentsDisplay} DSP students have already earned certificates from Anthropic and DSP</li>
  </ul>
</div></section>

{/* 5. CURRICULUM — the 16 modules, straight after the tour */}
<section id="curriculum"><div className="wrap">
  <div className="eyebrow">Curriculum</div>
  <h2>What do the 16 modules teach?</h2>
  <p className="answer">Five phases. Phase 0 (Modules 1–3) gives you the foundations: what an agent is, how to write a Job Description, and how to set up Claude, ChatGPT and Gemini. Phase 1 (4–6) teaches vibe coding with Claude Code, websites and Git. Phase 2 (7–10) turns your website into an agent with APIs, RAG, memory and MCP. Phase 3 (11–13) tests, secures and deploys it. Phase 4 (14–16 plus the capstone) makes it multi-tenant, teaches you to sell it, and adds the AI Search Dominance Engine.</p>
  <p className="md" style={{marginBottom:'18px',color:'var(--muted)',maxWidth:'760px'}}>Modules 4 to 14 use one guided practice project, a café ordering agent, so you always know what to build next. Your capstone is your own agent for your own idea.</p>
  <p className="lead" style={{marginBottom:'36px'}}>Around 30 hours of lectures, recorded live with real students asking real questions — cut, chaptered and put in the order a beginner needs. Every module, its outcome and what you build, on one page: <Link className="il" href="/mastery/curriculum">the full curriculum</Link>.</p>
  <div className="acc">
    <details><summary><span className="n">M01</span>AI Foundations<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Explain what an LLM and an agent are, what each can&apos;t do, and pick one idea worth building.</div><div><b>You build</b>5 ideas through the Agent Idea Filter, one chosen with a clear user and success condition.</div></div></details>
    <details><summary><span className="n">M02</span>Prompting &amp; Context Engineering<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Write a production-grade Job Description using the 7-Part JD: Role, Goal, Audience, Tone, Steps, Rules, Examples.</div><div><b>You build</b>Your JD v2 with three real test inputs and a note on what you changed.</div></div></details>
    <details><summary><span className="n">M03</span>Claude · ChatGPT · Gemini<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Set up Claude, Console, Claude Code, GitHub and Vercel correctly; know when to reach for each tool.</div><div><b>You build</b>A working Claude Project and a completed setup checklist.</div></div></details>
    <details><summary><span className="n">M04</span>Vibe Coding<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build software by describing it: PLAN → BUILD ONE FEATURE → TEST → COMMIT → NEXT, with Claude Code.</div><div><b>You build</b>Your AI Employee, Part 1 running locally, on video.</div></div></details>
    <details><summary><span className="n">M05</span>Websites<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Ship a responsive multi-page site with forms from a one-page spec.</div><div><b>You build</b>the AI Employee&apos;s four pages, desktop and mobile screenshots.</div></div></details>
    <details><summary><span className="n">M06</span>Git &amp; GitHub<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Version-control every project; branch, merge, recover a mistake, fix the common permission errors.</div><div><b>You build</b>A public repo with ten meaningful commits.</div></div></details>
    <details><summary><span className="n">M07</span>AI Agents<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build a real agent — Job Description + Tools + Loop — that completes a multi-step task.</div><div><b>You build</b>A demo of your AI Employee taking a full order, plus its architecture on one page.</div></div></details>
    <details><summary><span className="n">M08</span>APIs<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Connect to the Claude API and one external service; keep keys safe; handle errors and cost.</div><div><b>You build</b>An order sent by email/Sheets from the agent, with a clean repo history.</div></div></details>
    <details><summary><span className="n">M09</span>RAG &amp; Memory<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Give an agent knowledge and memory using the Memory Ladder; pick the right rung for the job.</div><div><b>You build</b>Five grounded answers from a knowledge base and memory across two sessions.</div></div></details>
    <details><summary><span className="n">M10</span>MCP<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Connect an agent to real tools — Sheets, Calendar, Gmail — through the Model Context Protocol.</div><div><b>You build</b>An MCP tool executing from the agent, result visible in the external app.</div></div></details>
    <details><summary><span className="n">M11</span>Testing &amp; Observability<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Test systematically with the DSP 10-Question Test Sheet; read logs instead of guessing.</div><div><b>You build</b>The completed sheet, three fixes with before/after, and a log.</div></div></details>
    <details><summary><span className="n">M12</span>Security<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Protect keys, block prompt injection, limit what the agent can do and spend.</div><div><b>You build</b>A 15-point checklist signed off and ten injection attempts logged.</div></div></details>
    <details><summary><span className="n">M13</span>Deployment<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Put your AI Employee on a public HTTPS URL with the backend hosted and env vars set.</div><div><b>You build</b>The live URL — share it in the group.</div></div></details>
    <details><summary><span className="n">M14</span>Multi-Agent &amp; Business Automation<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Turn one agent into a business system: One Agent Many Clients, notifications, and when multi-agent is worth it.</div><div><b>You build</b>your AI Employee serving two cafés from one deployment.</div></div></details>
    <details><summary><span className="n">M15</span>Selling AI Solutions<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Run discovery, price the work, write the proposal, deliver, get paid — as a freelancer or a one-person agency.</div><div><b>You build</b>A discovery sheet and a proposal for a real business.</div></div></details>
    <details><summary><span className="n">M16</span>AI Search Dominance Engine<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Take one target query from research to a deployed page that Google and AI assistants cite — query fan-out, SERP intelligence, competitor gap, content architecture, technical SEO, structured data, SEO Win Score — and sell it as a monthly SEO retainer.</div><div><b>You build</b>Your first Dominance page: one query → live URL → SEO Win Score. Open from day one, no prerequisites.</div></div></details>
    <details><summary><span className="n">CAP</span>Capstone — your own agent<span className="plus">+</span></summary><div className="body"><div><b>Outcome</b>Build, test, secure, deploy and pitch an original agent for a real use case — not the café AI Employee.</div><div><b>You build</b>Live URL, repo, 3-minute demo, 1-page proposal — reviewed by the DSP team. This earns the certificate.</div></div></details>
  </div>
</div></section>

{/* SUPPORT — the people behind the videos */}
<section id="support"><div className="wrap">
  <div className="eyebrow">You are not alone</div>
  <h2>Who helps me when I get stuck?</h2>
  <p className="answer">Three people-powered layers, all included. A DSP supervisor stays with you for your first 30 days and teaches you step by step. When an error stops you, you send it on WhatsApp and Sardar Ghaffar helps you debug your own project. And every weekend there is a live session where you bring your build and it is fixed on the call.</p>
  <div className="grid3">
    <div className="card"><div className="k">30 days</div><h3>A supervisor on every step</h3><p>Not a chatbot and not a forum. A DSP supervisor checks your progress and keeps you moving until your agent is live.</p></div>
    <div className="card"><div className="k">On WhatsApp</div><h3>Sardar debugs your project</h3><p>Send the error. Sardar helps you fix it in your own project, so no error ends your course.</p></div>
    <div className="card"><div className="k">Every weekend</div><h3>Live debugging session</h3><p>Bring your build to the live call. Every session is recorded, so you can watch other students&apos; fixes too.</p></div>
  </div>
</div></section>

<section><div className="wrap">
  <div className="eyebrow">How it works</div>
  <h2>How does a self-paced AI agent course work day to day?</h2>
  <p className="answer">You watch one chaptered lecture of 35–60 minutes, build that module&apos;s project with its template and copy-paste prompts, post your screenshot or URL in the DSP group, and mark the module complete so the next one opens. About an hour a day finishes in 30 days; four sessions a week finishes in eight. No tests, no grades — and if you get stuck, the weekend live session debugs your build on the call.</p>
  <p className="lead" style={{marginBottom:'36px'}}>Watch. Build. Share. Move on. The same rhythm every module, so you never wonder what to do next.</p>
  <div className="steps">
    <div className="step"><div className="sn">1</div><b>Watch</b><p>Chaptered lectures, 35–60 minutes, taught in Urdu and English.</p></div>
    <div className="step"><div className="sn">2</div><b>Build</b><p>A specific project with a template and copy-paste prompts. Always a real artefact.</p></div>
    <div className="step"><div className="sn">3</div><b>Share</b><p>Post your screenshot or URL in the DSP group. Stuck? Ask — someone ahead of you has hit it.</p></div>
    <div className="step"><div className="sn">4</div><b>Move on</b><p>Mark the module complete and the next one opens. Badges at each phase.</p></div>
  </div>

</div></section>

{/* 6. YOUR INSTRUCTOR — who is teaching, right after what is taught */}
<section><div className="wrap">
  <div className="who">
    <div className="portrait"><Image src="/mastery/sardar.jpg" alt="Sardar Ghaffar, founder and lead instructor, Digital Services Program" width={640} height={800} /></div>
    <div>
      <div className="eyebrow">Who teaches you</div>
      <h2>Who teaches this AI agent course?</h2>
      <p className="answer"><b>Sardar Ghaffar</b>, founder of DSP. Teaching, training and consulting since 2002 in London, the UAE and Pakistan. Agentic AI course, Harvard University. Google and Claude verified AI agentic trainer. DSP sells this course with its own AI sales agents: {revenueWords} in course sales.</p>
      <h3><Link href="/sardar-ghaffar">Sardar Ghaffar</Link></h3>
      <p className="lead">I was in IT before most of my students had email. Twenty-four years of teaching — in London, the UAE and Pakistan — and the last few spent on one thing: showing people who aren&apos;t programmers how to build AI agents that work and earn.</p>
      <p className="lead" style={{marginTop:'14px'}}>Everything in this program is what I use with real clients. The templates are the ones my team uses. The AI Employee you build is a simplified version of the multi-tenant agents DSP builds for businesses. I&apos;ve watched thousands of students go from &quot;what is an agent?&quot; to a live URL. This is the path they took, cleaned up.</p>
      <p className="md" style={{marginTop:'14px',color:'var(--muted)'}}>Read more <Link className="il" href="/sardar-ghaffar">about Sardar Ghaffar</Link>, including the public verification links for each credential. He also teaches the <Link className="il" href="/channelops#course">ChannelOps course</Link> for people who run a YouTube channel.</p>
      <div className="creds">
        <span>Founder, Digital Services Program</span><span>Agentic AI · Harvard University</span><a href="/sardar-ghaffar">Google-verified AI Agentic Trainer</a><a href="/sardar-ghaffar">Anthropic (Claude)-verified educator</a><span>24 years in IT</span>
      </div>
    </div>
  </div>
</div></section>

{/* CERTIFICATES — the copy, the milestone badges and the four certificate cards */}
<section id="certificates"><div className="wrap">
  <div style={{maxWidth:'900px'}}>
    <div>
      <div className="eyebrow">Certificates</div>
      <h2>What certificates do I get, and are they recognised?</h2>
      <p className="answer">Two kinds. The DSP Master certificate has a public verification page showing the live agent you built — proof of work, not attendance. Module 3 also takes you through Claude Academy, Anthropic&apos;s free training, so you finish holding three of their completion badges with your name on them. Neither is a university accreditation; what employers and clients check is the working agent behind the link.</p>
      <p className="lead">Three certificates from Claude — Anthropic, USA. And one from DSP. Every certificate has a public verification page showing the capstone URL and repo behind it. An employer or client can open it and see the agent working. Featured capstones earn Master with Distinction.</p>
      <p className="md" style={{marginTop:'18px'}}><b>You finish with four, and three of them are not ours.</b> Module 3 takes you through Claude Academy, the training run by Anthropic — the American company in San Francisco that builds Claude — and you come out holding <b>Claude 101</b>, <b>Claude Code 101</b> and <b>Introduction to Claude Cowork</b>, each with your own name on it. Anthropic issues them, so they say nothing about DSP and everything about you. The fourth is the DSP Master certificate, and it is the one that points at a live agent you built.</p>
      <p className="md" style={{marginTop:'12px'}}>None of this is out of reach. Every DSP student who follows the module earns all three — no exam fee, no waiting list, no degree required. Ours have been earning them for months, and we publish every one on our channels the week it lands. How the Anthropic certificates actually work — who issues them, and why no institute can — is set out in <Link className="il" href="/claude-code-course-pakistan">the Claude Code course guide</Link>.</p>
      <div className="badges">
        <span><b>M06</b>Builder</span><span><b>M10</b>Agent Engineer</span><span><b>M13</b>Production-Ready</span><span><b>M15</b>AI Solutions Seller</span><span><b>M16</b>AI Search Dominator</span>
      </div>
      <p className="md" style={{marginTop:'12px',color:'var(--muted)'}}>{badges.length} milestone badges on the way, then the DSP Master certificate for your capstone.</p>
    </div>
  </div>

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

  <p className="lead" style={{maxWidth:'780px',margin:'0 auto 8px',textAlign:'center'}}>{mastery.certifiedStudentsDisplay} DSP students have earned certificates from Anthropic and DSP.</p>
  <div className="cta-row" style={{justifyContent:'center',marginTop:'40px'}}>
    <EnrolButton location="certificates" />
    <ZaraButton location="certificates" />
  </div>
</div></section>


<section><div className="wrap">
  <div className="eyebrow">Who this is for</div>
  <h2>Who is this AI agent course for (and who is it not for)?</h2>
  <p className="answer">It is for people who use Claude or ChatGPT every day and want something that keeps working after they close the laptop — students, teachers, freelancers, marketers and business owners, in Pakistan or abroad. It is not for you if you want LangGraph internals, framework theory or a computer-science course: this is a builder&apos;s course, and Claude Code writes the code.</p>
  <p className="lead" style={{marginBottom:'36px'}}>If you can describe what you want in plain words, you can build an agent. That is the entire skill this program teaches.</p>
  <div className="grid3">
    <div className="card"><div className="k">Students &amp; graduates</div><h3>Skills a job description asks for</h3><p>Leave with a live agent on GitHub and a certificate that verifies what you built — not what you watched.</p></div>
    <div className="card"><div className="k">Teachers &amp; trainers</div><h3>Automate the admin, keep the teaching</h3><p>Build an agent that answers parent queries, grades against a rubric, or drafts lesson plans from your notes.</p></div>
    <div className="card"><div className="k">Freelancers</div><h3>Add a paid service line</h3><p>Deliver agents to clients using the same discovery, proposal and pricing templates <Link className="il" href="/agents">DSP&apos;s own agency</Link> uses. See <Link className="il" href="/agents/case-studies">real client results</Link> and DSP&apos;s own <Link className="il" href="/pricing">pricing for done-for-you agents</Link> to calibrate yours.</p></div>
    <div className="card"><div className="k">Marketers</div><h3>Agents that run your pipeline</h3><p>Lead qualification, follow-up sequences, content research — built by you, connected to your tools.</p></div>
    <div className="card"><div className="k">Business owners</div><h3>Your first AI employee</h3><p>A booking, ordering or support agent for your own business, running on WhatsApp, web or email — the way <Link className="il" href="/ai-employees/zara">Zara, our sales AI Employee</Link>, runs DSP&apos;s admissions.</p></div>
    <div className="card"><div className="k">Working abroad</div><h3>Learn in Urdu and English, on your own time</h3><p>Lectures are taught in an Urdu–English mix, with English materials. Study at 6 am in Dubai or midnight in Manchester. Nothing is live-only.</p></div>
  </div>
</div></section>

<section id="included"><div className="wrap">
  <div className="eyebrow">Price</div>
  <h2>{mastery.priceDisplay}, one time.</h2>
  <p className="lead" style={{marginBottom:'28px'}}>Lifetime access. AI Brain with {N} AI Employees, {mastery.modules} modules, 30 days with a supervisor, and your certificates.</p>
  <div className="stack" id="pricing">
    <ul>
      <li className="hi"><span>AI Brain + {N} AI Employees &mdash; one download, installed in one video</span><span>included</span></li>
      <li><span>30+ hours of lectures, cut and chaptered, across 16 modules</span><span>~30 hrs</span></li>
      <li><span>Guided agent build — 8 parts, from zero to a live URL</span><span>1 project</span></li>
      <li><span>Original capstone, reviewed by the DSP team</span><span>1 project</span></li>
      <li><span>Resource Vault — 100+ prompts, 25 starter Job Descriptions, templates, checklists</span><span>100+ files</span></li>
      <li><span>AI Employee build-prompts PDF, copy-paste ready</span><span>PDF</span></li>
      <li className="hi"><span>Client Acquisition Kit — discovery sheet, proposal, pricing calculator, contract, outreach pack</span><span>bonus</span></li>
      <li className="hi"><span>One Agent Many Clients blueprint — the multi-tenant model DSP sells</span><span>bonus</span></li>
      <li className="hi"><span>One month of supervised support — a personal supervisor on every step, plus the DSP group</span><span>30 days</span></li>
      <li className="hi"><span>WhatsApp debugging — send your error, Sardar helps you fix your project</span><span>WhatsApp</span></li>
      <li className="hi"><span>Live weekend session — bring your build, we debug it on the call, recorded</span><span>every weekend</span></li>
      <li><span>DSP Master certificate with a verifiable URL + {badges.length} milestone badges</span><span>on completion</span></li>
      <li><span>Claude Academy badges: Claude 101, Claude Code 101, Claude Cowork</span><span>issued by Anthropic, USA</span></li>
      <li><span>Lifetime access and every future update</span><span>lifetime</span></li>
    </ul>
    <aside className="pricebox">
      <div className="big">{mastery.priceDisplay}<small>one-time</small></div>
      <p>Lifetime access. AI Brain with {N} AI Employees, {mastery.modules} modules, 30 days with a supervisor, and your certificates.</p>
      <EnrolButton location="offer" />
      <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={ZARA_HREF} event="whatsapp_cta_click" params={{ cta: 'mastery_offer_zara' }} style={{marginTop:'10px'}}>Talk to Zara</TrackedLink>
      <p className="paynote" style={{textAlign:'center'}}><a className="paylink" href="#welcome">Watch the 5-minute video first</a></p>
      <div className="guarantee">Watch Module 1 first. Not for you? Full refund if you ask during Module 1, before you download the AI Brain.</div>
      <div className="pay">Bank transfer · JazzCash · Easypaisa</div>
      <p className="paynote" style={{textAlign:'center'}}>Questions? WhatsApp <a className="paylink" href={ZARA_HREF} target="_blank" rel="noopener">{site.whatsappDisplay}</a></p>
    </aside>
  </div>
</div></section>

<div className="wrap"><AskSardarCard /></div>

{/* COMPARISON — honest placement against the alternatives a beginner also finds */}
<section id="compare"><div className="wrap">
  <div className="eyebrow">Compared</div>
  <h2>How does this compare to other AI agent courses for beginners?</h2>
  <p className="answer">There are excellent free and university options, and for some people they are the better choice. Here is where each fits: Mastery is the one built for non-coders, that gives you an AI Brain with {N} AI Employees, that ends in one deployed project, that teaches you to sell it, and that you can pay for from Pakistan in Urdu-taught lectures for {mastery.priceDisplay} once.</p>
  <h3 style={{marginTop:'8px'}}>DSP Mastery vs a typical AI course</h3>
  <div className="tscroll" tabIndex={0} role="region" aria-label="Scrollable comparison: a typical AI course and DSP Mastery" style={{marginBottom:'36px'}}>
    <table className="cmp">
      <thead><tr><th scope="col"><span style={{position:'absolute',left:'-9999px'}}>What you compare</span></th><th scope="col">A typical AI course</th><th scope="col">DSP Mastery</th></tr></thead>
      <tbody>
        <tr><th scope="row">What you leave with</th><td>Lessons and notes</td><td>A working AI Branding System plus a live AI agent</td></tr>
        <tr><th scope="row">Coding</th><td>Often starts with Python</td><td>No coding needed</td></tr>
        <tr><th scope="row">Time to a result</th><td>Often months</td><td>AI Brain working in 30 days</td></tr>
        <tr><th scope="row">Help</th><td>Varies</td><td>A supervisor for 30 days, Sardar on WhatsApp, weekend live debugging</td></tr>
        <tr><th scope="row">Selling</th><td>Rarely covered</td><td>Modules 15 and 16, plus the agency starter kit</td></tr>
      </tbody>
    </table>
  </div>
  <h3>Against the other options a beginner finds</h3>
  <div className="tscroll">
    <table className="cmp">
      <thead><tr><th scope="col"></th><th scope="col">DSP AI Agent Mastery</th><th scope="col">Udemy / Coursera courses</th><th scope="col">University certificate</th><th scope="col">Free open-source (Microsoft, Hugging Face)</th><th scope="col">YouTube</th></tr></thead>
      <tbody>
        <tr><th scope="row">AI Brain + {N} ready AI Employees</th><td>Yes — included</td><td>No</td><td>No</td><td>No</td><td>No</td></tr>
        <tr><th scope="row">Built for non-coders</th><td>Yes — Claude Code writes the code</td><td>Mixed</td><td>Usually assumes Python</td><td>Developer-first</td><td>Mixed</td></tr>
        <tr><th scope="row">One complete project to a live URL</th><td>Yes — a guided agent build, multi-tenant</td><td>Rarely</td><td>Sometimes</td><td>Notebooks, not deployed</td><td>No</td></tr>
        <tr><th scope="row">Teaches selling agents to clients</th><td>Yes — Phase 4 plus the Client Acquisition Kit</td><td>No</td><td>No</td><td>No</td><td>No</td></tr>
        <tr><th scope="row">Language</th><td>Urdu + English lectures, English materials</td><td>English</td><td>English</td><td>English</td><td>Varies</td></tr>
        <tr><th scope="row">Human support</th><td>30 days supervised support in the DSP group, weekend live debug sessions</td><td>Q&amp;A board</td><td>Cohort TA</td><td>Community forum</td><td>None</td></tr>
        <tr><th scope="row">Certificates</th><td>DSP verifiable certificate + 3 Anthropic badges</td><td>Platform certificate</td><td>University credential</td><td>Varies — Hugging Face issues a certificate</td><td>None</td></tr>
        <tr><th scope="row">Pay from Pakistan</th><td>Bank transfer, JazzCash, Easypaisa</td><td>Card</td><td>Card</td><td>Free</td><td>Free</td></tr>
        <tr><th scope="row">Price</th><td>{mastery.priceDisplay} once</td><td>Paid</td><td>Paid</td><td>Free</td><td>Free</td></tr>
      </tbody>
    </table>
  </div>
  <p className="md" style={{marginTop:'22px',color:'var(--muted)',maxWidth:'780px'}}>One more option that no longer exists: <Link className="il" href="/academy/bootcamp">the DSP Agentic Lab bootcamp</Link>, the live seven-day cohort these lectures were recorded in, closed in August 2026 after six batches. Mastery is its self-paced successor — same curriculum, start any day.</p>
</div></section>

{/* PAKISTAN / URDU — the moat */}
<section id="urdu"><div className="wrap">
  <div className="eyebrow">Pakistan · Urdu</div>
  <h2>Can I learn to build AI agents from Pakistan, in Urdu?</h2>
  <p className="answer">Yes. As far as we know this is the only AI agent course for beginners taught in an Urdu–English mix, priced at {mastery.priceDisplay}, and payable by bank transfer, JazzCash or Easypaisa. Lectures were recorded in DSP&apos;s live cohorts, taught from Islamabad; templates and slides are in English so your work is client-ready anywhere. DSP has taught students in the UK, UAE, USA, Canada and Pakistan this way.</p>
  <p className="urdu" lang="ur" dir="rtl">یہ کورس ان لوگوں کے لیے ہے جو روز AI استعمال کرتے ہیں مگر خود AI ایجنٹ بنانا نہیں جانتے۔ آپ کو اپنا AI Brain اور 18 AI ایمپلائیز ملتے ہیں، سولہ ماڈیولز اردو اور انگریزی میں، اور پہلے 30 دن ایک سپروائزر ہر قدم پر آپ کے ساتھ ہوتا ہے۔ کہیں پھنس جائیں تو سردار غفار واٹس ایپ پر آپ کے پروجیکٹ کی ڈیبگنگ میں مدد کرتے ہیں۔ فیس صرف 30,000 روپے، لائف ٹائم رسائی۔</p>
  <p className="md" style={{marginTop:'18px',color:'var(--muted)',maxWidth:'780px'}}>Pay in PKR at the bank details on the enrol page, upload the screenshot, and your sign-in link arrives once it is verified — usually within a few hours. Study at 6 am in Dubai or midnight in Manchester; nothing is live-only. How the Urdu–English teaching works, module by module: <Link className="il" href="/ai-agent-course-in-urdu">AI Agent Course in Urdu</Link>. Joining from the Gulf, the UK or North America: <Link className="il" href="/ai-course-for-overseas-pakistanis">the guide for overseas Pakistanis</Link>.</p>
</div></section>

{/* FREE LESSONS — six blog posts that preview a module each */}
<section id="lessons" style={{paddingTop:'0'}}><div className="wrap">
  <div className="eyebrow">Free lessons before you enrol</div>
  <h2>Read six free lessons first.</h2>
  <p className="lead">Each post below is the idea behind one module, written for a complete beginner. If they make sense, the course will too.</p>
  <div className="lessons">
    {FREE_LESSONS.map((l) => (
      <Link key={l.slug} href={`/blog/${l.slug}`}><small>{l.module}</small>{l.post!.title}</Link>
    ))}
  </div>
</div></section>

<section id="faq"><div className="wrap">
  <div className="eyebrow">Questions</div>
  <h2>AI agent course FAQ</h2>
  <p className="lead" style={{marginBottom:'28px'}}>Before you ask.</p>
  <div className="faq" style={{maxWidth:'820px'}}>
    <details><summary>What does the AI Branding System cover?</summary><p>All 15 steps a branding agency delivers, from mission and logo to company profile, website, AI search, PR and reviews. Then 3 employees help turn the brand into clients. See /ai-brain#steps.</p></details>
    <details><summary>What is the difference between the AI Branding System and the course?</summary><p>The system is your AI Brain and 18 AI Employees, ready to work for your brand. The course is 16 modules that teach you to build AI agents yourself, from zero to live. You get both.</p></details>
    <details><summary>When do I get the AI Brain?</summary><p>As soon as you finish Module 1. Then your supervisor sets it up with you over 30 days. The rest of the course runs alongside, at your own pace.</p></details>
    <details><summary>Do I need coding?</summary><p>No. The course is built for non-coders and taught in Urdu.</p></details>
    <details><summary>Can I get a refund?</summary><p>Yes, during Module 1, before you download the AI Brain.</p></details>
    <details><summary>Can I use it for clients?</summary><p>Yes. Module 15 and the agency starter kit show you how to sell the same services to businesses.</p></details>
    <details><summary>Will it get me sales or followers?</summary><p>It does the work and shows you the numbers. No one can honestly guarantee sales, followers or rankings, and we don&apos;t.</p></details>
    <details><summary>How long do I have access?</summary><p>Lifetime access to the modules. The supervisor is with you for the first 30 days.</p></details>
    <details><summary>I live outside Pakistan. Can I join?</summary><p>Yes. Training is online, and most DSP students are overseas.</p></details>
    <details><summary>What is the AI Brain, and what are the 18 AI Employees?</summary><p>The AI Brain is one place that holds who you are, how you work and your business details. You add it to Claude once and every chat starts where the last one stopped. 18 AI Employees come with it: four to get clients, ten for marketing and brand, and four to run the business. You say the name and give the task. It is included in the fee.</p></details>
    <details><summary>I have never coded. Can I really do this?</summary><p>Yes. That is the audience this was built for. You describe what you want and Claude Code writes the code. Your job is to plan, direct, test and ship — which is what the program teaches. If you can write a clear WhatsApp message, you can write a Job Description.</p></details>
    <details><summary>How much time does it take?</summary><p>About an hour a day for 30 days, or four sessions a week for eight weeks. Each module is one to three lectures plus a build. Lifetime access means you can go slower — the only thing that doesn&apos;t work is stopping.</p></details>
    <details><summary>Windows or Mac?</summary><p>Both. Setup guides for each are in Module 3, including the fixes for the common Windows issues we&apos;ve solved across {entity.studentsEnrolled} students.</p></details>
    <details><summary>Is PKR 30,000 really all I pay?</summary><p>PKR 30,000 covers the entire program, lifetime. You will need a Claude account to build with during the modules — Module 3 walks you through setup and the free-tier route, and a paid Claude plan is optional if you choose to upgrade. GitHub and Vercel are free for what this program uses. No other purchase is required to finish.</p></details>
    <details><summary>What does &quot;one month of supervised support&quot; mean?</summary><p>For your first 30 days you have a personal supervisor, and you&apos;re in the DSP group where questions are answered within one working day. On top of that there&apos;s a live session every weekend — bring your build, we debug your errors on the call, and every session is recorded.</p></details>
    <details><summary>What if I get stuck at midnight?</summary><p>Post the error in the DSP group — questions are answered within one working day — and bring the build to the weekend live session, where we debug it with you on the call. Every lesson also ships with its slides and the Resource Vault prompts, so you can retry the step with the exact prompt the lecture used.</p></details>
    <details><summary>Is it in Urdu or English?</summary><p>Lectures are taught in an Urdu–English mix, the way DSP teaches live. All templates, slides and downloads are in English.</p></details>
    <details><summary>Can I pay from Pakistan?</summary><p>Yes — bank transfer, JazzCash or Easypaisa. Go to the enrol page, send the payment, upload the screenshot with your email, and we send your sign-in link once it&apos;s verified — usually within a few hours.</p></details>
    <details><summary>Do I get a recognised certificate?</summary><p>Two kinds. The DSP Master certificate has a public verification page showing the live agent you built — that is proof of work, not attendance. Separately, Module 3 walks you through Claude Academy, the free training run by Anthropic — the US company that builds Claude — so you finish holding three of their course completion badges with your name on them — Claude 101, Claude Code 101 and Introduction to Claude Cowork. Those are issued by Anthropic, not by DSP. Neither is a university accreditation; what employers and clients actually check is the working agent behind the link.</p></details>
    <details><summary>Is this the right AI agent course for beginners, or should I start with Python?</summary><p>You don&apos;t need Python. Module 4 (Vibe Coding) teaches you to direct Claude Code: you plan a feature, describe it, read and test the code it writes, commit, and move to the next one. You learn to read code long before you ever write it by hand — and most students never need to.</p></details>
    <details><summary>Which tools does the course use?</summary><p>Claude, Claude Code, ChatGPT and Gemini (set up in Module 3), GitHub and Vercel (Modules 6 and 13), MCP servers (Module 10) and a vector store for RAG (Module 9). Everything runs on a free tier; the only paid upgrade anyone chooses is a Claude plan.</p></details>
    <details><summary>How is this different from the DSP live bootcamp?</summary><p>Same curriculum, same guided build. The DSP Agentic Lab bootcamp was the live, cohort-based version and closed in August 2026 after six batches; these lectures were recorded in those cohorts. Mastery is the self-paced version: recorded lectures you start any day, plus one month of supervised support, the DSP group and a live weekend session.</p></details>
    <details><summary>Can I build an agent for my own business?</summary><p>Yes. The course has one guided practice build — every module adds one capability to it so you are never guessing what to do next. Your capstone is your own agent for your own use case, built with the same method, and it is reviewed by the DSP team before the certificate is issued.</p></details>
    <details><summary>What jobs or income can this lead to?</summary><p>Three routes we see most: freelance agent builds for local businesses, monthly automation retainers, or an AI Employee running inside your own business. Phase 4 includes the discovery sheet, pricing calculator, proposal and contract templates DSP uses with its own clients. Results depend on the work you put in; nothing here is a promise of income.</p></details>
    <details><summary>Can I learn to build AI agents without knowing English well?</summary><p>Yes. The lectures explain everything in Urdu; only the tool names, prompts and code are in English, and the course gives you those as copy-paste templates. If you can read a WhatsApp message in English, you can follow this course.</p></details>
    <details><summary>Do I need a powerful laptop?</summary><p>No. Any Windows or Mac machine from roughly the last six years with 8 GB of RAM is enough. Claude Code runs in a terminal, the model runs in Anthropic&apos;s cloud, and your agent is hosted on Vercel — the heavy work never happens on your machine.</p></details>
  </div>
</div></section>

<section className="final" id="checkout"><div className="wrap">
  <div className="eyebrow" style={{justifyContent:'center'}}>Start today</div>
  <h2>Your AI Brain is waiting.</h2>
  <p className="lead">{mastery.priceDisplay}, once. Your AI Brain, {N} AI Employees, 16 modules, a supervisor for 30 days and Sardar on WhatsApp when you are stuck.</p>
  <div className="cta-row" style={{justifyContent:'center'}}>
    <EnrolButton location="final" />
    <ZaraButton location="final" />
  </div>
  <address style={{marginTop:'20px',fontFamily:'var(--mono)',fontSize:'12px',color:'var(--muted)',fontStyle:'normal'}}>digitalservicesprogram.com · {site.whatsappDisplay} · {site.addressLine}</address>
</div></section>



<footer><div className="wrap">
  <span>© 2026 <Link href="/">Digital Services Program</Link> · Sardar Group of Companies</span>
  <span>Privacy · Terms · Refund policy</span>
</div></footer>

<div className="sticky" id="sticky"><div className="wrap">
  <div className="l"><b>DSP AI Agent Mastery</b> <span>· {mastery.priceDisplay} one-time · Module 1 money-back guarantee</span></div>
  <div className="nav-cta"><EnrolButton location="sticky" small /></div>
</div></div>

<div id="free" hidden></div>
      <MasteryClient />
    </div>
    </>
  )
}
