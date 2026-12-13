// src/components/site/OneSystem.tsx: the "one person, an AI Brain, N AI
// Employees" message as shared blocks (owner instruction, 13 Dec 2026), so
// every page that sells Mastery says it in the same words as /mastery.
// The employee count comes from ai-brain.json and is never typed.
import Link from 'next/link'
import brain from '@/content/mastery/ai-brain.json'
import { mastery } from '@/config/site'
import '@/app/one-system.css'

const N = brain.pack.employees

/** The employees a student uses every day. Names must match ai-brain.json. */
export const DAILY_EMPLOYEES: ReadonlySet<string> = new Set(['Outreach Expert', 'Proposal Writer', 'Follow-up Manager', 'Content Creator', 'Poster Designer', 'Video Editor', 'SEO & AI Search Specialist', 'Personal Assistant', 'Customer Support'])

export function TwoPaths({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  return (
    <div className={`osb-two osb-${theme}`}>
      <p className="osb-title">Two ways it pays · Same system. Two paths.</p>
      <div className="osb-grid">
        <div><span className="osb-pk">Path 1</span><p className="osb-h">Run a full marketing company on your own.</p><p className="osb-p">Take clients, deliver the work of a team and keep the costs of one person.</p></div>
        <div><span className="osb-pk">Path 2</span><p className="osb-h">Bring the skills top companies pay the most for.</p><p className="osb-p">Walk into a job as the person who can run a team of AI Employees.</p></div>
      </div>
    </div>
  )
}

/** Light card for guide pages and company pages. */
export function OneSystemBlock() {
  return (
    <aside className="osb-block osb-light" aria-label="DSP AI Agent Mastery in one look">
      <p className="osb-title">DSP AI Agent Mastery</p>
      <h2 className="osb-head">One person. An AI Brain. {N} AI Employees.</h2>
      <p className="osb-lead">The same system DSP runs on every day. You install the AI Brain once, and {N} AI Employees work from your own business details.</p>
      <TwoPaths theme="light" />
      <ul className="osb-list">
        <li>A supervisor with you for 30 days</li>
        <li>Sardar Ghaffar on WhatsApp to debug your project</li>
        <li>{mastery.modules} modules to build and sell AI agents yourself</li>
      </ul>
      <Link className="btn btn-primary" href={mastery.url}>See AI Agent Mastery</Link>
    </aside>
  )
}

/** The six-step working day. Mastery shell only (uses its grid and cards). */
export function WorkingDay() {
  return (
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
  )
}
