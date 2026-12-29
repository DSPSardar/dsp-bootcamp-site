import brain from '@/content/mastery/ai-brain.json'

/** AI Integration + AI Automation (owner, 26 to 27 Dec 2026): the two things
 *  people search Google and ask ChatGPT for, shown large, straight after the
 *  hero on `/` and `/mastery`. One component, so the two pages never disagree.
 *
 *  Owner's structure (27 Dec 2026): one system in two parts. Part 1 is the
 *  automation system itself, the AI Brain with its AI Employees: download it
 *  and put it to work. Part 2 is learning AI integration and AI automation
 *  step by step, from idea to live production. The two parts stay in
 *  separate cards, like everywhere else on /mastery.
 *
 *  Never label this "new": the AI Brain with its AI Employees IS AI
 *  automation, and DSP has taught it from day one. No price, no "course" and
 *  no enrolment wording in here: it also renders on `/`. The page passes its
 *  own buttons as `children`. The day in the first visual is an example and
 *  is labelled as one. */

// The employee count comes from the AI Brain pack, never typed by hand.
const N = brain.pack.employees

/** The definitions, shared with the homepage FAQ and its FAQPage JSON-LD. */
export const AI_INTEGRATION_ANSWER =
  'AI integration means connecting AI to the tools you already use, such as your email, calendar and sheets. The AI can then read and update your real work, instead of only talking in a chat.'
export const AI_AUTOMATION_ANSWER =
  'AI automation means the work starts by itself. You set a schedule, the AI follows your instructions, and you check the result. Nobody has to ask it each time.'

const TOOLS = ['Email', 'Calendar', 'Sheets', 'Files'] as const
const DAY: readonly (readonly [string, string])[] = [
  ['9:00', 'Morning brief is ready'],
  ['10:00', 'New leads checked'],
  ['11:00', 'Replies drafted'],
  ['You', 'Read and approve'],
]
const USE: readonly string[] = [
  'Download your AI Brain after Module 1.',
  'Install it in Claude in under 25 minutes. Your supervisor helps you.',
  'Put them to work: posts, posters, leads, follow-ups and proposals.',
]
const PATH: readonly (readonly [string, string])[] = [
  ['Idea', 'Pick one real task in a real business.'],
  ['Integrate', 'Connect AI to the tools, with APIs and MCP.'],
  ['Automate', 'Put it on a schedule, so the work starts by itself.'],
  ['Test and secure', 'Check every result. Protect your keys and data.'],
  ['Live', 'Deploy it, running like a real product.'],
]

/** The pill above the hero label: the first thing on the page. */
export function IntegrationAutomationPill() {
  return (
    <a className="ia-pill" href="#ai-integration-automation">
      <span>AI Integration + AI Automation</span><i aria-hidden="true">↓</i>
    </a>
  )
}

export default function IntegrationAutomation({ children }: { children?: React.ReactNode }) {
  return (
    <section id="ai-integration-automation" className="ia"><div className="wrap">
      <p className="ia-kicker">Looking for AI integration or AI automation?</p>
      <h2 className="ia-h"><span>AI Integration.</span> <span className="ia-accent">AI Automation.</span></h2>
      <p className="ia-sub">The two skills every business is looking for. We have taught both from day one, as one system: the AI team you use, and the skill of building it.</p>

      <div className="ia-grid">
        <article className="ia-card">
          <div className="ia-visual ia-day">
            <p>An example day</p>
            <ol>
              {DAY.map(([time, job]) => <li key={time}><b>{time}</b><span>{job}</span></li>)}
            </ol>
          </div>
          <p className="ia-label">YOUR AI AUTOMATION SYSTEM</p>
          <h3>Download it. Put it to work.</h3>
          <p className="ia-answer">Your AI Brain with {N} AI Employees is a complete AI automation system, already built. You do not start from zero. You download it, install it, and give your first task the next day.</p>
          <ol className="ia-steps">
            {USE.map((s) => <li key={s}><span>{s}</span></li>)}
          </ol>
          <p className="ia-close">They do the work. You give the final yes.</p>
          <a className="ia-go" href="#part-1">See your {N} AI Employees ↓</a>
        </article>

        <article className="ia-card">
          <div className="ia-visual ia-hub" aria-hidden="true">
            <svg viewBox="0 0 400 220" preserveAspectRatio="none">
              <path d="M200 110 70 42M200 110 330 42M200 110 70 178M200 110 330 178" />
            </svg>
            <span className="ia-core">AI Brain</span>
            {TOOLS.map((t) => <span className="ia-tool" key={t}>{t}</span>)}
          </div>
          <p className="ia-label">BUILD IT YOURSELF</p>
          <h3>From idea to live production, step by step.</h3>
          <p className="ia-answer">Then you learn how this system is made, so you can build one for any business. AI integration and AI automation, in Urdu, with no code.</p>
          <ol className="ia-steps">
            {PATH.map(([name, line]) => <li key={name}><span><b>{name}.</b> {line}</span></li>)}
          </ol>
          <p className="ia-close">You describe it. AI writes the code. You ship it.</p>
          <a className="ia-go" href="#part-2">See your build path ↓</a>
        </article>
      </div>

      <div className="ia-defs">
        <div><h3>What is AI integration?</h3><p>{AI_INTEGRATION_ANSWER}</p></div>
        <div><h3>What is AI automation?</h3><p>{AI_AUTOMATION_ANSWER}</p></div>
      </div>

      <p className="ia-line">Integration gives your AI <em>access</em>. Automation makes it <em>act</em>.</p>
      {children && <div className="cta-row ia-cta">{children}</div>}
    </div></section>
  )
}
