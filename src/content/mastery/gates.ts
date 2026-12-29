// src/content/mastery/gates.ts — the level gates of DSP AI Agent Mastery 2027.
//
// A level badge is earned at its GATE, never by watch-time (owner decision, 30 Dec 2026;
// docs/mastery-2027/D §3, I). A gate is: (1) a 10-question check, marked by the server,
// pass ≥ PASS_MARK, unlimited attempts; (2) the level's artefacts as links; (3) a
// self-assessed checklist the student ticks. The DSP team reviews the artefacts in
// /app/admin/gates and approves, which awards the badge.
//
// Only the levels listed in GATES have a live gate. Level 1 and Level 2 first
// (owner, 30 Dec 2026); a level without a gate keeps awarding its badge on module
// completion until its gate exists (see src/lib/mastery/gates.ts).
//
// Every question's answer comes from the module's own vault file, named in `src`,
// so a student can look it up. Never ask what the lessons do not teach.
import { LEVELS } from './levels'

export const PASS_MARK = 7

export type GateArtefact = {
  key: string
  label: string
  /** What the reviewer will look for. */
  hint: string
  required: boolean
}
export type GateQuestion = {
  q: string
  options: readonly [string, string, string]
  /** Index into options. Never send this to the browser. */
  answer: 0 | 1 | 2
  /** The vault file that teaches it. */
  src: string
}
export type Gate = {
  level: number
  artefacts: readonly GateArtefact[]
  checklist: readonly string[]
  check: readonly GateQuestion[]
}

