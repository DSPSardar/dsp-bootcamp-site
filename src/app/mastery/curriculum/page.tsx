// src/app/mastery/curriculum/page.tsx — Guide 5 (Corroboration Engine, Day 3).
//
// The full curriculum of DSP AI Agent Mastery on one citable page: every
// module × outcome × "you build", grouped by phase, plus the capstone — all
// read from ../curriculum.ts, the same data the /mastery Course schema
// mirrors and `test:schema` guards, so this page can never drift from the
// course page. Emits an ItemList of the modules. Lesson counts and minutes
// are deliberately NOT published (they change as lectures are re-cut).
// Rendered in the guide shell (SiteShell), not the /mastery page shell.
import type { Metadata } from 'next'
import Link from 'next/link'
import Guide from '@/components/guides/Guide'
import { MASTERY_CAPSTONE, MASTERY_CURRICULUM, MASTERY_PHASES, moduleLabel } from '@/app/mastery/curriculum'
import { founder, mastery, site } from '@/config/site'
import type { Faq, JsonLd } from '@/lib/schema'
import { ogImage } from '@/lib/og'

const PATH = '/mastery/curriculum'
const TITLE = `DSP AI Agent Mastery Curriculum: All ${mastery.modules} Modules, What You Learn and What You Build`
const DESCRIPTION =
  `The complete ${mastery.modules}-module curriculum of DSP AI Agent Mastery in five parts — build your AI Brain, hire your 18 AI Employees, build it and go live, Presence in AI, get paid — with each module's outcome and the thing you build, plus the capstone that earns the certificate. Taught in Urdu and English by ${founder.name}.`
const PUBLISHED = '2026-09-08'
const UPDATED = '2026-12-27'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DSP` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'article', url: PATH, title: TITLE, description: DESCRIPTION, images: [ogImage(TITLE, PATH)] },
}

const COURSE_ID = `${site.url}${mastery.url}#course`

const ANSWER =
  `${mastery.name} has ${mastery.modules} modules in five parts. Part 1 (Modules 1–4) builds your AI Brain; Part 2 (5–8) hires your 18 AI Employees and gives them hands: integration and automation with APIs, MCP and schedules; Part 3 (9–14) builds your website, then tests, secures and deploys your work to a live URL; Part 4 (15), Presence in AI, makes ChatGPT, Gemini, Claude and Google AI recommend your brand; Part 5 (16) gets you paid. A capstone earns the certificate.`

const FRAMEWORKS = [
  { module: 'M01', path: '/frameworks/agent-idea-filter', title: 'The Agent Idea Filter', what: 'the five questions an idea passes before anyone builds it' },
  { module: 'M02', path: '/frameworks/7-part-job-description', title: 'The 7-Part Job Description', what: 'how an agent\'s system prompt is written at DSP' },
  { module: 'M09', path: '/frameworks/memory-ladder', title: 'The Memory Ladder', what: 'which kind of memory an agent needs, and when' },
]

