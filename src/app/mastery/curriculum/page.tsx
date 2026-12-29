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
import { MASTERY_CAPSTONE, MASTERY_CURRICULUM, moduleLabel } from '@/app/mastery/curriculum'
import { LEVELS } from '@/content/mastery/levels'
import { gateFor } from '@/content/mastery/gates'
import { founder, mastery, site } from '@/config/site'
import type { Faq, JsonLd } from '@/lib/schema'
import { ogImage } from '@/lib/og'

const PATH = '/mastery/curriculum'
const TITLE = `DSP AI Agent Mastery Curriculum: All ${mastery.modules} Modules, What You Learn and What You Build`
const DESCRIPTION =
  `The complete ${mastery.modules}-module curriculum of DSP AI Agent Mastery in seven levels, from AI Explorer to AI Entrepreneur, with each module's outcome, what you build, the artefact every level gate asks for, and the Graduation Challenge.`
const PUBLISHED = '2026-09-08'
const UPDATED = '2026-12-30'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DSP` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'article', url: PATH, title: TITLE, description: DESCRIPTION, images: [ogImage(TITLE, PATH)] },
}

const COURSE_ID = `${site.url}${mastery.url}#course`

const ANSWER =
  `${mastery.name} has ${mastery.modules} modules in seven levels: AI Explorer, AI Operator, AI Agent Builder, AI Automation Specialist, AI Application Developer, AI Systems Engineer and AI Entrepreneur. Levels 1 to 4 install and run your AI Brain and 18 AI Employees and connect them to real tools; Levels 5 and 6 rebuild your work as software and take it live, tested and secured; Level 7 covers Presence in AI and getting paid. Each level ends at a gate: an artefact you submit and a ten-question check. The Graduation Challenge earns the certificate.`

const FRAMEWORKS = [
  { module: 'M01', path: '/frameworks/agent-idea-filter', title: 'The Agent Idea Filter', what: 'the five questions an idea passes before anyone builds it' },
  { module: 'M02', path: '/frameworks/7-part-job-description', title: 'The 7-Part Job Description', what: 'how an agent\'s system prompt is written at DSP' },
  { module: 'M09', path: '/frameworks/memory-ladder', title: 'The Memory Ladder', what: 'which kind of memory an agent needs, and when' },
]

const FAQS: Faq[] = [
  {
    q: 'How many modules does DSP AI Agent Mastery have?',
    a: `Sixteen modules plus the Graduation Challenge, grouped into seven levels: AI Explorer, AI Operator, AI Agent Builder, AI Automation Specialist, AI Application Developer, AI Systems Engineer and AI Entrepreneur. Levels 5 to 7 are open from day one.`,
  },
  {
    q: 'Do I have to do the modules in order?',
    a: 'Levels 1 to 4 open in order, one build at a time, because each one uses what the one before made. Levels 5, 6 and 7 are open from day one. Every level ends at a gate: you submit the level\u2019s artefact and pass a ten-question check (seven of ten), marked in the dashboard, and the badge is awarded on review.',
  },
  {
    q: 'What do I actually build across the course?',
    a: 'One system for your own business. You install and fill your AI Brain (Levels 1 and 2), put your 18 AI Employees to work with connectors, MCP and a workflow map (Levels 3 and 4), rebuild the work as a website and an app on GitHub and take it live, tested and secured (Levels 5 and 6), then publish pages built to be found by AI assistants and learn to price and propose the work (Level 7). The Graduation Challenge is your own independent project, marked against a public 100-mark rubric.',
  },
  {
    q: 'How long is each module?',
    a: `Long enough to finish its build. The course is about ${mastery.lectureHours} hours of lessons today, plus ${mastery.bonusHours} hours of bonus classes; the figure is checked against the lesson data on every build. Most students who do an hour a day reach Level 2 or 3 inside their 30 days of supervision; the rest is self-paced with lifetime access.`,
  },
  {
    q: 'What earns the certificate?',
    a: `${mastery.graduationDefinition} The full rubric, the pass rules and the review procedure are public at /mastery/graduation.`,
  },
  {
    q: 'Is the curriculum the same as the old live bootcamp?',
    a: `Same frameworks, same café worked example in the lectures, same instructor, but the live DSP Agentic Lab (closed August 2026) covered the material in seven days of Zoom classes. Mastery is the self-paced, sixteen-module version with lifetime access, level gates and ${mastery.supportText}.`,
  },
]

