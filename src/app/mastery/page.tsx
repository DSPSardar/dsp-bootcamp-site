import type { Metadata } from 'next'
import Image from 'next/image'
import { display, mono } from './fonts'
import ToolsBeside from '@/components/mastery-os/ToolsBeside'
import Link from 'next/link'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { site, mastery, agency, socials, founder, masteryProof } from '@/config/site'
import { bunnyConfigured, welcomeEmbedPath } from '@/lib/mastery/bunny'
import { EnrolButton, WhatsAppButton } from '@/components/mastery/CtaButtons'
import LazyEmbed from '@/components/site/LazyEmbed'
import Simulator from '@/components/mastery-os/Simulator'
import Journey from '@/components/mastery-os/Journey'
import Nav from '@/components/mastery-os/Nav'
import { CaseFile, Curriculum } from '@/components/mastery-os/Explorer'
import { BeforeAfter, ContextDemo, Gallery, HeroBrain, ProofShots, SaraStory, SellPath, Workforce, type Solution } from '@/components/mastery-os/solutions'
import { DEV_ROLES, TEAMS4 } from '@/content/mastery/teams'
import { StageAnchor, StageHost } from '@/components/mastery-os/stage'
import { breadcrumbLd } from '@/lib/schema'
import { ogImage } from '@/lib/og'
import { masterySchema } from './schema'
import { CANONICAL, SEO_DESCRIPTION, SEO_TITLE } from './seo'
import { STUDENT_BUILDS } from './students'
import { MASTERY_CURRICULUM, moduleLabel } from './curriculum'
import { MASTERY_FAQS } from './faqs'
import { LEVELS } from '@/content/mastery/levels'
import { BANDS, DELIVERABLES, RUBRIC, RUBRIC_TOTAL } from '@/content/mastery/rubric'
import { CHECKED, OPTIONAL, PRODUCTION, REQUIRED } from '@/content/mastery/tools-costs'
import { EMPLOYEE_DETAIL, cap } from '@/content/mastery/ai-employees'
import { BUSINESSES } from '@/content/mastery/os-simulator'
import brain from '@/content/mastery/ai-brain.json'
import './os.css'
import './solutions.css'

// /mastery, the redesign the owner approved on 30 Dec 2026. One 3D stage (the
// AI Brain) travels down the page, and a visitor runs a labelled simulation of
// an AI team before being asked to enrol. The HTML and still images carry the
// whole page; the 3D is an extra (src/components/mastery-os/stage.tsx).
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

// One order for everyone: the 3D nodes, the simulator and the team selectors share it.
// The four teams are the AI Brain's own (TEAMS.md); the pack in ai-brain.json must hold the same names.
const NAMES = TEAMS4.flatMap((t) => t.employees)
const TEAM_OF = TEAMS4.flatMap((t, i) => t.employees.map(() => i))
const PACK = brain.teams.flatMap((t) => t.employees)
if (NAMES.length !== N || NAMES.some((n) => !PACK.includes(n)) || new Set(NAMES).size !== N) throw new Error('/mastery: the four teams do not match the AI Brain pack')
const TEAMS = TEAMS4.map((t) => ({
  key: t.key, name: t.name, outcome: t.outcome,
  people: t.employees.map((name) => {
    const d = EMPLOYEE_DETAIL[name]
    if (!d) throw new Error(`/mastery: no EMPLOYEE_DETAIL for "${name}"`)
    return { name, i: NAMES.indexOf(name), job: d.job, say: d.say }
  }),
}))
for (const b of BUSINESSES) for (const t of b.tasks) for (const s of t.steps) if (!NAMES.includes(s.who)) throw new Error(`/mastery: simulator names "${s.who}", who is not in the AI Brain pack`)

