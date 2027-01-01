import type { Metadata } from 'next'
import Image from 'next/image'
import { display, mono } from './fonts'
import ToolsBeside from '@/components/mastery-os/ToolsBeside'
import Link from 'next/link'
import { site, mastery, distribution, agency, socials, proofPeriod, founder, entity } from '@/config/site'
import { bunnyConfigured, welcomeEmbedPath } from '@/lib/mastery/bunny'
import { EnrolButton, WhatsAppButton } from '@/components/mastery/CtaButtons'
import LazyEmbed from '@/components/site/LazyEmbed'
import HeroStage from '@/components/mastery-os/Hero'
import TeamMap from '@/components/mastery-os/TeamMap'
import Journey from '@/components/mastery-os/Journey'
import Nav from '@/components/mastery-os/Nav'
import SiteHeader from '@/components/site/SiteHeader'
import OneMessage from '@/components/site/OneMessage'
import { CaseFile, Curriculum } from '@/components/mastery-os/Explorer'
import { StageAnchor, StageHost } from '@/components/mastery-os/stage'
import { breadcrumbLd } from '@/lib/schema'
import { ogImage } from '@/lib/og'
import { masterySchema } from './schema'
import { CANONICAL, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import { STUDENT_BUILDS } from './students'
import { MASTERY_CURRICULUM, moduleLabel } from './curriculum'
import { MASTERY_FAQS } from './faqs'
import { GROUPS, MONTHLY, SAMPLE_VIDEO_GUID } from './client-project'
import { LEVELS } from '@/content/mastery/levels'
import { HEADING, PART_1, PART_2, SUBLINE } from '@/content/message'
import { DELIVERABLES } from '@/content/mastery/rubric'
import { CHECKED, OPTIONAL, PRODUCTION, REQUIRED } from '@/content/mastery/tools-costs'
import { EMPLOYEE_DETAIL, cap } from '@/content/mastery/ai-employees'
import brain from '@/content/mastery/ai-brain.json'
import '@/app/site.css'
import './os.css'

// /mastery, the redesign the owner approved on 30 Dec 2026, repositioned on
// 1 Jan 2027 around building solutions for international clients. One 3D stage
// (the AI Brain) travels down the page; the seven-level demo ("Build a home tour
// app", one fictional client project) comes after the curriculum (owner, 1 Jan
// 2027; it first sat after the proof strip) (its files stay for `npm run test:demos`). The HTML and still images
// carry the whole page; the 3D is an extra (src/components/mastery-os/stage.tsx).
// The page never says "student": it says "professionals", or "you".
// Facts, FAQ and modules are rendered from the same data files as the JSON-LD
// graph, and `npm run test:schema` checks the two still match.
export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: { title: SEO_TITLE, description: SEO_DESCRIPTION, url: CANONICAL, siteName: site.name, type: 'website', images: [ogImage(SEO_TITLE, '/mastery')] },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION, images: [ogImage(SEO_TITLE, '/mastery').url] },
}