const FAQS: Faq[] = [
  {
    q: 'How many modules does DSP AI Agent Mastery have?',
    a: `Sixteen modules plus a capstone. They are grouped into five parts: build your AI Brain, hire your 18 AI Employees, build it and go live, Presence in AI, and get paid. Parts 3, 4 and 5 are open from day one.`,
  },
  {
    q: 'Do I have to do the modules in order?',
    a: 'Only Parts 1 and 2, and only during your first ten days: Part 1 builds your AI Brain and Part 2 hires your AI Employees, one step at a time. Part 3 (Build it and go live), Part 4 (Presence in AI) and Part 5 (Get paid) are open from day one, and after ten days every module is open. If you only want AI Employees for your own business, you can go from Part 2 straight to Part 4.',
  },
  {
    q: 'What do I actually build across the course?',
    a: 'One system. You install your AI Brain (Part 1), put your 18 AI Employees to work on WhatsApp, APIs and MCP (Part 2), then build your website and put your work live, tested and secured (Part 3). Next comes Presence in AI for your own brand: corroboration across Google and directories, and the weekly work that keeps it running (Part 4). Part 5 turns it into a monthly retainer or the job you get hired for. The capstone is your own AI solution for a real business problem, built with the DSP BUILD Method.',
  },
  {
    q: 'How long is each module?',
    a: `Long enough to finish its build. The course is about ${mastery.lectureHours} hours of lessons today, plus ${mastery.bonusHours} hours of bonus classes; the figure is checked against the lesson data on every build and rises only when new lessons are live. Lectures are re-recorded and re-cut as tools change, and every new lesson is included. Planned as roughly an hour a day for 30 days.`,
  },
  {
    q: 'What earns the certificate?',
    a: 'The capstone: an original AI solution for a real business problem you chose — not the café worked example — built, tested, secured, deployed and pitched, submitted as a live URL, a repo, a three-minute demo and a one-page proposal, and reviewed by the DSP team. The certificate\'s verification page shows the live agent.',
  },
  {
    q: 'Is the curriculum the same as the old live bootcamp?',
    a: `Same frameworks, same café worked example in the lectures, same instructor — but the live DSP Agentic Lab (closed August 2026) covered the material in seven days of Zoom classes. Mastery is the self-paced, sixteen-module version with lifetime access and one month of supervised support.`,
  },
]

const URDU = [
  `${mastery.name} میں ${mastery.modules} ماڈیول اور ایک کیپ سٹون ہے، پانچ حصوں میں: اپنا AI Brain بنائیں (ماڈیول 1 تا 4)، اپنے 18 AI ایمپلائز رکھیں (5 تا 8)، بنائیں اور لائیو کریں (9 تا 14)، Presence in AI (ماڈیول 15) اور کمائی (ماڈیول 16)۔ ہر ماڈیول کے آخر میں آپ کچھ بناتے ہیں — جاب ڈسکرپشن، ویب سائٹ، ایجنٹ، میموری، ٹول، لائیو URL — اور وہی ایک AI ایمپلائی ہر ماڈیول کے ساتھ بڑھتا جاتا ہے۔`,
  `پہلے دو حصے ترتیب سے کھلتے ہیں، ایک وقت میں ایک بلڈ؛ باقی تین حصے پہلے دن سے کھلے ہیں۔ کوئی امتحان نہیں، کوئی گریڈ نہیں۔ کیپ سٹون میں آپ اپنا الگ ایجنٹ بناتے، ڈیپلائے کرتے اور پیش کرتے ہیں — اسی سے سرٹیفکیٹ ملتا ہے۔ فیس ${mastery.pkr.price} یک مشت، تاحیات رسائی۔ استاد ${founder.name} ہیں، اردو اور انگریزی میں۔`,
]

const itemListLd: JsonLd = {
  '@type': 'ItemList',
  '@id': `${site.url}${PATH}#modules`,
  name: `${mastery.name} — the ${mastery.modules} modules`,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  numberOfItems: MASTERY_CURRICULUM.length,
  about: { '@id': COURSE_ID },
  itemListElement: MASTERY_CURRICULUM.map((m, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `${moduleLabel(m.code)} ${m.title}`,
    description: m.outcome,
    url: `${site.url}${PATH}#${m.code.toLowerCase()}`,
  })),
}

