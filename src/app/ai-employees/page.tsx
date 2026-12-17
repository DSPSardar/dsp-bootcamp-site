// src/app/ai-employees/page.tsx — the 18 AI Employees and the AI Brain.
//
// Repositioned 9 Dec 2026 by owner instruction: this page presents ONE thing,
// the AI Brain with its AI Employees. Since the AI Branding System launch
// there is NO price on this page: every main button reads "Get all 18" and
// goes to /mastery, where the price lives. It wears the /mastery visual shell
// (dark navy, white, one terracotta accent): ../mastery/mastery.css is
// imported read-only, and page-only rules live in ./ai-employees.css.
//
// Copy: WEBSITE-CONTENT.md section 3 (hero, cards, "Why they work together",
// the WhatsApp agents pointer, final action). Each card's job line is the
// exact line from section 2; each example request is from section 3. The team
// names and employee names come from src/content/mastery/ai-brain.json, the
// same file the student dashboard reads.
import { DAILY_EMPLOYEES, TwoPaths, WorkingDay } from '@/components/site/OneSystem'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import brain from '@/content/mastery/ai-brain.json'
import { ORGANIZATION_ID, breadcrumbLd as breadcrumbLd_build, faqPageLd } from '@/lib/schema'
import { bunnyConfigured, welcomeEmbedPath } from '@/lib/mastery/bunny'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import TrackedLink from '@/components/site/TrackedLink'
import LazyEmbed from '@/components/site/LazyEmbed'
import MasteryClient from '@/app/mastery/MasteryClient'
import { COURSE_ID } from '@/app/mastery/schema'
import { agency, distribution, founder, mastery, site } from '@/config/site'
import { PAGE_LAST_MODIFIED } from './seo'
import '@/app/site.css'
import '@/app/mastery/mastery.css'
import './ai-employees.css'
import { ogImage } from '@/lib/og'

// Search title and description: WEBSITE-CONTENT.md section 6.
const TITLE = '18 AI Employees for Branding, Marketing and Sales'
const DESCRIPTION =
  'Meet the 18 AI Employees: brand strategy, design, content, video, SEO and AI search, PR, outreach, proposals and support.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/ai-employees' },
  openGraph: {
    type: 'website',
    url: '/ai-employees',
    siteName: site.name,
    title: TITLE,
    description: DESCRIPTION,
    // Per-page share card drawn by /og (src/lib/og.ts); the old AI Brain
    // image (/mastery/og-mastery-ai-brain.jpg) says 12 and stays unused.
    images: [ogImage(TITLE, '/ai-employees')],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImage(TITLE, '/ai-employees').url] },
}

// Each employee's job line (WEBSITE-CONTENT.md 2, "The 18 AI Employees") and
// one example request (WEBSITE-CONTENT.md 3, "The team"), keyed by the name in
// ai-brain.json. A name with no entry here stops the build (see TEAMS).
const DETAIL: Record<string, { job: string; say: string }> = {
  'Outreach Expert': { job: 'finds the right prospects and drafts the first message.', say: 'Find 20 restaurants in my city and draft a first message.' },
  'Competitor Analyst': { job: 'studies your competitors and shows the gap you can win.', say: 'Study my top three competitors and show me the gap.' },
  'Proposal Writer': { job: 'turns a call into a clear proposal with a price.', say: 'Turn my call notes into a proposal with a price.' },
  'Follow-up Manager': { job: 'tracks every lead and drafts the next message, so nobody is forgotten.', say: "Who haven't I replied to this week?" },
  'Brand Strategist': { job: 'sets your mission, values, positioning, story and names, and checks every quarter that the brand still matches.', say: 'Write my mission, values and positioning.' },
  'Content Creator': { job: 'posts, scripts, captions and emails in your voice.', say: "Write this week's five posts in my voice." },
  'Social Growth Strategist': { job: 'what to post, when, and why.', say: 'What should I post this month, and when?' },
  'YouTube Growth Strategist': { job: 'video ideas, titles, descriptions and thumbnails.', say: 'Give me a title and thumbnail idea for this video.' },
  'Ads Reviewer': { job: 'reads your ad results and says what to stop, keep and test.', say: 'Read my ad results and tell me what to stop.' },
  'SEO & AI Search Specialist': { job: 'helps you get found on Google, Google Maps, and in answers from ChatGPT, Gemini and Perplexity, and runs your Presence in AI loop every week.', say: 'How do I show up when people ask ChatGPT about my service?' },
  'PR & Reputation Manager': { job: 'replies to reviews, writes press releases, tracks what people say about you, and drafts crisis replies.', say: "Reply to this week's Google reviews." },
  'Brand Designer': { job: 'your logo, colours and brand rules, kept in one place.', say: 'Set my colours, fonts and logo rules.' },
  'Poster Designer': { job: 'clean, on-brand posters and social graphics.', say: 'Make a clean poster for my new offer.' },
  'Video Editor': { job: 'turns raw recordings into clean videos and short clips.', say: 'Cut this recording into three short clips.' },
  'Personal Assistant': { job: 'plans your day and prepares you for meetings.', say: 'Plan my day and prepare me for my 3 pm meeting.' },
  'Customer Support': { job: 'drafts replies to questions and complaints.', say: 'Draft a reply to this complaint.' },
  'Website Builder': { job: 'plans, writes and builds your website, page by page.', say: 'Plan and write my website, page by page.' },
  'Presentation Designer': { job: 'turns notes into a clear slide deck.', say: 'Turn these notes into a 10-slide deck.' },
}
// The job lines are written to follow the name ("Outreach Expert: finds…").
// On a card the line stands alone, so its first letter is capitalised.
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

