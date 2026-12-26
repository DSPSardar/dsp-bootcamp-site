/** AI Integration + AI Automation (owner, 26 Dec 2026): the two things people
 *  search Google and ask ChatGPT for, shown large, straight after the hero on
 *  `/` and `/mastery`. One component, so the two pages never disagree.
 *
 *  Each card opens with the question a visitor types and a one-paragraph
 *  answer, the passage an answer engine lifts. What is taught comes from the
 *  two M08 classes (module 06 in the visitor's numbering). No price, no
 *  "course" and no enrolment wording in here: it also renders on `/`. The
 *  page passes its own button as `children`. The day in the second visual is
 *  an example and is labelled as one. */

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

/** The pill above the hero label: the first thing on the page. */
export function IntegrationAutomationPill() {
  return (
    <a className="ia-pill" href="#ai-integration-automation">
      <b>New</b><span>AI Integration + AI Automation</span><i aria-hidden="true">↓</i>
    </a>
  )
}

export default function IntegrationAutomation({ children }: { children: React.ReactNode }) {
  return (
    <section id="ai-integration-automation" className="ia"><div className="wrap">
      <p className="ia-kicker">Looking for AI integration or AI automation?</p>
      <h2 className="ia-h"><span>AI Integration.</span> <span className="ia-accent">AI Automation.</span></h2>
      <p className="ia-sub">You learn both here, in Urdu, with no code.</p>

      <div className="ia-grid">
        <article className="ia-card">
          <div className="ia-visual ia-hub" aria-hidden="true">
            <svg viewBox="0 0 400 220" preserveAspectRatio="none">
              <path d="M200 110 70 42M200 110 330 42M200 110 70 178M200 110 330 178" />
            </svg>
            <span className="ia-core">AI Brain</span>
            {TOOLS.map((t) => <span className="ia-tool" key={t}>{t}</span>)}
          </div>
          <p className="ia-label">AI INTEGRATION</p>
          <h3>Connect AI to your business tools.</h3>
          <h4>What is AI integration?</h4>
          <p className="ia-answer">{AI_INTEGRATION_ANSWER}</p>
          <ul>
            <li>Connect your AI Brain to your tools</li>
            <li>APIs and MCP, explained in simple words</li>
            <li>Keep your keys and passwords safe</li>
          </ul>
        </article>

        <article className="ia-card">
          <div className="ia-visual ia-day">
            <p>An example day</p>
            <ol>
              {DAY.map(([time, job]) => <li key={time}><b>{time}</b><span>{job}</span></li>)}
            </ol>
          </div>
          <p className="ia-label">AI AUTOMATION</p>
          <h3>Make the work happen on its own.</h3>
          <h4>What is AI automation?</h4>
          <p className="ia-answer">{AI_AUTOMATION_ANSWER}</p>
          <ul>
            <li>Give your AI Employees a schedule</li>
            <li>Turn a task you repeat into one that runs itself</li>
            <li>Keep the final yes in your hands</li>
          </ul>
        </article>
      </div>

      <p className="ia-line">Integration gives your AI <em>access</em>. Automation makes it <em>act</em>.</p>
      <div className="cta-row ia-cta">{children}</div>
    </div></section>
  )
}