const ZARA = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`
const ENROL = mastery.checkoutUrl ?? '/mastery/enrol'
const N = brain.pack.employees
const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

// One order for everyone: the 3D nodes, the simulator and the map share it.
const NAMES = brain.teams.flatMap((t) => t.employees)
const TEAM_OF = brain.teams.flatMap((t, i) => t.employees.map(() => i))
const DEV_ROLES = 'Runs 10 roles: Requirements, Architect, Database, Backend, Frontend, QA, Code Review, Security, Deploy, Docs.'
// The 3D nodes and the list beside them use the same four client-work teams
// (src/content/message.ts reads them from the pack data).
const grouped = GROUPS.flatMap((g) => g.employees)
if (grouped.length !== NAMES.length || new Set(grouped).size !== NAMES.length || grouped.some((n) => !NAMES.includes(n))) throw new Error('/mastery: the four groups must hold exactly the AI Brain pack\'s AI Employees, each once')
if (MONTHLY.some((m) => !NAMES.includes(m.name))) throw new Error('/mastery: client-project.ts names an AI Employee who is not in the AI Brain pack')
const TEAMS = GROUPS.map((t) => ({
  name: t.name,
  people: t.employees.map((name) => {
    const d = EMPLOYEE_DETAIL[name]
    if (!d) throw new Error(`/mastery: no EMPLOYEE_DETAIL for "${name}"`)
    return { name, i: NAMES.indexOf(name), job: cap(d.job), say: d.say, more: name === 'Software Engineer' ? DEV_ROLES : undefined }
  }),
}))

const JOURNEY = LEVELS.map((l) => ({
  n: l.n, name: l.name,
  promise: l.promise, artefact: l.artefact,
  modules: l.modules.map(moduleLabel),
}))
const CURRICULUM = LEVELS.map((l) => ({
  n: l.n, name: l.name,
  modules: l.modules.map((c) => { const m = MASTERY_CURRICULUM.find((x) => x.code === c)!; return { no: moduleLabel(c), title: m.title, outcome: m.outcome, build: m.build } }),
}))

/** Anchors the previous page had, kept so old links still land. */
const Was = ({ ids }: { ids: string }) => ids.split(' ').map((id) => <span key={id} id={id} className="was" />)

export default function MasteryPage() {
  const stories = STUDENT_BUILDS.map((v) => ({ ...v, src: bunnyConfigured && v.guid ? `/api/video/${v.guid}` : null }))
  const attention = distribution.find((d) => d.id === 'attention')
  const enrol = (section: number, location: string, cls = 'os-btn solid') => <EnrolButton href={ENROL} section={section} location={location} className={cls} />
  const zara = (section: number, location: string, text: string, cls = 'os-btn line') => <WhatsAppButton href={ZARA} section={section} location={location} className={cls}>{text}</WhatsAppButton>
  return (
    <>
    {/* The same site header as every other page (owner, 1 Jan 2027): back and forward from /mastery. */}
    <div className="dsp-site os-sitebar"><SiteHeader /></div>
    <div className={`os ${display.variable} ${mono.variable}`} id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(masterySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'AI Agent Mastery', path: '/mastery' }])) }} />
      <a className="os-skip" href="#main">Skip to content</a>
      <Nav enrol={enrol(0, 'os_nav', 'os-btn solid sm')} zara={zara(0, 'os_menu', 'Talk to Zara on WhatsApp')} />
      <StageHost names={NAMES} teams={TEAM_OF}>
      <main id="main">

        <header id="hero" className="hero">
          <div className="wrap hero-copy">
            <p className="hero-tag">With AI, anyone can build. No code needed.</p>
            <p className="hero-eye">AI Brain + {N} AI Employees</p>
            <h1>{HEADING}</h1>
            <p className="hero-line">{SUBLINE}</p>
            {/* Owner, 1 Jan 2027: Part 1 and Part 2 sit here, in place of the old sub-line, list, buttons and refund line. */}
            <div className="hero-two">
              {[PART_1, PART_2].map((p, i) => (
                <a key={p.label} href={i ? '#part-2' : '#part-1'}>
                  <span className="h2-label">{p.label}</span>
                  <b>{p.title}</b>
                  <span>{p.line}</span>
                </a>
              ))}
            </div>
          </div>
          <HeroStage team={NAMES.map((name) => ({ name, say: EMPLOYEE_DETAIL[name].say }))} />
        </header>

        <section id="proof" className="proof wrap" aria-labelledby="proof-h">
          <h2 id="proof-h">We run our own company on this. The numbers are from our dashboards.</h2>
          <dl>
            <div><dt>professionals from different fields, around the world, already run this system.</dt><dd>{mastery.professionalsRunningDisplay}</dd></div>
            <div className="big"><dt>{agency.revenue.proofLabel}</dt><dd>{agency.revenue.headline}<em>{proofPeriod}</em></dd><dd className="src">DSP Agent Hub, {fmt(agency.revenue.asOf)}</dd></div>
            <div><dt>professionals enrolled, fee recorded</dt><dd>{entity.studentsEnrolled}</dd><dd className="src">DSP Reports, {fmt(entity.studentsEnrolledAsOf)}</dd></div>
            <div><dt>leads handled by our own AI sales employee</dt><dd>{agency.proof.leads.toLocaleString('en-US')}</dd><dd className="src">Agent Hub Reports, 90-day view, {fmt(agency.proof.kpiAsOf)}</dd></div>
            {attention && <div><dt><a href={socials.facebook} target="_blank" rel="noopener">{attention.metric}</a></dt><dd>{attention.display}{attention.highlight && <em>{attention.highlight}</em>}</dd><dd className="src">Page Insights, {attention.period}</dd></div>}
          </dl>
          <p className="fine">{agency.revenue.footnote}</p>
        </section>

        {/* PART 1 (owner, 1 Jan 2027): the page is two parts, in his words. */}
        <section id="part-1" className="wrap part" aria-labelledby="p1-h">
          <p className="part-k">{PART_1.label}</p>
          <h2 id="p1-h">{PART_1.title}</h2>
          <p className="part-line">{PART_1.line}</p>
          <ol className="part-steps">
            <li><b>1</b>Download your AI Brain after Module 1.</li>
            <li><b>2</b>Install it in Claude in under 25 minutes. Your supervisor helps you.</li>
            <li><b>3</b>Tomorrow, give your first task to an AI Employee by name.</li>
          </ol>
        </section>
        <OneMessage heading={false} parts={false} solutions />

        <section id="ai-team" className="wrap" aria-labelledby="team-h"><Was ids="why" />
          <div className="head"><h2 id="team-h">Meet your {N} AI Employees.</h2>
            <p>This is not a demo. More than 300 professionals from different fields are running it right now. Using ChatGPT, Claude or Gemini on their own is like hiring an employee with no memory. Your AI Brain fixes that. It holds your business, your voice and your goals, and every AI Employee reads it before starting work.</p></div>
          <TeamMap teams={TEAMS} />
          <div className="notes">
            <p><b>Installed in under 25 minutes.</b> In Claude, with your supervisor on the call. They keep work moving while you&apos;re away, and check in with you before anything goes out.</p>
            <p><b>Your brand, built with them.</b> The AI Branding System takes you through 15 steps in 4 stages, Foundation, Identity, Presence and Reputation, with you approving the work.</p>
            <p><b>On your own account.</b> Module 3 shows the free route; a paid Claude plan is optional.</p>
          </div>
        </section>

        {welcomeEmbedPath && (
          <section id="welcome" className="film" aria-labelledby="film-h">
            <div className="wrap"><div className="head"><h2 id="film-h">Now see the real one.</h2><p>Sardar shows the AI Brain, the {N} AI Employees doing real work, and the course inside your dashboard. Recorded, in Urdu and English.</p></div></div>
            <div className="film-frame">
              <LazyEmbed src={welcomeEmbedPath} title="Build your AI Brain and AI Employees with DSP AI Agent Mastery" poster={mastery.welcomePoster ?? undefined} load="click" />
            </div>
          </section>
        )}

        <section id="monthly" className="wrap monthly" aria-labelledby="mo-h">
          <div className="head"><h2 id="mo-h">What clients buy every month</h2>
            <p>A solution is built once. Video and content are bought every month. They open the door, and they keep the client.</p></div>
          <div className="notes">
            {MONTHLY.map((m) => <p key={m.name}><b>{m.name}{m.label ? ` (${m.label})` : ''}</b>{m.line}</p>)}
          </div>
          {/* The slot for a real sample video: nothing is shown until the owner supplies one. */}
          {SAMPLE_VIDEO_GUID && bunnyConfigured && <div className="sample"><LazyEmbed src={`/api/video/${SAMPLE_VIDEO_GUID}`} title="A sample video made with the Video Editor" load="click" /></div>}
        </section>

        {/* PART 2: the seven levels, each with its 3D piece from the same engine as the AI Brain. */}
        <section id="part-2" className="wrap part" aria-labelledby="p2-h">
          <p className="part-k">{PART_2.label}</p>
          <h2 id="p2-h">{PART_2.title}</h2>
          <p className="part-line">{PART_2.line}</p>
          <ol className="part-levels">
            {LEVELS.map((l) => (
              <li key={l.n}><a href={`#level-${l.n}`}>
                <img src={`/mastery/os/level-${l.n}.webp`} alt="" width={1132} height={800} loading="lazy" decoding="async" />
                <span>Level {l.n}</span>
                <b>{l.name}</b>
                <em>{l.artefact}</em>
              </a></li>
            ))}
          </ol>
        </section>

        <section id="curriculum" className="wrap" aria-labelledby="cur-h"><Was ids="modules" />
          <div className="head"><h2 id="cur-h">Seven levels. Sixteen modules.</h2>
            <p>You describe what you want. AI writes the code. You ship it. About {mastery.lectureHours} hours of lessons today, cut into short chapters, plus {mastery.bonusHours} hours of bonus classes. <Link href="/mastery/curriculum">The full curriculum on one page</Link></p></div>
          <Curriculum levels={CURRICULUM} />
        </section>

        <section id="levels" aria-labelledby="lev-h"><Was ids="simulator client-project" />
          <div className="wrap head"><h2 id="lev-h">Build a home tour app.</h2>
            <p>Help Sara tour Maple House in Austin, Texas. Run a short demo at each step, from her first message to your client proposal. Juniper Realty is a fictional client. You build it with what the <a href="#curriculum">sixteen modules</a> teach.</p></div>
          <Journey levels={JOURNEY} />
        </section>

        <section id="graduation" className="wrap" aria-labelledby="gr-h"><Was ids="portfolio" />
          <div className="head"><h2 id="gr-h">Your first international client project</h2><p>{mastery.graduationDefinition}</p></div>
          <CaseFile items={DELIVERABLES.map(({ n, name, accepted }) => ({ n, name, accepted }))} />
          <p className="fine">The brief and the 100-mark rubric are public: <Link href="/mastery/graduation">read the full rubric, the pass rules and the review procedure</Link>.</p>
        </section>

        <section id="certificates" className="wrap cert" aria-labelledby="ce-h">
          <figure><Image src="/mastery/cert-dsp-master.jpg" alt="DSP AI Agent Mastery certificate with its verification address" width={1366} height={928} sizes="(max-width: 900px) 100vw, 660px" /></figure>
          <div>
            <h2 id="ce-h">A certificate that links to your live project.</h2>
            <p>Issued when you pass the Graduation Challenge. Its verification page shows your result, your live project and your repository. DSP&apos;s own certificate, not an accredited qualification.</p>
            <h3>Along the way, three completion badges issued by Anthropic (Claude Academy)</h3>
            <ul>
              {[['cert-claude-101', 'Claude 101'], ['cert-claude-code-101', 'Claude Code 101'], ['cert-claude-cowork', 'Introduction to Claude Cowork']].map(([f, t]) => (
                <li key={f}><Image src={`/mastery/${f}.jpg`} alt="" width={150} height={101} sizes="150px" /><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="support" className="wrap" aria-labelledby="su-h">
          <div className="head"><h2 id="su-h">You are never on your own. Here is exactly what that means.</h2></div>
          <div className="line30">
            <div className="d30"><h3>Days 1 to 30</h3><p>A personal supervisor, from the AI Brain install on day one to your first level badges. Most people reach Level 2 or 3 inside the 30 days.</p></div>
            <div className="after"><h3>After day 30</h3><p>The remaining levels at your own pace. Only the personal supervisor ends.</p></div>
            <ul>
              <li><b>Every weekend</b> a live debugging session with Sardar, recorded.</li>
              <li><b>Any hour</b> Ustad, the AI tutor in your dashboard, trained on the course materials.</li>
              <li><b>The group</b> the DSP WhatsApp group of professionals and alumni, with Sardar in it.</li>
            </ul>
          </div>
        </section>

        <section id="stories" className="stories" aria-labelledby="st-h"><Was ids="students" />
          <div className="wrap">
            <div className="head"><h2 id="st-h">They started where you are.</h2></div>
            <ul className="reel">
              {stories.map((v) => (
                <li key={v.name} data-wide={!v.portrait || undefined}>
                  {v.src && <LazyEmbed src={v.src} title={`${v.built}. ${v.name}, DSP story`} caption={v.built} portrait={Boolean(v.portrait)} load="click" className="reel-v" />}
                  <h3>{v.name}<span>{v.where}</span></h3>
                  <p>{v.line}</p>
                </li>
              ))}
            </ul>
            <p className="fine">Results depend on the work each person puts in.</p>
          </div>
        </section>

        <section id="instructor" className="wrap teacher" aria-labelledby="te-h">
          <div className="teacher-img"><Image src={founder.image} alt="Sardar Ghaffar, founder and lead instructor, Digital Services Program" width={900} height={1125} sizes="(max-width: 900px) 100vw, 520px" /></div>
          <div>
            <h2 id="te-h">Learn from someone who runs his company this way.</h2>
            <blockquote><p>I run DSP, an AI company in Islamabad, and the business runs on the same AI Employees you&apos;ll install: one of them answers our leads and recorded our sales. I&apos;ve taught technology since 2002 in London, the UAE and Pakistan, and for the last two years I&apos;ve taught Pakistanis to build AI agents in Urdu, with no code. I&apos;ll show you what works, where it breaks and what it costs, and I&apos;ll debug your project with you on the weekend sessions.</p>
              <footer><Link href="/sardar-ghaffar">Sardar Ghaffar</Link>, founder of DSP</footer></blockquote>
            <ul className="creds">
              <li>Agentic AI Foundations, <mark>Harvard Online</mark> (2026)</li>
              <li><a href={founder.credentials[0].url} target="_blank" rel="noopener noreferrer">Gemini Certified Educator, Google for Education</a></li>
              <li><a href={founder.credentials[1].url} target="_blank" rel="noopener noreferrer">Google/Kaggle AI Agents Intensive certification</a></li>
            </ul>
          </div>
        </section>

        <section id="price" className="wrap price" aria-labelledby="pr-h"><Was ids="pricing included" />
          <div>
            <h2 id="pr-h">One payment. Everything. For as long as the programme exists.</h2>
            <ul className="incl">
              <li>Your AI Brain with {N} AI Employees and the 15-step AI Branding System</li>
              <li>{mastery.modules} modules in {LEVELS.length} levels, from your first AI instruction to a deployed system</li>
              <li>30 days with a personal supervisor; weekend live sessions, the group and Ustad after that</li>
              <li>The Graduation Challenge, reviewed against the published rubric</li>
              <li>Lifetime access: every new and re-recorded lesson included, for as long as DSP offers the programme</li>
            </ul>
          </div>
          <aside className="ticket" aria-label="Course fee">
            <p className="amount">{mastery.priceDisplay}<span>one time</span></p>
            {enrol(14, 'os_price')}
            {zara(14, 'os_price', 'Ask on WhatsApp', 'os-btn ink')}
            <p><b>{mastery.refundPolicy}</b></p>
            <p>The download unlocks when you finish Module 1, so you see how the course works before you decide.</p>
            <p>Bank transfer, JazzCash or Easypaisa. Paying from outside Pakistan? <WhatsAppButton href={ZARA} section={14} location="os_price_abroad" className="">Message us on WhatsApp</WhatsAppButton> for the current options.</p>
          </aside>
          <ToolsBeside />
        </section>

        <section id="costs" className="wrap costs" aria-labelledby="co-h">
          <div className="head"><h2 id="co-h">What the tools cost.</h2><p>The course fee is the only payment DSP takes. These are the vendors&apos; own prices, read from their pricing pages on {CHECKED}.</p></div>
          {[
            { k: 'Required to finish', rows: REQUIRED, sum: 'All four have a free plan', note: 'Everything you need for all seven levels and the Graduation Challenge, except Claude Code.' },
            { k: 'Optional', rows: OPTIONAL, sum: 'Claude Code is the one with no free route', note: 'Claude Code (used from Level 5) needs a paid Claude plan or prepaid API credit. The rest are shortcuts and practice tools.' },
            { k: 'When a system goes live for a client', rows: PRODUCTION, sum: 'Paid by the system’s owner', note: 'What a deployed agent costs its owner. You meet these at Level 6 and quote them in the Graduation cost estimate.' },
          ].map((g) => (
            <details key={g.k}><summary><b>{g.k}</b><span>{g.sum}</span></summary>
              <p>{g.note}</p>
              <dl>{g.rows.map((r) => <div key={r.tool}><dt>{r.tool}<span>{r.use}</span></dt><dd>{r.cost} <a href={r.source} target="_blank" rel="noopener noreferrer">{new URL(r.source).hostname.replace(/^www\./, '')}</a></dd></div>)}</dl>
            </details>
          ))}
        </section>

        <section id="faq" className="wrap faq" aria-labelledby="fa-h">
          <h2 id="fa-h">Questions</h2>
          <div>{MASTERY_FAQS.map((f) => <details key={f.q} name="os-faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>

        <section id="start" className="end" aria-labelledby="en-h"><Was ids="checkout" />
          <StageAnchor act="final">
            <picture><source media="(max-width: 900px)" srcSet="/mastery/os/final-phone.webp" />
              <img src="/mastery/os/final.webp" alt="" width={1800} height={760} loading="lazy" decoding="async" className="os-still" /></picture>
          </StageAnchor>
          <div className="wrap">
            <h2 id="en-h">Your AI Brain is waiting with {N} AI Employees.</h2>
            <p>Install your AI team this week. Build your own by graduation. Show both to a client.</p>
            <div className="btns">{enrol(16, 'os_final')}{zara(16, 'os_final', 'Talk to Zara on WhatsApp')}</div>
          </div>
        </section>
      </main>
      </StageHost>
      <footer className="os-foot"><div className="wrap">
        <p>© 2026 <Link href="/">{site.companyLine}</Link></p>
        <p><WhatsAppButton href={ZARA} section={16} location="os_footer" className="">{site.whatsappDisplay}</WhatsAppButton> <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p><a href={socials.facebook}>Facebook</a> <a href={socials.youtube}>YouTube</a> <a href={socials.linkedin}>LinkedIn</a> <Link href="/contact">Contact</Link> <Link href="/blog">Free lessons on the blog</Link></p>
      </div></footer>
    </div>
    </>
  )
}
