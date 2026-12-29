/** V4 · the build path in section 4, Part 2 of /mastery (owner copy, 19 Dec
 *  2026). Six steps joined by a thin line: a row on desktop, a column on a
 *  phone. No images.
 *
 *  Step names and lines are the owner's, word for word. The module numbers
 *  are the ones a visitor sees in the "See full curriculum" accordion just
 *  below (01 to 16, teaching order), not the internal M-codes the copy file
 *  used (owner agreed, 19 Dec 2026). Steps reordered on 27 Dec 2026 to follow
 *  the five-part teaching order; the words are unchanged. If the accordion order changes, change
 *  these with it. */
const STEPS: readonly { name: string; line: string; modules: string; live?: boolean }[] = [
  { name: 'Chatbot', line: 'An assistant that answers your customers.', modules: 'Modules 5–6' },
  { name: 'AI agent', line: 'An agent that remembers, searches your documents and uses tools.', modules: 'Modules 4, 7' },
  { name: 'Multi-agent system', line: 'Several agents working together to run a business process.', modules: 'Module 8' },
  { name: 'Website', line: 'Your first site, live on the internet.', modules: 'Modules 9–10' },
  { name: 'Web app', line: 'Real software from a description, every change saved on GitHub.', modules: 'Module 11' },
  { name: 'Tested, secured and deployed', line: 'Checked, protected and running live, like a real product.', modules: 'Modules 12–14', live: true },
]

export default function BuildPath() {
  return (
    <ol className="buildpath">
      {STEPS.map((s, i) => (
        <li key={s.name}>
          <span className="bp-n" aria-hidden="true">{i + 1}</span>
          <b>{s.name}{s.live && <span className="bp-live">LIVE</span>}</b>
          <span className="bp-line">{s.line}</span>
          <span className="bp-mod">{s.modules}</span>
        </li>
      ))}
    </ol>
  )
}
