// src/app/ai-employees/page.tsx — the 12 AI Employees and the AI Brain.
//
// Repositioned 9 Dec 2026 by owner instruction: this page is no longer the
// hub for hired WhatsApp and phone agents. It presents ONE thing — the AI
// Brain with its 12 AI Employees — at ONE price, the Mastery fee in rupees
// (`mastery.priceDisplay`). No WhatsApp-agent packages and no USD figures
// belong on this page. It wears the /mastery visual shell (dark navy, white,
// one terracotta accent): ../mastery/mastery.css is imported read-only, and
// page-only rules live in ./ai-employees.css under .page-aiemp.
//
// Every job line, "needs" line and example request below is taken from the
// employee files inside the AI Brain folder students download
// (src/content/mastery/downloads/DSP-AI-Brain.zip). The team names and the
// employee names come from src/content/mastery/ai-brain.json, the same file
// the student dashboard reads, so the two can never list different teams.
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
import { distribution, founder, mastery, site, waLink } from '@/config/site'
import { PAGE_LAST_MODIFIED } from './seo'
import '@/app/site.css'
import '@/app/mastery/mastery.css'
import './ai-employees.css'

const TITLE = '12 AI Employees and Your Own AI Brain | DSP'
const DESCRIPTION =
  'Twelve ready AI Employees that get clients, do your marketing and run the work, all working from one AI Brain that holds your business. Taught in Urdu and English by Sardar Ghaffar. No coding.'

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
    images: [{ url: '/mastery/og-mastery-ai-brain.jpg', width: 1200, height: 675, alt: 'Build your AI Brain and put 12 AI Employees to work' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/mastery/og-mastery-ai-brain.jpg'] },
}

// What each employee does, what it needs and how you ask it — keyed by the
// employee name in ai-brain.json. Wording follows the employee's own file in
// the AI Brain folder. A name with no entry here stops the build (see TEAMS).
const DETAIL: Record<string, { job: string; needs: string; say: string }> = {
  'Outreach Expert': {
    job: 'Finds businesses that fit your ideal customer and drafts a personal first message for each one.',
    needs: 'Web search',
    say: 'Outreach Expert, find 10 clinics in Lahore and draft a first message for each.',
  },
  'Competitor Analyst': {
    job: 'Studies your competitors’ offers, prices and marketing, and shows the gap you can win.',
    needs: 'Web search',
    say: 'Competitor Analyst, study my top 5 competitors and tell me where I can beat them.',
  },
  'Proposal Writer': {
    job: 'Turns your notes from a client conversation into a clear proposal with scope, timeline and price.',
    needs: 'Nothing extra',
    say: 'Proposal Writer, here are my call notes. Make a proposal.',
  },
  'Follow-up Manager': {
    job: 'Keeps track of every lead and drafts the next message so nobody is forgotten.',
    needs: 'A lead list',
    say: 'Follow-up Manager, who do I need to follow up with today?',
  },
  'Content Creator': {
    job: 'Writes posts, video scripts, captions and emails in your voice.',
    needs: 'Nothing extra',
    say: 'Content Creator, write 5 posts for this week.',
  },
  'Social Growth Strategist': {
    job: 'Decides what to post, where and when, based on what your numbers show is working.',
    needs: 'Your page numbers',
    say: 'Social Growth Strategist, here are last month’s numbers. What should I do next month?',
  },
  'YouTube Growth Strategist': {
    job: 'Plans videos people search for, and writes the titles, descriptions and thumbnail ideas that get them clicked.',
    needs: 'Your channel link',
    say: 'YouTube Growth Strategist, plan my next 8 videos.',
  },
  'Ads Reviewer': {
    job: 'Reads your ad results and tells you what to stop, what to keep and what to test next.',
    needs: 'Your ads report',
    say: 'Ads Reviewer, here is my report for the last 14 days. What should I change?',
  },
  'Personal Assistant': {
    job: 'Plans your day, sorts your inbox, prepares you for meetings and keeps your task list.',
    needs: 'Email and calendar, or paste them in',
    say: 'Personal Assistant, plan my day.',
  },
  'Customer Support': {
    job: 'Drafts clear, polite replies to customer questions and complaints, using your real policies.',
    needs: 'Your FAQs and policies',
    say: 'Customer Support, reply to this message.',
  },
  'Website Builder': {
    job: 'Plans a website that brings enquiries, writes every page, and builds it with you step by step.',
    needs: 'Nothing extra to plan and write',
    say: 'Website Builder, plan a website for my business.',
  },
  'Presentation Designer': {
    job: 'Turns your notes into a clear slide deck with one idea per slide.',
    needs: 'Nothing extra',
    say: 'Presentation Designer, make a 10-slide deck from these notes.',
  },
}

const TEAM_INTRO: Record<string, string> = {
  'Get clients': 'Find the right businesses, study the competition, send the proposal and never forget a lead.',
  Marketing: 'Content in your voice, a posting plan from your own numbers, YouTube and ads that are checked, not guessed.',
  'Run the business': 'Your day, your inbox, your customers, your website and your slides.',
}

const TEAMS = brain.teams.map((t) => ({
  name: t.name,
  intro: TEAM_INTRO[t.name] ?? '',
  members: t.employees.map((name) => {
    const d = DETAIL[name]
    // Never ship a card with no job line: a renamed or added employee in
    // ai-brain.json must get its entry above in the same change.
    if (!d) throw new Error(`/ai-employees: no DETAIL entry for AI Employee "${name}"`)
    return { name, ...d }
  }),
}))
const EMPLOYEES = TEAMS.flatMap((t) => t.members)
// Running number 01–12 across the three teams.
const NUM = new Map(EMPLOYEES.map((e, i) => [e.name, String(i + 1).padStart(2, '0')]))
// The count is derived, never typed: the page cannot claim a number the
// folder does not contain.
const COUNT = EMPLOYEES.length

// The direct answer. First body text on the page, and reused verbatim as the
// WebPage description — one string, never reworded per surface.
const ANSWER =
  `The ${COUNT} AI Employees are ready-made AI workers that come inside your AI Brain: four to get clients, four for marketing and four to run the business. The AI Brain is one folder that holds who you are, how you work and your business details. You add it to Claude once, say an employee’s name and give the task, and it works as someone who already knows your business. They are included in ${mastery.name}, taught in Urdu and English by Sardar Ghaffar.`

const WA_MSG = {
  nav: 'Hi DSP, I want the AI Brain and 12 AI Employees.',
  hero: 'Hi DSP, I want my AI Brain and 12 AI Employees.',
  team: 'Hi DSP, I want to put the 12 AI Employees to work in my business.',
  offer: "Hi DSP, I'm ready to enrol and get my AI Brain with 12 AI Employees.",
  final: 'Hi DSP, I have a question about the AI Brain and the 12 AI Employees.',
  sticky: 'Hi DSP, I want the AI Brain and 12 AI Employees.',
}

const breadcrumbLd = breadcrumbLd_build([{ name: '12 AI Employees', path: '/ai-employees' }])

// WebPage node. `about` points at the Course node /mastery already publishes,
// by @id, so this page describes that product instead of declaring a second
// one. The 12 employees are an ItemList — names and job lines, no prices.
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
      description: e.job,
    })),
  },
}