const TEAMS = brain.teams.map((t) => ({
  name: t.name,
  members: t.employees.map((name) => {
    const d = DETAIL[name]
    // Never ship a card with no job line: a renamed or added employee in
    // ai-brain.json must get its entry above in the same change.
    if (!d) throw new Error(`/ai-employees: no DETAIL entry for AI Employee "${name}"`)
    return { name, ...d }
  }),
}))
const EMPLOYEES = TEAMS.flatMap((t) => t.members)
// Running number 01–18 across the three teams.
const NUM = new Map(EMPLOYEES.map((e, i) => [e.name, String(i + 1).padStart(2, '0')]))
// The count is derived, never typed: the page cannot claim a number the
// AI Brain does not contain.
const COUNT = EMPLOYEES.length

// The direct answer. First body text on the page, and reused verbatim as the
// WebPage description — one string, never reworded per surface.
const ANSWER =
  `The ${COUNT} AI Employees are ready-made AI workers that come inside your AI Brain: ${TEAMS.map((t) => `${t.members.length} ${t.name === 'Get clients' ? 'to get clients' : t.name === 'Run the business' ? 'to run the business' : `for ${t.name.toLowerCase()}`}`).join(', ').replace(/, ([^,]*)$/, ', and $1')}. The AI Brain holds who you are, how you work and your business details. You add it to Claude once, say an employee’s name and give the task, and it works as someone who already knows your business. They are included in ${mastery.name}, taught in Urdu and English by Sardar Ghaffar.`

// "Talk to Zara": the same label, colour and WhatsApp line as the header.
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`

function MainButton({ location, small = false }: { location: string; small?: boolean }) {
  return (
    <TrackedLink className={`btn btn-gold${small ? ' btn-sm' : ''}`} href="/mastery" event="academy_cta_click" params={{ cta: `aiemp_${location}` }}>
      Get all {COUNT}
    </TrackedLink>
  )
}
function ZaraButton({ location }: { location: string }) {
  return (
    <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={ZARA_HREF} event="whatsapp_cta_click" params={{ cta: `aiemp_${location}_zara` }}>
      Talk to Zara
    </TrackedLink>
  )
}

const breadcrumbLd = breadcrumbLd_build([{ name: `${COUNT} AI Employees`, path: '/ai-employees' }])

// WebPage node. `about` points at the Course node /mastery already publishes,
// by @id, so this page describes that product instead of declaring a second
// one. The employees are an ItemList — names and job lines, no prices.
const webPageLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${site.url}/ai-employees#webpage`,
  url: `${site.url}/ai-employees`,
  name: TITLE,
  description: ANSWER,
  inLanguage: 'en',
  dateModified: PAGE_LAST_MODIFIED,
  publisher: { '@id': ORGANIZATION_ID },
  about: { '@id': COURSE_ID },
  mainEntity: {
    '@type': 'ItemList',
    name: `The ${COUNT} AI Employees in the DSP AI Brain`,
    numberOfItems: COUNT,
    itemListElement: EMPLOYEES.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: e.name,
      description: cap(e.job),
    })),
  },
}