// The business outcome of each level and the client-side reading of each module
// (owner brief, 31 Dec 2026). Names, order and module mapping stay those of
// levels.ts and curriculum.ts; these lines only say why a client cares.
const OUTCOMES = [
  'Understand the Business Problem',
  'Give AI the Right Context',
  'Build an AI Assistant',
  'Connect and Automate',
  'Build the Application',
  'Test, Secure and Prepare for Launch',
  'Present, Price and Deliver',
]
const FOR_CLIENT: Record<string, [string, string]> = {
  M01: ['Identify a business problem worth solving.', 'The client pays for one clear problem solved, not for a vague AI project.'],
  M02: ['Teach AI how a client’s business operates.', 'The assistant follows the client’s rules and tone instead of guessing.'],
  M03: ['Set up a professional AI development environment.', 'The client’s work lives in one organised project that you can hand over.'],
  M09: ['Build AI that understands business information and customer preferences.', 'Answers come from the client’s own documents, and the assistant says so when it does not know.'],
  M07: ['Create an intelligent assistant for a real business task.', 'One real task is done from start to finish, and a person approves before anything goes out.'],
  M08: ['Connect AI to everyday business operations.', 'Routine emails and sheet updates happen on schedule, without someone having to remember.'],
  M10: ['Connect AI agents to external business tools.', 'The assistant works inside the tools the client already uses, such as the office calendar.'],
  M14: ['Create connected AI teams and serve multiple businesses.', 'Each client’s data stays separate, even when one system serves several clients.'],
  M04: ['Turn a business idea into a working application.', 'The client sees a working app early and reacts to it, instead of reading a specification.'],
  M05: ['Build a professional online presence for a business.', 'Customers get a site they can open on a phone and act on.'],
  M06: ['Manage software professionally and recover changes safely.', 'Every change is recorded, and a bad one can be undone.'],
  M11: ['Find and fix problems before client delivery.', 'A problem like a double booking is caught by you, not by the client’s customers.'],
  M12: ['Protect customer information, access and operating expenses.', 'Customer details stay private, and the monthly bill has a ceiling.'],
  M13: ['Launch a tested application online.', 'The system runs on a public address that the client’s customers can use.'],
  M16: ['Help businesses improve their visibility in AI-powered search.', 'Pages are written so AI assistants can read and quote the business. No ranking is promised.'],
  M15: ['Learn to find prospects, conduct discovery, price projects and prepare proposals.', 'The client gets the scope, the price and the handover in writing before work begins.'],
}
const JOURNEY = LEVELS.map((l, i) => ({
  n: l.n, name: l.name, outcome: OUTCOMES[i],
  promise: l.promise, artefact: l.artefact,
  modules: l.modules.map(moduleLabel),
}))
const CURRICULUM = LEVELS.map((l) => ({
  n: l.n, name: l.name,
  modules: l.modules.map((c) => {
    const m = MASTERY_CURRICULUM.find((x) => x.code === c)!, f = FOR_CLIENT[c]
    if (!f) throw new Error(`/mastery: no client line for ${c}`)
    return { no: moduleLabel(c), title: m.title, line: f[0], client: f[1], outcome: m.outcome, build: m.build }
  }),
}))