const URDU = [
  `${mastery.name} میں ${mastery.modules} ماڈیول اور گریجویشن چیلنج ہے، سات لیولز میں: AI Explorer، AI Operator، AI Agent Builder، AI Automation Specialist، AI Application Developer، AI Systems Engineer اور AI Entrepreneur۔ لیول 1 تا 4 آپ کا AI Brain اور 18 AI ایمپلائز لگاتے اور چلاتے ہیں، لیول 5 اور 6 اسی کام کو سافٹ ویئر بنا کر لائیو کرتے ہیں، لیول 7 میں Presence in AI اور کلائنٹ سے پیسے لینا سیکھتے ہیں۔`,
  `پہلے چار لیول ترتیب سے کھلتے ہیں؛ لیول 5، 6 اور 7 پہلے دن سے کھلے ہیں۔ ہر لیول ایک گیٹ پر ختم ہوتا ہے: ایک چیز جمع کروانی ہے اور دس سوالوں کا چیک، سات درست پر پاس۔ گریجویشن چیلنج آپ کا اپنا پروجیکٹ ہے، سو نمبر کے شائع شدہ معیار پر پرکھا جاتا ہے۔`,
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
        One system, sixteen modules, seven levels. Levels 1 and 2 install and fill your AI Brain; Levels 3 and 4 put your 18 AI Employees to work through connectors, MCP and a mapped workflow; Levels 5 and 6 rebuild the work as software on GitHub and take it live, tested and secured; Level 7 is Presence in AI and getting paid. The levels are learning milestones inside the course, not professional qualifications.
      </p>
      <p>
        Levels 1 to 4 open in order, one build at a time; Levels 5, 6 and 7 are open from day one. Every level ends at a gate: the artefact listed under it below, plus a ten-question check marked in the dashboard (seven of ten to pass, as many attempts as you need). The gate is how a badge is earned; watching the videos alone earns nothing. The table is the same curriculum the <Link href={mastery.url}>course page</Link> shows and the Course schema describes; the <Link href="/mastery/graduation">Graduation Challenge rubric</Link> is published in full.
      </p>

      {LEVELS.map((lv) => {
        const rows = lv.modules.map((code) => MASTERY_CURRICULUM.find((m) => m.code === code)).filter((m): m is (typeof MASTERY_CURRICULUM)[number] => Boolean(m))
        const gate = gateFor(lv.n)
        const open = lv.n >= 5 ? ' · open from day one' : ''
        return (
          <section key={lv.n} id={`level-${lv.n}`} aria-labelledby={`level-${lv.n}-h`}>
            <h2 id={`level-${lv.n}-h`}>Level {lv.n} · {lv.name} <span className="note">(Modules {rows.map((m) => Number(moduleLabel(m.code))).join(', ')}{open})</span></h2>
            <p><strong>After this level you can</strong> {lv.promise}</p>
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
                    <tr key={m.code} id={m.code.toLowerCase()}>
                      <td><strong>{moduleLabel(m.code)}</strong><br />{m.title}</td>
                      <td>{m.outcome}</td>
                      <td>{m.build}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {gate && (
              <p className="note"><strong>Level gate:</strong> {gate.artefacts.filter((a) => a.required).map((a) => a.label).join('; ')}; plus the ten-question check. Badge: {lv.badge}.</p>
            )}
          </section>
        )
      })}

      <section id="graduation" aria-labelledby="graduation-h">
        <h2 id="graduation-h">The Graduation Challenge <span className="note">(after Level 7)</span></h2>
        <p>{mastery.graduationDefinition}</p>
        <p>You build: {MASTERY_CAPSTONE.build} <Link href="/mastery/graduation">Read the twelve deliverables and the 100-mark rubric.</Link></p>
      </section>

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
        <li><strong>The {mastery.certificateName}</strong> after the Graduation Challenge, with a verification page that shows your result, your live project and your repository.</li>
        <li><strong>{mastery.access} access</strong> — redo a module when a tool changes; re-recordings are included.</li>
      </ul>
      <p className="note">Pricing ({mastery.priceDisplay} one-time), payment options and the enrolment steps are on the <Link href={mastery.url}>{mastery.shortName} page</Link>.</p>
    </Guide>
  )
}