export const GATES: readonly Gate[] = [
  {
    level: 1,
    artefacts: [
      { key: 'idea_filter', required: true, label: 'Your Agent Idea Filter sheet',
        hint: 'Five ideas scored 1–5 on all five questions, one chosen, with who it serves and what "done" looks like. A Drive, PDF or image link.' },
      { key: 'jd', required: true, label: 'Your Job Description v2 with three test inputs',
        hint: 'All seven parts filled, three real inputs you ran, the outputs, and one line on what you changed after testing. A Drive, PDF or doc link.' },
    ],
    checklist: [
      'I scored five ideas on all five Idea Filter questions and chose one.',
      'My chosen idea names one specific user and the exact output that means "done".',
      'My Job Description has all seven parts: Role, Goal, Audience, Tone, Steps, Rules, Examples.',
      'I ran three real test inputs, including one difficult or off-topic one, and saved the outputs.',
      'At least one "must never" rule was tested and held.',
    ],
    check: [
      { q: 'At its core, what does a large language model (LLM) do?', src: 'M01/AI-in-One-Page.md',
        options: ['Looks the answer up in a database', 'Predicts the next token from the context it is given', 'Browses the internet for every answer'], answer: 1 },
      { q: 'What turns a chatbot into an AI Employee?', src: 'M01/DSP-AI-Glossary.md',
        options: ['A bigger model', 'A Job Description, tools, a loop and an approval gate', 'A faster laptop'], answer: 1 },
      { q: 'The Agent Idea Filter has how many questions, scored how?', src: 'M01/Agent-Idea-Filter.md',
        options: ['Five questions, each scored 1 to 5', 'Ten yes/no questions', 'Three questions, each scored 1 to 10'], answer: 0 },
      { q: 'Which idea passes the Idea Filter?', src: 'M01/Agent-Idea-Filter.md',
        options: ['"An agent that manages my whole business"', '"An agent that gives legal advice"', '"A clinic agent that qualifies a lead, books a slot and sends a reminder"'], answer: 2 },
      { q: '"Safe to automate" on the Idea Filter means:', src: 'M01/Agent-Idea-Filter.md',
        options: ['Nothing in the task needs a human judgment call with legal, medical, financial or safety risk', 'The agent never makes mistakes', 'It runs on a password-protected laptop'], answer: 0 },
      { q: 'The seven parts of the 7-Part Job Description are:', src: 'M02/7-Part-JD-Template.md',
        options: ['Role, Goal, Audience, Tone, Steps, Rules, Examples', 'Name, Price, Menu, Hours, Phone, Email, Logo', 'Prompt, Model, Temperature, Tokens, Tools, Memory, Output'], answer: 0 },
      { q: 'In the RULES part, which line belongs under "You must NEVER"?', src: 'M02/7-Part-JD-Template.md',
        options: ['Confirm before finalising an order or booking', 'Take an irreversible action without confirming with the user first', 'Stay within your defined scope'], answer: 1 },
      { q: '"Context beats prompts" means:', src: 'M02 lecture 1',
        options: ['One clever line is enough if it is clever enough', 'The facts, files and rules you give the model matter more than clever wording', 'Longer prompts are always better'], answer: 1 },
      { q: 'A token is roughly:', src: 'M01/DSP-AI-Glossary.md',
        options: ['One page of text', 'About three-quarters of a word', 'One full sentence'], answer: 1 },
      { q: 'Why test a Job Description with three real inputs before using it?', src: 'M02/Prompt-Iteration-Log.md',
        options: ['To find where it breaks before a customer does, including the edge case', 'Because Claude needs three messages to start', 'To use up the free credits'], answer: 0 },
    ],
  },
  {
    level: 2,
    artefacts: [
      { key: 'toolkit', required: true, label: 'Toolkit proof',
        hint: 'Screenshots of your accounts from the Setup Checklist and of your installed AI Brain passing its read/write test. One Drive folder or PDF link.' },
      { key: 'grounding', required: true, label: 'Knowledge file and grounding sheet',
        hint: 'Your knowledge file plus at least five questions answered from it, with the source fact for each, and one deliberate "not in the files" question that the Employee answered honestly.' },
      { key: 'memory_demo', required: false, label: 'Memory demo (optional)',
        hint: 'A recording of up to 60 seconds where a second session remembers the customer from the first.' },
    ],
    checklist: [
      'Every account on the Setup Checklist exists and I have signed in to each.',
      'My API key lives in a .env file, never in code, a chat or a screenshot.',
      'My AI Brain is installed in a Claude Project and passed its read/write test.',
      'My knowledge file is chunked one topic per entry, with no duplicated facts.',
      'Every grounded answer on my sheet points to a real fact; the unanswerable question got "not in my files".',
    ],
    check: [
      { q: 'Where does your Anthropic API key go?', src: 'M03/Setup-Checklist.md',
        options: ['Pasted into the chat so Claude remembers it', 'In a .env file, never in code or chat', 'In the RULES part of the Job Description'], answer: 1 },
      { q: 'The five items on the Setup Checklist are:', src: 'M03/Setup-Checklist.md',
        options: ['Claude.ai, Anthropic Console with an API key, Claude Code, GitHub, Vercel', 'ChatGPT, Gemini, Copilot, Notion, Zapier', 'Windows, Mac, Linux, iOS, Android'], answer: 0 },
      { q: 'Which account do you sign up for with "Continue with GitHub" so the two are linked?', src: 'M03/Setup-Checklist.md',
        options: ['Vercel', 'WhatsApp Business', 'Google Drive'], answer: 0 },
      { q: 'A Claude Project is used to:', src: 'M03 build project',
        options: ['Give your AI Brain a home where its files and instructions persist across chats', 'Buy more tokens', 'Replace GitHub'], answer: 0 },
      { q: 'Rung 1 of the Memory Ladder is:', src: 'M09/Memory-Ladder-Diagram.md',
        options: ['A database with one record per customer', 'The context window: the current conversation only', 'A PDF attached for one session'], answer: 1 },
      { q: '"Answer from a 200-item price list that changes weekly" is which rung?', src: 'M09/Memory-Ladder-Diagram.md',
        options: ['Rung 1, context', 'Rung 3, retrieval (RAG)', 'Rung 2, files'], answer: 1 },
      { q: 'Recalling a specific customer\u2019s last three orders the next time they message needs:', src: 'M09/Memory-Ladder-Diagram.md',
        options: ['Rung 4, a persistent store', 'A longer prompt', 'Rung 2, files'], answer: 0 },
      { q: 'A grounded answer is one that:', src: 'M09/The-Smart-Library-Overview.md',
        options: ['Sounds confident', 'Can be traced to a fact in the knowledge base', 'Is short'], answer: 1 },
      { q: 'Which must never be stored in customer memory for a Pakistani client?', src: 'M09/Knowledge-Base-Formatting-Guide.md',
        options: ['Their first name', 'Their last order', 'Their CNIC number'], answer: 2 },
      { q: 'The Employee says "I don\u2019t know" for a fact that IS in your file. Check first:', src: 'M09/Knowledge-Base-Formatting-Guide.md',
        options: ['Whether the file is really in the knowledge and chunked one topic per entry', 'Your internet speed', 'The model\u2019s temperature setting'], answer: 0 },
    ],
  },
] as const

/** The gate for a level, or null while that level still awards its badge on completion. */
export const gateFor = (level: number) => GATES.find((g) => g.level === level) ?? null

// Build-time guards: a gate for a level that does not exist, or a malformed check, fails the build.
for (const g of GATES) {
  if (!LEVELS.some((l) => l.n === g.level)) throw new Error(`gates.ts: no level ${g.level}`)
  if (g.check.length !== 10) throw new Error(`gates.ts: level ${g.level} check must have 10 questions, has ${g.check.length}`)
  if (!g.artefacts.some((a) => a.required)) throw new Error(`gates.ts: level ${g.level} needs a required artefact`)
}