// Where the same skills apply. Fictional businesses: illustrations of
// transferable skills, not projects in the curriculum (only the first is the
// worked example of the seven levels).
const g = (n: string) => `/mastery/os/gallery/${n}.webp`
const GALLERY: Solution[] = [
  { flag: 'US', where: 'USA', kind: 'Real estate', name: 'Home Tour App', img: '/mastery/os/maple-house.webp', alt: 'Maple House, a home in Austin, Texas', flagship: true,
    problem: 'Inquiries arrive after office hours, and two buyers are sometimes given the same tour time.',
    solution: 'An assistant that answers from the approved listing, takes a tour request and sends it to staff to confirm.',
    customer: '', business: 'A listing site with a tour request form, and a staff inbox with duplicate checks.',
    skills: ['Job Description', 'Knowledge and memory', 'MCP calendar tool', 'Testing', 'Deployment'] },
  { flag: 'UK', where: 'UK', kind: 'Dental practice', name: 'Appointment Management System', img: g('dental'), alt: 'A bright dental practice reception in London',
    problem: 'The front desk spends the day on the phone moving, confirming and reminding.',
    solution: 'An assistant that offers free slots from the practice calendar and sends reminders. It gives no clinical advice.',
    customer: '', business: 'A booking page and a calendar where every change is logged for the practice manager.',
    skills: ['Approval loop', 'Scheduling', 'MCP calendar tool', 'Security and privacy'] },
  { flag: 'AE', where: 'UAE', kind: 'Property developer', name: 'Property Lead Management System', img: g('marina'), alt: 'A waterfront apartment tower in Dubai Marina at sunset',
    problem: 'Leads arrive in several languages and wait hours for a first answer.',
    solution: 'An assistant that replies in the buyer’s language and asks budget, timeline and unit type before a consultant calls.',
    customer: '', business: 'A lead dashboard with qualified records, sorted for the sales team.',
    skills: ['Context engineering', 'Knowledge base', 'Lead records', 'One agent, many clients'] },
  { flag: 'US', where: 'USA', kind: 'Online shop', name: 'AI Customer Support Assistant', img: g('shop'), alt: 'An online shop owner packing customer orders',
    problem: 'The same order, delivery and returns questions take up the owner’s evenings.',
    solution: 'An assistant that answers from the shop’s policies and order records, and hands anything unusual to a person.',
    customer: '', business: 'A support inbox with drafted replies, and a log of what customers keep asking.',
    skills: ['RAG and memory', 'Tool integration', 'Test sheet', 'Spending limits'] },
]

// The seven resources that ship with the selling module (src/content/mastery/vault).
const KIT: [string, string, string[]][] = [
  ['Client Discovery Sheet', 'Questions to ask before you propose anything', ['The pain', 'The current process', 'The volume']],
  ['Pricing Calculator', 'A way to think a price through', ['Base build price', 'Add for complexity', 'Ongoing costs', 'The retainer decision']],
  ['Proposal Template', 'Six sections on one or two pages', ['The problem', 'The solution', 'Scope']],
  ['Statement of Work', 'A starting point, not legal advice', ['Scope of work', 'Timeline', 'Price and payment', 'Included and excluded']],
  ['Outreach Message Pack', 'Under 80 words, one clear ask', ['WhatsApp', 'LinkedIn', 'Email', 'Follow-up']],
  ['Demonstration Script', 'A structure for a live or recorded demo', ['Frame it', 'The normal path', 'One edge case', 'The ask']],
  ['Getting Paid Guide', 'Receiving payment from clients abroad', ['Local clients', 'International clients', 'What to avoid']],
]

/** Anchors the previous page had, kept so old links still land. */
const Was = ({ ids }: { ids: string }) => ids.split(' ').map((id) => <span key={id} id={id} className="was" />)