// One array feeds both the visible <details> list and the FAQPage node.
const faqs = [
  {
    q: `What are the ${COUNT} AI Employees?`,
    a: `Twelve ready-made AI workers in three teams. Get clients: Outreach Expert, Competitor Analyst, Proposal Writer and Follow-up Manager. Marketing: Content Creator, Social Growth Strategist, YouTube Growth Strategist and Ads Reviewer. Run the business: Personal Assistant, Customer Support, Website Builder and Presentation Designer. Each one is a single file in your AI Brain.`,
  },
  {
    q: 'What is the AI Brain?',
    a: 'One folder that holds who you are, how you work and your business details. You add it to Claude once, and every chat starts where the last one stopped. All 12 AI Employees arrive inside the same folder, so there is nothing to install one by one.',
  },
  {
    q: 'How do I give an AI Employee a task?',
    a: 'Say its name and what you want. For example: “Proposal Writer, here are my call notes. Make a proposal.” Claude opens that employee’s file, reads your business details from the AI Brain, and works the way the file says.',
  },
  {
    q: 'Do I need to know coding?',
    a: 'No. You download one folder, add it to Claude and paste one prompt. Claude then interviews you and fills in your details for you. The install video shows every click.',
  },
  {
    q: 'How much does it cost?',
    a: `${mastery.priceDisplay}, one time, with lifetime access. That is the fee for ${mastery.shortName}, and the AI Brain with all ${COUNT} AI Employees is included in it at no extra charge, together with the ${mastery.modules} modules, a supervisor for your first 30 days and WhatsApp debugging with Sardar Ghaffar.`,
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
    a: 'Yes. The folder includes an employee template. You copy it, write the job in one line, and you have a new employee that reads the same AI Brain as the other twelve.',
  },
  {
    q: 'Does it work in Urdu?',
    a: 'Yes. The lessons are taught in Urdu and English, and the setup asks its questions in the language you answer in. Your employees write in the language and tone you set in your preferences.',
  },
  {
    q: 'Is my business information safe?',
    a: 'The AI Brain is a folder on your own computer, and it belongs to you. One rule we teach from day one: never save passwords, card numbers or ID numbers in it.',
  },
  {
    q: 'Can I get a refund?',
    a: mastery.refundPolicy,
  },
]

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function AiEmployeesPage() {
  const enrolHref = mastery.checkoutUrl ?? '/mastery/enrol'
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
    <a href="#team">The {COUNT}</a><a href="#brain">AI Brain</a><a href="#how">How it works</a><a href="#support">Support</a><a href="#included">What you get</a><a href="#faq">FAQ</a>
  </div>
  <div className="nav-cta">
    <TrackedLink className="paylink" href={enrolHref} event="begin_enrol" params={{ cta: 'pay_direct', location: 'aiemp_nav' }}>Pay directly</TrackedLink>
    <TrackedLink className="btn btn-gold btn-sm" target="_blank" rel="noopener" href={waLink(WA_MSG.nav)} event="whatsapp_click" params={{ location: 'aiemp_nav' }}>Enrol now</TrackedLink>
  </div>
</div></nav>

{/* 1 · HERO */}
<header className="hero page-first"><div className="wrap">
  <div>
    <div className="eyebrow">Urdu + English · No coding · Lifetime access</div>
    <h1>Hire <em>{COUNT} AI Employees</em>. One <em>AI Brain</em> runs them all.</h1>
    <p className="hero-ur" lang="ur" dir="rtl">اپنا AI Brain بنائیں اور 12 AI ایمپلائیز سے کام لیں۔ اردو میں، بغیر کوڈنگ کے۔</p>
    <p className="lead">Twelve AI Employees that get clients, do your marketing and run the work. They all read one AI Brain that holds your business, so you never explain yourself twice. You say the name and give the task.</p>
    <ul className="pillars">
      <li><b>1</b><span>AI Brain</span></li>
      <li><b>{COUNT}</b><span>AI Employees</span></li>
      <li><b>{TEAMS.length}</b><span>Teams</span></li>
      <li><b>30</b><span>Days with a supervisor</span></li>
    </ul>
    <div className="cta-row">
      <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={waLink(WA_MSG.hero)} event="whatsapp_click" params={{ location: 'aiemp_hero' }}>Get my {COUNT} AI Employees</TrackedLink>
      <a className="btn btn-ghost" href="#team">Meet all {COUNT}</a>
    </div>
    <p className="paynote"><TrackedLink className="paylink" href={enrolHref} event="begin_enrol" params={{ cta: 'pay_direct', location: 'aiemp_hero' }}>Pay directly — bank transfer · JazzCash · Easypaisa</TrackedLink></p>
    <p className="byline">Built and taught by <Link href={founder.path}>{founder.name}</Link> · Studied agentic AI at Harvard University · Google-verified AI Agentic Trainer · Anthropic-verified educator · Last updated {fmtDate(PAGE_LAST_MODIFIED)}</p>
  </div>
  <div className="hero-video" id="welcome">
    {welcomeSrc ? (
      <LazyEmbed
        src={welcomeSrc}
        title={`Build your AI Brain and ${COUNT} AI Employees with DSP AI Agent Mastery`}
        caption="Watch Sardar show the AI Brain and the AI Employees, live"
        poster={mastery.welcomePoster ?? undefined}
        load="click"
        style={{borderRadius:'20px',border:'1px solid var(--line)'}}
      />
    ) : (
      <Image src="/mastery/welcome-poster-ai-brain.jpg" alt={`The AI Brain and ${COUNT} AI Employees`} width={1280} height={720} sizes="(max-width: 900px) 100vw, 520px" style={{width:'100%',height:'auto',borderRadius:'20px',border:'1px solid var(--line)'}} />
    )}
    <p className="hero-video-note">Sixteen minutes with Sardar: the AI Brain and the {COUNT} AI Employees, shown live.</p>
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

{/* 2 · THE 12, TEAM BY TEAM */}
<section id="team"><div className="wrap">
  <div className="eyebrow">The team · all {COUNT}</div>
  <h2>What does each of the {COUNT} AI Employees do?</h2>
  <p className="answer">Each employee has one job, written in one file. It reads your business details from the AI Brain before it starts, shows you a draft, and waits for your yes before anything is sent, posted or spent. Here is every one of them, with the exact words you say to put it to work.</p>
  {TEAMS.map((t, ti) => (
    <div className="teamblock" key={t.name}>
      <div className="teamhead">
        <span className="star-tag">Team {ti + 1} of {TEAMS.length}</span>
        <h3>{t.name}</h3>
        <p>{t.intro}</p>
      </div>
      <div className="emps">
        {t.members.map((e) => (
          <article className="emp" key={e.name}>
            <div className="emp-top">
              <span className="emp-num" aria-hidden="true">{NUM.get(e.name)}</span>
              <h4>{e.name}</h4>
            </div>
            <p className="emp-job">{e.job}</p>
            <p className="emp-say"><b>You say</b>&ldquo;{e.say}&rdquo;</p>
            <p className="emp-needs"><b>Needs</b>{e.needs}</p>
          </article>
        ))}
      </div>
    </div>
  ))}
  <div className="cta-row" style={{justifyContent:'center',marginTop:'40px'}}>
    <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={waLink(WA_MSG.team)} event="whatsapp_click" params={{ location: 'aiemp_team' }}>Put all {COUNT} to work</TrackedLink>
    <TrackedLink className="paylink" href={enrolHref} event="begin_enrol" params={{ cta: 'pay_direct', location: 'aiemp_team' }}>Pay directly</TrackedLink>
  </div>
</div></section>

{/* 3 · THE AI BRAIN */}
<section id="brain"><div className="wrap">
  <div className="eyebrow">The AI Brain</div>
  <h2>What is the AI Brain, and why do the employees need it?</h2>
  <p className="answer">Every new chat with ChatGPT, Claude, Grok or Gemini starts from zero, so you explain your business again and again. The AI Brain fixes that. It is one folder that holds your context, your employees, your projects and your skills. You add it to Claude once, and every chat starts where the last one stopped.</p>
  <div className="stars">
    <div className="star star-brain">
      <span className="star-tag">One folder · one download</span>
      <h3>One <em>AI Brain</em>. <em>{COUNT} AI Employees</em> inside it.</h3>
      <p>Nothing to install one by one. The whole team arrives with the folder, ready the day you install it.</p>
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
      <p className="answer">Three steps, shown live in one install video. Download the AI Brain folder from your student dashboard, add it to Claude and paste one prompt, then call an employee by name and give it a task.</p>
      <ul className="milestones">
        <li><span className="mnum">Step 1</span><div><b>Download your AI Brain</b><span>One folder from your dashboard. All {COUNT} AI Employees come inside it.</span></div></li>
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
<section id="same-system" className="tight"><div className="wrap">
  <div className="samesys-box">
    <div className="eyebrow">Not a classroom exercise</div>
    <h2>You get the system we run DSP on.</h2>
    <p className="answer">The AI Brain and the {COUNT} AI Employees are the same setup Sardar Ghaffar uses every day to run Digital Services Program. You install the same folder, the same employees and the same way of working, and DSP students are already using it in their own work.</p>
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

{/* 8 · WHAT YOU GET, ONE PRICE */}
<section id="included"><div className="wrap">
  <div className="eyebrow">What you get</div>
  <h2>What do I get for {mastery.priceDisplay}?</h2>
  <p className="lead" style={{marginBottom:'28px'}}>One price. Everything below is included.</p>
  <div className="stack" id="pricing">
    <ul>
      <li className="hi"><span>AI Brain + {COUNT} AI Employees &mdash; one download, installed in one video</span><span>included</span></li>
      <li className="hi"><span>Three AI Brain lessons: build it, install it live, meet your {COUNT} employees</span><span>{brain.lessons.length} lessons</span></li>
      <li><span>{mastery.shortName}: {mastery.lectureHours} hours of lectures across {mastery.modules} modules</span><span>{mastery.modules} modules</span></li>
      <li className="hi"><span>One month of supervised support &mdash; a personal supervisor on every step</span><span>30 days</span></li>
      <li className="hi"><span>WhatsApp debugging &mdash; send your error, Sardar helps you fix your project</span><span>WhatsApp</span></li>
      <li className="hi"><span>Live weekend session &mdash; bring your build, we debug it on the call, recorded</span><span>every weekend</span></li>
      <li><span>DSP Master certificate with a verifiable URL, plus three Claude Academy badges</span><span>on completion</span></li>
      <li><span>Lifetime access and every future update to the AI Brain</span><span>lifetime</span></li>
    </ul>
    <aside className="pricebox">
      <div className="big">{mastery.priceDisplay}<small>one-time</small></div>
      <p>Lifetime access. AI Brain + {COUNT} AI Employees, the {mastery.modules} modules, a 30-day supervisor and WhatsApp debugging included. No subscription.</p>
      <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={waLink(WA_MSG.offer)} event="whatsapp_click" params={{ location: 'aiemp_offer' }}>Enrol now — {mastery.priceDisplay}</TrackedLink>
      <TrackedLink className="btn btn-ghost" href={enrolHref} event="begin_enrol" params={{ cta: 'pay_direct', location: 'aiemp_offer' }} style={{marginTop:'10px'}}>Pay directly — bank transfer · JazzCash · Easypaisa</TrackedLink>
      <div className="guarantee">Money-back guarantee on Module 1. If it isn&apos;t for you, ask before you start Module 2 and we refund in full.</div>
      <p className="paynote" style={{textAlign:'center'}}><Link className="paylink" href="/mastery">See the full {mastery.modules}-module program</Link></p>
    </aside>
  </div>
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

{/* 11 · FINAL CTA */}
<section className="final"><div className="wrap">
  <h2>One AI Brain. {COUNT} AI Employees. Yours for life.</h2>
  <p className="lead">Install it once and put your whole team to work, in Urdu or English, with a supervisor beside you for the first 30 days.</p>
  <div className="cta-row" style={{justifyContent:'center'}}>
    <TrackedLink className="btn btn-gold" target="_blank" rel="noopener" href={waLink(WA_MSG.final)} event="whatsapp_click" params={{ location: 'aiemp_final' }}>Enrol now — {mastery.priceDisplay} one-time</TrackedLink>
    <TrackedLink className="btn btn-ghost" href={enrolHref} event="begin_enrol" params={{ cta: 'pay_direct', location: 'aiemp_final' }}>Pay directly</TrackedLink>
  </div>
  <address style={{marginTop:'20px',fontFamily:'var(--mono)',fontSize:'12px',color:'var(--muted)',fontStyle:'normal'}}>digitalservicesprogram.com · {site.whatsappDisplay} · {site.addressLine}</address>
</div></section>

<div className="sticky" id="sticky"><div className="wrap">
  <div className="l"><b>AI Brain + {COUNT} AI Employees</b> <span>· {mastery.priceDisplay} one-time · Module 1 money-back guarantee</span></div>
  <div className="nav-cta">
    <TrackedLink className="paylink" href={enrolHref} event="begin_enrol" params={{ cta: 'pay_direct', location: 'aiemp_sticky' }}>Pay directly</TrackedLink>
    <TrackedLink className="btn btn-gold btn-sm" target="_blank" rel="noopener" href={waLink(WA_MSG.sticky)} event="whatsapp_click" params={{ location: 'aiemp_sticky' }}>Enrol now</TrackedLink>
  </div>
</div></div>
      <MasteryClient />
    </div>
    <div className="dsp-site"><SiteFooter /></div>
    </>
  )
}