export default function MasteryCurriculumPage() {
  return (
    <Guide
      system
      path={PATH}
      title={TITLE}
      crumb="Curriculum"
      parents={[{ name: mastery.shortName, path: mastery.url }]}
      eyebrow="Guide · The full syllabus · Updated December 2026"
      answer={ANSWER}
      published={PUBLISHED}
      updated={UPDATED}
      description={DESCRIPTION}
      faqs={FAQS}
      urdu={URDU}
      extraLd={[itemListLd]}
      related={[
        { path: mastery.url, title: `${mastery.name} — pricing and enrolment` },
        { path: '/ai-agent-course-in-urdu', title: 'AI Agent Course in Urdu' },
        { path: '/learn-ai-agents-pakistan', title: 'How to Learn AI Agents in Pakistan' },
        { path: '/what-is-an-ai-employee', title: 'What Is an AI Employee?' },
      ]}
    >
      <h2>How the curriculum is built</h2>
      <p>
        One system, sixteen modules, five parts. Part 1 builds your AI Brain, Part 2 hires your 18 AI Employees, and Part 3 takes your work live: a website, tested, secured and deployed. Part 4 is Presence in AI — the main part, where ChatGPT, Gemini, Claude and Google AI learn to recommend your brand — and Part 5 gets you paid for it. Each part uses what the one before it produced. Every module keeps one short video and one full lecture. The capstone is your own AI solution for a real business problem, reviewed against a published rubric, and it earns the certificate. Every module is taught in Urdu and English — this is the complete <Link href="/ai-agent-course-in-urdu">AI agent course in Urdu</Link> for learners worldwide.
      </p>
      <p>
        Parts 1 and 2 open in order, one build at a time; Parts 3, 4 and 5 are open from day one. There are no tests and no grades: you watch, you build, you move on. The table below is the same curriculum the <Link href={mastery.url}>course page</Link> shows and the same one its Course schema carries; this page exists so the whole syllabus can be read — and cited — in one place.
      </p>

      {MASTERY_PHASES.map((ph) => {
        const mods = MASTERY_CURRICULUM.filter((m) => m.phase === ph.id)
        const rows = ph.id === '5' ? [...mods, MASTERY_CAPSTONE] : mods
        return (
          <section key={ph.id} id={`phase-${ph.id}`} aria-labelledby={`phase-${ph.id}-h`}>
            <h2 id={`phase-${ph.id}-h`}>{ph.name} <span className="note">({ph.span})</span></h2>
            <div className="table-scroll wide" tabIndex={0} role="region" aria-label="Scrollable table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Module</th>
                    <th scope="col">Outcome — what you can do afterwards</th>
                    <th scope="col">You build</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((m) => (
                    <tr key={m.code} id={m.code.toLowerCase()} className={m.code === 'CAP' ? 'is-dsp' : undefined}>
                      <td><strong>{moduleLabel(m.code)}</strong><br />{m.title}</td>
                      <td>{m.outcome}</td>
                      <td>{m.build}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}

      <h2>The frameworks the modules teach</h2>
      <p>Three of the modules are built around a named DSP framework. Each has its own page, written so you can use it before you enrol:</p>
      <ul>
        {FRAMEWORKS.map((f) => (
          <li key={f.path}><strong>Module {Number(moduleLabel(f.module))}</strong> · <Link href={f.path}>{f.title}</Link> — {f.what}.</li>
        ))}
      </ul>

      <h2>What comes with the modules</h2>
      <ul>
        <li><strong>Downloads per module</strong> — templates, checklists and worksheets (the 7-Part JD template, the Agent Idea Filter worksheet, the Memory Ladder diagram, the 10-Question Test Sheet, the security checklist, the Client Acquisition Kit).</li>
        <li><strong>{mastery.supportText}</strong> and a live debugging call every weekend, where you bring what broke.</li>
        <li><strong>Three Anthropic (Claude Academy) badges</strong> — Claude 101, Claude Code 101 and Introduction to Claude Cowork — earned in Module 3 under your own name.</li>
        <li><strong>The DSP Master certificate</strong> after the capstone, with a verification page that shows your live agent.</li>
        <li><strong>{mastery.access} access</strong> — redo a module when a tool changes; re-recordings are included.</li>
      </ul>
      <p className="note">Pricing ({mastery.priceDisplay} one-time), payment options and the enrolment steps are on the <Link href={mastery.url}>{mastery.shortName} page</Link>.</p>
    </Guide>
  )
}