export default function MasteryPage() {
  const stories = STUDENT_BUILDS.map((v) => ({ ...v, src: bunnyConfigured && v.guid ? `/api/video/${v.guid}` : null }))
  const shots = masteryProof.shots.filter((x) => existsSync(join(process.cwd(), 'public', x.file)) && existsSync(join(process.cwd(), 'public', x.full)))
  const enrol = (section: number, location: string, cls = 'os-btn solid') => <EnrolButton href={ENROL} section={section} location={location} className={cls} />
  const zara = (section: number, location: string, text: string, cls = 'os-btn line') => <WhatsAppButton href={ZARA} section={section} location={location} className={cls}>{text}</WhatsAppButton>
  return (
    <div className={`os ${display.variable} ${mono.variable}`} id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(masterySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'AI Agent Mastery', path: '/mastery' }])) }} />
      <a className="os-skip" href="#main">Skip to content</a>
      <Nav enrol={enrol(0, 'os_nav', 'os-btn solid sm')} zara={zara(0, 'os_menu', 'Talk to Zara on WhatsApp')} />
      <StageHost names={NAMES} teams={TEAM_OF}>
      <main id="main">

        <header id="hero" className="hero hero-x">
          <div className="wrap hero-copy">
            <p className="hero-id">AI Brain + {N} AI Employees</p>
            <h1><span>Build AI-Powered</span> <span>Business Solutions for</span> <span>International Clients.</span></h1>
            <p className="hero-hl">Let Your AI Employees Do the Work.</p>
            <p className="hero-sub"><span>You provide the right context.</span> <span>Your AI agents execute the tasks.</span> <span>You review and deliver.</span></p>
            <div className="btns">
              <a className="os-btn solid" href="#simulator">Run Your AI Company <span aria-hidden="true">→</span></a>
              <a className="os-btn line" href="#proof">See Our Results</a>
            </div>
          </div>
          <HeroBrain />
          <div className="wrap flow">
            <ol aria-label="How the work happens">
              <li>You Provide Context</li><li>AI Brain Assigns Tasks</li><li>AI Employees Execute</li><li>You Review and Deliver</li>
            </ol>
            <ul className="flow-work" aria-label="Examples of finished work">
              <li className="f-ad"><Image src="/mastery/os/maple-poster.webp" alt="An advertisement for Maple House" width={1080} height={1350} sizes="96px" /><span>Advertisement</span></li>
              <li className="f-site"><Image src="/mastery/os/maple-house.webp" alt="" width={1600} height={1000} sizes="160px" /><b>Maple House</b><small>Request a tour</small><span>Website</span></li>
              <li className="f-chat"><q>Can I visit Maple House this Saturday at 4 PM?</q><span>Customer inquiry</span></li>
              <li className="f-app"><b>Book a tour</b><p><em>11 am</em><em className="on">4 pm</em></p><strong>Request sent</strong><span>Working app</span></li>
              <li className="f-dash"><p><b>Sara</b><em>Waiting</em></p><p><b>Sat 4 pm</b><i>Maple House</i></p><p><b>Follow-up</b><i>Sunday</i></p><span>Business dashboard</span></li>
            </ul>
            <p className="flow-note">Examples from the course demo. Juniper Realty is a fictional client.</p>
          </div>
        </header>

        <section id="proof" className="wrap proof3" aria-labelledby="proof-h">
          <div className="head"><h2 id="proof-h">We Built Our Business With the Same AI System We Teach You.</h2>
            <p>Over six months, we used AI Employees to create content, manage inquiries, support customers and run our business.</p></div>
          <dl>
            <div><dd>{masteryProof.revenue.display}</dd><dt>{masteryProof.revenue.label}</dt></div>
            <div><dd>{masteryProof.students.display}</dd><dt>{masteryProof.students.label}</dt></div>
            <div><dd>{masteryProof.views.display}</dd><dt>{masteryProof.views.label}</dt></div>
          </dl>
          <ProofShots shots={shots.map((x) => ({ ...x }))} />
          <p className="fine">Actual DSP business results. Individual results vary. Revenue and enrolment are all-time totals from the DSP business report; views are from {masteryProof.views.source}.</p>
        </section>

        <section id="context" className="wrap" aria-labelledby="cx-h">
          <div className="head"><h2 id="cx-h">The Better the Context, the Better the Work.</h2>
            <p>One job, asked two ways. Switch between them and watch the draft change.</p></div>
          <ContextDemo />
        </section>

        <section id="ai-team" className="wrap" aria-labelledby="team-h"><Was ids="why" />
          <div className="head"><h2 id="team-h">One AI Brain. {N} AI Employees. Four Specialized Teams.</h2>
            <p>Your AI Brain holds your business, your voice and your goals. Every AI Employee reads it before starting work, and checks with you before anything goes out.</p></div>
          <Workforce teams={TEAMS} work={{
            attention: <figure className="wk wk-ad"><Image src="/mastery/os/maple-poster.webp" alt="A campaign poster for Maple House with tour times" width={1080} height={1350} sizes="(max-width: 900px) 150px, 190px" /><figcaption><b>Campaign poster</b>Poster Designer, from the Content Creator&apos;s copy.<small>Example for a fictional client</small></figcaption></figure>,
            clients: <figure className="wk wk-doc"><div><small>Proposal · Example</small><b>Juniper Realty</b><p><span>Need</span>Buyers ask at night, and staff lose track of requests.</p><p><span>Scope</span>Booking website with a request inbox.</p><p className="t"><span>Example total</span>$1,200</p></div><figcaption><b>Client proposal</b>Proposal Writer, from the call notes.<small>Example for a fictional client</small></figcaption></figure>,
            deliver: <figure className="wk wk-site"><div><Image src="/mastery/os/maple-house.webp" alt="" width={1600} height={1000} sizes="(max-width: 900px) 220px, 280px" /><b>Maple House</b><small>Saturday tours</small><p><em>11 am</em><em className="on">4 pm</em></p><strong>Request this time</strong></div><figcaption><b>Working listing page</b>Software Engineer, in the Brand Designer&apos;s colours.<small>Example for a fictional client</small></figcaption></figure>,
            run: <figure className="wk wk-run"><div><p className="rp"><small>Draft reply · needs your yes</small>Hi Sara, your Saturday 4 pm tour is confirmed. Reply here if you need to change it.</p><ul><li><b>11:00</b>Tour, Maple House</li><li><b>4:00</b>Tour, Maple House (Sara)</li><li><b>Sun</b>Follow-up messages</li></ul></div><figcaption><b>Reply and day plan</b>Customer Support and the Personal Assistant.<small>Example for a fictional client</small></figcaption></figure>,
          }} />
          <div className="eng" id="software-engineer">
            <div><p className="sx-kicker">Inside the Deliver the Work team</p>
              <h3>Your AI Software Team, Inside One AI Employee.</h3>
              <p>The Software Engineer takes a client requirement to a working application by playing ten roles in order. You say &ldquo;go&rdquo; at three gates. These are roles inside one AI Employee, not ten more employees.</p></div>
            <ol className="eng-path" aria-label="From a client requirement to a working application">
              {['Client requirements', 'Application architecture', 'Database structure', 'Working application', 'Testing report', 'Security checks', 'Deployment preparation', 'Client handover'].map((x, i) => <li key={x}><i>{i + 1}</i>{x}</li>)}
            </ol>
            <details className="fold"><summary>See all ten roles</summary>
              <ol className="eng-roles">{DEV_ROLES.map(([role, gives], i) => <li key={role}><i>{String(i + 1).padStart(2, '0')}</i><b>{role}</b><span>hands over {gives.charAt(0).toLowerCase() + gives.slice(1)}</span></li>)}</ol>
            </details>
          </div>
        </section>

        <section id="simulator" className="sim-sec" aria-labelledby="sim-h">
          <div className="wrap">
            <div className="head"><h2 id="sim-h">Give Your AI Employees a Job. Watch Them Deliver.</h2><p>Choose a business, provide the context and see how your AI team works together. The last step is yours.</p></div>
            <Simulator names={NAMES} enrolHref={ENROL} />
          </div>
        </section>

        <section id="levels" aria-labelledby="lev-h"><Was ids="client story change" />
          <div className="wrap tour">
            <div className="tour-head">
              <h2 id="lev-h"><em>Build a Home Tour App</em></h2>
              <p className="lede">Turn One Simple Customer Inquiry Into a Complete AI-Powered Business Solution for International Clients.</p>
            </div>
            <div className="brief">
              <figure>
                <Image src="/mastery/os/maple-house.webp" alt="Maple House, the home Juniper Realty is showing in Austin, Texas" width={1600} height={1000} sizes="(max-width: 900px) 100vw, 620px" />
                <figcaption>Maple House · Austin, Texas<small>Fictional client scenario · AI-generated image</small></figcaption>
              </figure>
              <div className="brief-paper">
                <p className="brief-brand"><i aria-hidden="true">J</i><span><b>Juniper Realty</b><small>Austin, Texas, USA</small></span><em>Your client</em></p>
                <p className="brief-story">Meet Sara, a potential homebuyer in Austin, Texas. She finds a property online and sends a message after business hours.</p>
                <blockquote><p>Hi, can I visit Maple House this Saturday at 4 PM?</p></blockquote>
                <p className="brief-task"><span>Your assignment</span>Build the system that answers her, records the request and lets staff confirm it.</p>
              </div>
            </div>
            <h3 className="sub-h">Follow Sara&apos;s request through the finished solution</h3>
            <SaraStory />
            <details className="fold"><summary>What changes for the business</summary><BeforeAfter /></details>
            <h3 className="sub-h">Now build it, one level at a time</h3>
            <p className="tour-say">Seven levels, each with a short demo you run yourself. <a href="#curriculum">Skip to the modules</a></p>
          </div>
          <Journey levels={JOURNEY} />
        </section>

        <section id="curriculum" className="wrap" aria-labelledby="cur-h"><Was ids="modules" />
          <div className="head"><h2 id="cur-h">16 Practical Modules. One Complete Business Solution.</h2>
            <p>Choose a level, then open a module to see what you learn, what you build and how a business can use it. About {mastery.lectureHours} hours of lessons today, plus {mastery.bonusHours} hours of bonus classes. <Link href="/mastery/curriculum">The full curriculum on one page</Link></p></div>
          <Curriculum levels={CURRICULUM} />
        </section>

        <section id="gallery" className="wrap" aria-labelledby="ga-h"><Was ids="sell" />
          <div className="head"><h2 id="ga-h">What Could You Build for Your Clients?</h2>
            <p>The same skills, four kinds of business. The first is the project above. The other three show where the skills transfer; they are not projects in the curriculum.</p></div>
          <Gallery items={GALLERY} />
          <details className="fold"><summary>How Module 16 teaches you to sell it</summary>
            <p className="fold-say">Two recorded lessons, The AI Lead Generation Machine and 10 Ways to Find Clients Worldwide, and seven working documents you fill in for a real business. The course teaches the method. It does not promise clients, jobs or income.</p>
            <ul className="kit" aria-label="The seven documents in Module 16">
              {KIT.map(([name, what, parts], i) => (
                <li key={name}><span className="kit-n">{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{what}</p><ol>{parts.map((x) => <li key={x}>{x}</li>)}</ol></li>
              ))}
            </ul>
            <SellPath />
          </details>
          <p className="fine">Fictional businesses, shown as illustrative examples. Photographs are AI-generated.</p>
        </section>

        {welcomeEmbedPath && (
          <section id="welcome" className="film" aria-labelledby="film-h">
            <div className="wrap"><div className="head"><h2 id="film-h">Now see the real one.</h2><p>Sardar shows the AI Brain, the {N} AI Employees doing real work, and the course inside the student dashboard. Recorded, in Urdu and English.</p></div></div>
            <div className="film-frame">
              <LazyEmbed src={welcomeEmbedPath} title="Build your AI Brain and AI Employees with DSP AI Agent Mastery" poster={mastery.welcomePoster ?? undefined} load="click" />
            </div>
          </section>
        )}

        <section id="students" className="students" aria-labelledby="st-h">
          <div className="wrap">
            <div className="head"><h2 id="st-h">They started where you are.</h2><p>Real students, on camera, saying what they built. The words beside each video are theirs.</p></div>
            <ul className="reel">
              {stories.map((v) => (
                <li key={v.name} data-wide={!v.portrait || undefined}>
                  {v.src && <LazyEmbed src={v.src} title={`${v.built}. ${v.name}, DSP student story`} caption={v.built} portrait={Boolean(v.portrait)} load="click" className="reel-v" />}
                  <h3>{v.name}<span>{v.where}</span></h3>
                  <p>{v.line}</p>
                </li>
              ))}
            </ul>
            <p className="fine">Results depend on the work each student puts in.</p>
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

        <section id="graduation" className="wrap" aria-labelledby="gr-h"><Was ids="portfolio certificates" />
          <div className="head"><h2 id="gr-h">Graduate With Something You Can Show a Client.</h2><p>{mastery.graduationDefinition}</p></div>
          <CaseFile items={DELIVERABLES.map(({ n, name, accepted }) => ({ n, name, accepted }))} />
          <div className="cert">
            <figure><Image src="/mastery/cert-dsp-master.jpg" alt="DSP AI Agent Mastery certificate with its verification address" width={1366} height={928} sizes="(max-width: 900px) 100vw, 660px" /></figure>
            <div>
              <h3 className="cert-h">A certificate that links to your live project.</h3>
              <p>Issued when you pass the Graduation Challenge; it is earned, not automatic. Its verification page shows your result, your live project and your repository. DSP&apos;s own certificate, not an accredited qualification.</p>
              <h3>Along the way, three completion badges issued by Anthropic (Claude Academy)</h3>
              <ul>
                {[['cert-claude-101', 'Claude 101'], ['cert-claude-code-101', 'Claude Code 101'], ['cert-claude-cowork', 'Introduction to Claude Cowork']].map(([f, t]) => (
                  <li key={f}><Image src={`/mastery/${f}.jpg`} alt="" width={150} height={101} sizes="150px" /><span>{t}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <details className="fold"><summary>How the {RUBRIC_TOTAL} marks are given</summary>
            <div className="grad">
              <ol className="grad-steps">
                <li><b>Complete the lessons</b><p>Watching a lesson moves your progress. It earns no badge.</p></li>
                <li><b>Earn level badges</b><p>Each of the {LEVELS.length} levels ends in a gate: something you made, plus a short check. Badges are learning milestones, not qualifications.</p></li>
                <li><b>Pass the Graduation Challenge</b><p>Your own project with twelve deliverables, reviewed by the DSP team. Only this earns the certificate.</p></li>
              </ol>
              <div className="marks">
                <ul>{RUBRIC.map((c) => <li key={c.n}><span>{c.name}</span><i style={{ width: `${c.max * 6}%` }} /><b>{c.max}</b></li>)}</ul>
                <p>{BANDS.map((b) => `${b.name} ${b.range}`).join(' · ')}. Below {BANDS[0].range.split(' ')[0]} you revise and resubmit, with no limit and no fee.</p>
              </div>
            </div>
          </details>
          <p className="fine">The brief and the rubric are public: <Link href="/mastery/graduation">read the full rubric, the pass rules and the review procedure</Link>.</p>
        </section>

        <section id="price" className="wrap price" aria-labelledby="pr-h"><Was ids="pricing included support" />
          <div>
            <h2 id="pr-h">One payment. Everything. For as long as the programme exists.</h2>
            <ul className="incl">
              <li><b>Yours immediately</b> Module 1 and your dashboard. The AI Brain with {N} AI Employees and the 15-step AI Branding System unlock when you finish Module 1, and install in under 25 minutes.</li>
              <li><b>What you build</b> {mastery.modules} modules in {LEVELS.length} levels, from your first AI instruction to a deployed system</li>
              <li><b>Days 1 to 30</b> A personal supervisor, from the AI Brain install to your first level badges. Most students reach Level 2 or 3 inside the 30 days; the remaining levels are at your own pace.</li>
              <li><b>After day 30</b> A live debugging session with Sardar every weekend, Ustad the AI tutor at any hour, and the DSP WhatsApp group</li>
              <li><b>Graduation</b> The Graduation Challenge, reviewed against the published rubric</li>
              <li><b>Access</b> Lifetime: every new and re-recorded lesson included, for as long as DSP offers the programme</li>
            </ul>
            <p className="three-prices"><b>Three different prices appear on this page.</b> The course fee, here, is the only payment DSP takes. The tools&apos; prices below are the vendors&apos; own. The project prices in the demos are illustrations of client work, not earnings and not this fee.</p>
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
            <h2 id="en-h">Ready to Lead Your Own AI Workforce?</h2>
            <p className="end-three">Give AI the right context. Build real solutions. Deliver professional work to international clients.</p>
            <div className="btns"><EnrolButton href={ENROL} section={16} location="os_final" className="os-btn solid">Join DSP AI Mastery</EnrolButton>{zara(16, 'os_final', 'Talk to Zara on WhatsApp')}</div>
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
  )
}