// One array feeds both the visible <details> list and the FAQPage node.
const faqs = [
  {
    q: `What are the ${COUNT} AI Employees?`,
    a: `${COUNT} ready-made AI workers in three teams. ${TEAMS.map((t) => `${t.name}: ${t.members.map((m) => m.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`).join(' ')} Each one is a single file in your AI Brain.`,
  },
  {
    q: 'What is the AI Brain?',
    a: `It holds who you are, how you work and your business details. You add it to Claude once, and every chat starts where the last one stopped. All ${COUNT} AI Employees arrive inside your AI Brain, so there is nothing to install one by one.`,
  },
  {
    q: 'How do I give an AI Employee a task?',
    a: 'Say its name and what you want. For example: “Proposal Writer, here are my call notes. Make a proposal.” Claude opens that employee’s file, reads your business details from the AI Brain, and works the way the file says.',
  },
  {
    q: 'Do I need to know coding?',
    a: 'No. You download your AI Brain, add it to Claude and paste one prompt. Claude then interviews you and fills in your details for you. The install video shows every click.',
  },
  {
    q: 'Will an AI Employee send messages or spend money without asking me?',
    a: 'No. Every employee shows you a draft and waits for your yes before anything is sent, posted or spent. You stay in charge of every message that leaves your business.',
  },
  {
    q: 'What do I need to use them?',
    a: 'A computer and a Claude account. Some employees work better with one more thing: the Outreach Expert and Competitor Analyst use web search, the Ads Reviewer needs your ads report, and the Personal Assistant can connect to your email and calendar or work from what you paste in.',
  },
  {
    q: 'Can I add my own AI Employees?',
    a: `Yes. Your AI Brain includes an employee template. You copy it, write the job in one line, and you have a new employee that reads the same AI Brain as the other ${COUNT}.`,
  },
  {
    q: 'Does it work in Urdu?',
    a: 'Yes. The lessons are taught in Urdu and English, and the setup asks its questions in the language you answer in. Your employees write in the language and tone you set in your preferences.',
  },
  {
    q: 'Is my business information safe?',
    a: 'The AI Brain stays on your own computer, and it belongs to you. One rule we teach from day one: never save passwords, card numbers or ID numbers in it.',
  },
  {
    q: 'Can I get a refund?',
    a: mastery.refundPolicy,
  },
]

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function AiEmployeesPage() {
  const welcomeSrc = bunnyConfigured ? welcomeEmbedPath : null
  // DSP's own published figures (config `distribution`), never typed here.
  const proof = distribution.filter((d) => ['attention', 'revenue'].includes(d.id))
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
  <a className="logo" href="#top">DSP <span>·</span> {COUNT} AI Employees</a>
  <div className="navlinks">
    <a href="#team">The {COUNT}</a><a href="#together">Why together</a><a href="#brain">AI Brain</a><a href="#how">How it works</a><a href="#support">Support</a><a href="#included">What you get</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta"><MainButton location="nav" small /></div>
</div></nav>

{/* 1 · HERO */}
<header className="hero page-first"><div className="wrap">
  <div>
    <div className="eyebrow">YOUR AI TEAM</div>
    <h1><em>{COUNT} AI Employees</em>. One <em>AI Brain</em>. Ready to work for your brand.</h1>
    <p className="lead">Each one does one job well, reads your AI Brain first, and asks for your yes before anything goes out.</p>
    <TwoPaths theme="dark" />
    <ul className="pillars">
      <li><b>1</b><span>AI Brain</span></li>
      <li><b>{COUNT}</b><span>AI Employees</span></li>
      <li><b>{TEAMS.length}</b><span>Teams</span></li>
      <li><b>30</b><span>Days with a supervisor</span></li>
    </ul>
    <div className="cta-row">
      <MainButton location="hero" />
    </div>
    <p className="byline">Built and taught by <Link href={founder.path}>{founder.name}</Link> · Studied agentic AI at Harvard University · Google-verified AI Agentic Trainer · Anthropic-verified educator · Last updated {fmtDate(PAGE_LAST_MODIFIED)}</p>
  </div>
  <div className="hero-video" id="welcome">
    {welcomeSrc ? (
      <LazyEmbed
        src={welcomeSrc}
        title="Build your AI Brain and AI Employees with DSP AI Agent Mastery"
        caption="Watch Sardar show the AI Brain and the AI Employees, live"
        poster={mastery.welcomePoster ?? undefined}
        load="click"
        style={{borderRadius:'20px',border:'1px solid var(--line)'}}
      />
    ) : (
      <Image src="/mastery/welcome-poster-one-person-18.jpg" alt="The AI Brain and the AI Employees" width={1280} height={720} sizes="(max-width: 900px) 100vw, 520px" style={{width:'100%',height:'auto',borderRadius:'20px',border:'1px solid var(--line)'}} />
    )}
    {/* The video (00-W09) names 18 AI Employees, matching the pack. */}
    <p className="hero-video-note">Nine minutes: your AI Brain, the 18 AI Employees, and a tour of the four-part course inside the student dashboard.</p>
  </div>
</div>
<div className="wrap proofwrap">
  <ul className="proofbar">
    <li className="hl"><b>Harvard University</b><span>where Sardar studied agentic AI</span></li>
    <li><b>Since 2002</b><span>24 years teaching in London, the UAE and Pakistan</span></li>
    <li><b>Thousands</b><span>of students taught, in person and online</span></li>
    {proof.map((p) => (<li key={p.id}><b>{p.display}</b><span>{p.metric}</span></li>))}
  </ul>
</div></header>

{/* ANSWER-FIRST DEFINITION — the same string as the WebPage description */}
<section id="what" className="tight"><div className="wrap">
  <div className="samesys-box">
    <div className="eyebrow">In one paragraph</div>
    <h2>What are the {COUNT} AI Employees?</h2>
    <p className="answer">{ANSWER}</p>
    <ul className="samesys-points">
      {TEAMS.map((t) => (<li key={t.name}><b>{t.name}</b><span>{t.members.map((m) => m.name).join(' · ')}</span></li>))}
    </ul>
  </div>
</div></section>

{/* THE TEAM (WEBSITE-CONTENT.md 3): one card per employee — name, team,
    one-line job, one example request */}
<section id="team"><div className="wrap">
  <h2>The team</h2>
  {TEAMS.map((t, ti) => (
    <div className="teamblock" key={t.name}>
      <div className="teamhead">
        <span className="star-tag">Team {ti + 1} of {TEAMS.length}</span>
        <h3>{t.name}</h3>
      </div>
      <div className="emps">
        {t.members.map((e) => (
          <article className="emp" key={e.name}>
            <div className="emp-top">
              <span className="emp-num" aria-hidden="true">{NUM.get(e.name)}</span>
              <h4>{e.name}</h4>
              {DAILY_EMPLOYEES.has(e.name) && <span className="emp-daily">Daily</span>}
            </div>
            <p className="emp-job">{cap(e.job)}</p>
            <p className="emp-say"><b>Example request</b>&ldquo;{e.say}&rdquo;</p>
          </article>
        ))}
      </div>
    </div>
  ))}
</div></section>

{/* WHY THEY WORK TOGETHER */}
<section id="together" className="tight"><div className="wrap">
  <div className="samesys-box">
    <h2>Why they work together</h2>
    <p className="answer">All {COUNT} read the same AI Brain, so they all know your business, your voice and your brand. A post, a poster and a proposal made on different days still sound like one company.</p>
  </div>
</div></section>

{/* THE WHATSAPP AGENTS ARE A DIFFERENT SERVICE */}
<section className="tight"><div className="wrap">
  <h2>Want an AI Employee that talks to your customers on WhatsApp?</h2>
  <p className="answer">That is a different service. Zara, Adam, Maya and Emma are done-for-you WhatsApp agents for businesses.</p>
  <p style={{ marginTop: '16px' }}><Link className="paylink" href="/pricing">See WhatsApp AI Employees →</Link></p>
</div></section>

{/* THE AI BRAIN (kept from the live page) */}
<section id="brain"><div className="wrap">
  <div className="eyebrow">The AI Brain</div>
  <h2>What is the AI Brain, and why do the employees need it?</h2>
  <p className="answer">Every new chat with ChatGPT, Claude, Grok or Gemini starts from zero, so you explain your business again and again. The AI Brain fixes that. It holds your context, your employees, your projects and your skills. You add it to Claude once, and every chat starts where the last one stopped.</p>
  <div className="stars">
    <div className="star star-brain">
      <span className="star-tag">One AI Brain · one download</span>
      <h3>One <em>AI Brain</em>. <em>{COUNT} AI Employees</em> inside it.</h3>
      <p>Nothing to install one by one. The whole team arrives with your AI Brain, ready the day you install it.</p>
      <div className="teams four">
        <div className="team"><b>Context</b><p>Who you are, how you like things done, and your business. Claude fills these in for you.</p></div>
        <div className="team"><b>Employees</b><p>One file per AI Employee, plus a template to make more.</p></div>
        <div className="team"><b>Projects</b><p>A brief and a handoff note per project, so work continues where it stopped.</p></div>
        <div className="team"><b>Skills</b><p>Setup, weekly maintenance and project handoff, run by name.</p></div>
      </div>
    </div>
  </div>
</div></section>

{/* 4 · HOW IT WORKS */}
<section id="how"><div className="wrap">
  <div className="eyebrow">How it works</div>
  <div className="demo">
    <div>
      <h2>How do I start using my {COUNT} AI Employees?</h2>
      <p className="answer">Three steps, shown live in one install video. Download your AI Brain from your student dashboard, add it to Claude and paste one prompt, then call an employee by name and give it a task.</p>
      <ul className="milestones">
        <li><span className="mnum">Step 1</span><div><b>Download your AI Brain</b><span>One download from your dashboard. All {COUNT} AI Employees come inside it.</span></div></li>
        <li><span className="mnum">Step 2</span><div><b>Add it to Claude</b><span>Paste one prompt. Claude interviews you, one question at a time, and fills in your business details.</span></div></li>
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
</div></section>

{/* 5 · SAME SYSTEM */}
<WorkingDay />

<section id="same-system" className="tight"><div className="wrap">
  <div className="samesys-box">
    <div className="eyebrow">Not a classroom exercise</div>
    <h2>You get the system we run DSP on.</h2>
    <p className="answer">The AI Brain and the {COUNT} AI Employees are the same setup Sardar Ghaffar uses every day to run Digital Services Program. You install the same AI Brain, the same employees and the same way of working, and DSP students are already using it in their own work.</p>
    <ul className="samesys-points">
      <li><b>Proven</b><span>It runs a real company every day, not a demo.</span></li>
      <li><b>Current</b><span>Built in December 2026 on Claude&apos;s newest features.</span></li>
      <li><b>Kept up to date</b><span>Every update is yours, with lifetime access.</span></li>
    </ul>
  </div>
</div></section>

{/* 6 · WITH AND WITHOUT */}
<section id="compare"><div className="wrap">
  <div className="eyebrow">Compared</div>
  <h2>How is this different from just using ChatGPT or Claude?</h2>
  <p className="answer">A plain chat forgets you when you close it. With an AI Brain, your business details, your team and your projects stay in one place, so each employee starts work already briefed. The chat tool is the same; what changes is that it now knows you.</p>
  <div className="tscroll" tabIndex={0} role="region" aria-label="Scrollable comparison table">
    <table className="cmp">
      <thead><tr><th scope="col"><span className="sr">What you compare</span></th><th scope="col">AI Brain + {COUNT} AI Employees</th><th scope="col">A plain AI chat</th></tr></thead>
      <tbody>
        <tr><th scope="row">A new chat</th><td>Starts where the last one stopped</td><td>Starts from zero</td></tr>
        <tr><th scope="row">Your business details</th><td>Saved once in your Brain, read every time</td><td>Typed again in every chat</td></tr>
        <tr><th scope="row">Who does the work</th><td>{COUNT} employees, each with one written job</td><td>One general assistant</td></tr>
        <tr><th scope="row">A project you paused</th><td>A handoff note brings it back</td><td>You explain it again</td></tr>
        <tr><th scope="row">When it gets something wrong</th><td>You correct it once and it is saved to the Brain</td><td>The same mistake can come back</td></tr>
      </tbody>
    </table>
  </div>
</div></section>

{/* 7 · SUPPORT */}
<section id="support"><div className="wrap">
  <div className="eyebrow">You are not alone</div>
  <h2>Who helps me set up my AI Employees?</h2>
  <p className="answer">Three layers of people, all included. A DSP supervisor stays with you for your first 30 days and teaches you step by step. When an error stops you, you send it on WhatsApp and Sardar Ghaffar helps you debug your own project. And every weekend there is a live session where you bring your build and it is fixed on the call.</p>
  <div className="grid3">
    <div className="card"><div className="k">30 days</div><h3>A supervisor on every step</h3><p>Not a chatbot and not a forum. A DSP supervisor checks your progress and keeps you moving.</p></div>
    <div className="card"><div className="k">On WhatsApp</div><h3>Sardar debugs your project</h3><p>Send the error. Sardar helps you fix it in your own project, so no error stops you.</p></div>
    <div className="card"><div className="k">Every weekend</div><h3>Live debugging session</h3><p>Bring your build to the live call. Every session is recorded, so you can watch other students&apos; fixes too.</p></div>
  </div>
</div></section>

{/* 8 · WHAT YOU GET — a plain list, no price on this page (WEBSITE-CONTENT 4.5).
    id="pricing" stays only as MasteryClient's hook for hiding the sticky bar. */}
<section id="included"><div className="wrap">
  <h2>What you get</h2>
  <div className="stack" id="pricing" style={{ gridTemplateColumns: '1fr' }}>
    <ul>
      <li className="hi"><span>AI Brain + {COUNT} AI Employees &mdash; one download, installed in one video</span><span>included</span></li>
      <li className="hi"><span>AI Brain lessons: your AI Brain with 18 AI Employees, install it live, your first week running your business, and the job interview with an AI Brain</span><span>{brain.lessons.length} lessons</span></li>
      <li><span>{mastery.shortName}: {mastery.lectureHours} hours of lectures across {mastery.modules} modules</span><span>{mastery.modules} modules</span></li>
      <li className="hi"><span>One month of supervised support &mdash; a personal supervisor on every step</span><span>30 days</span></li>
      <li className="hi"><span>WhatsApp debugging &mdash; send your error, Sardar helps you fix your project</span><span>WhatsApp</span></li>
      <li className="hi"><span>Live weekend session &mdash; bring your build, we debug it on the call, recorded</span><span>every weekend</span></li>
      <li><span>DSP Master certificate with a verifiable URL, plus three Claude Academy badges</span><span>on completion</span></li>
      <li><span>Lifetime access and every future update to the AI Brain</span><span>lifetime</span></li>
    </ul>
  </div>
  <div className="cta-row" style={{justifyContent:'center',marginTop:'32px'}}>
    <MainButton location="offer" />
    <ZaraButton location="offer" />
  </div>
  <p className="paynote" style={{textAlign:'center'}}>See the full {mastery.modules}-module program and the price on the Mastery page.</p>
</div></section>

{/* 9 · WHO BUILT IT */}
<section><div className="wrap">
  <div className="who">
    <div className="portrait"><Image src={founder.image} alt={`${founder.name}, founder and lead instructor, Digital Services Program`} width={640} height={800} sizes="(max-width: 900px) 100vw, 420px" /></div>
    <div>
      <div className="eyebrow">Who built it</div>
      <h2>Who built the AI Brain and the {COUNT} AI Employees?</h2>
      <p className="answer">{founder.description}</p>
      <h3><Link href={founder.path}>{founder.name}</Link></h3>
      <p className="lead">He built the AI Brain for his own company first, and recorded the lessons himself. What you install is the setup he works from every day.</p>
      <div className="creds">
        <span>Founder, Digital Services Program</span><span>Agentic AI · Harvard University</span><Link href={founder.path}>Google-verified AI Agentic Trainer</Link><Link href={founder.path}>Anthropic (Claude)-verified educator</Link><span>Teaching since 2002</span>
      </div>
    </div>
  </div>
</div></section>

{/* 10 · FAQ */}
<section id="faq"><div className="wrap">
  <div className="eyebrow">Questions</div>
  <h2>{COUNT} AI Employees FAQ</h2>
  <p className="lead" style={{marginBottom:'28px'}}>Before you ask.</p>
  <div className="faq" style={{maxWidth:'820px'}}>
    {faqs.map((f) => (
      <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
    ))}
  </div>
</div></section>

{/* FINAL ACTION (WEBSITE-CONTENT.md 3) */}
<section className="final"><div className="wrap">
  <h2>Hire all {COUNT} for your brand.</h2>
  <p className="lead">They come with DSP AI Agent Mastery, set up in 30 days with a supervisor.</p>
  <div className="cta-row" style={{justifyContent:'center'}}>
    <MainButton location="final" />
  </div>
  <address style={{marginTop:'20px',fontFamily:'var(--mono)',fontSize:'12px',color:'var(--muted)',fontStyle:'normal'}}>digitalservicesprogram.com · {site.whatsappDisplay} · {site.addressLine}</address>
</div></section>

<div className="sticky" id="sticky"><div className="wrap">
  <div className="l"><b>AI Brain + {COUNT} AI Employees</b> <span>· Module 1 money-back guarantee</span></div>
  <div className="nav-cta"><MainButton location="sticky" small /></div>
</div></div>
      <MasteryClient />
    </div>
    <div className="dsp-site"><SiteFooter /></div>
    </>
  )
}
