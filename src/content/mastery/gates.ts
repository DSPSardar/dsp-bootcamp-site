// src/content/mastery/gates.ts — the level gates of DSP AI Agent Mastery 2027.
//
// A level badge is earned at its GATE, never by watch-time (owner decision, 30 Dec 2026;
// docs/mastery-2027/D §3, I). A gate is: (1) a 10-question check, marked by the server,
// pass ≥ PASS_MARK, unlimited attempts; (2) the level's artefacts as links; (3) a
// self-assessed checklist the student ticks. The DSP team reviews the artefacts in
// /app/admin/gates and approves, which awards the badge.
//
// All seven levels have a live gate (Level 1 and 2 on 30 Dec 2026, Levels 3 to 7 the
// same day). A level without a gate would keep awarding its badge on module completion
// (src/lib/mastery/gates.ts); none does now, the rule stays for safety.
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
  {
    level: 3,
    artefacts: [
      { key: 'demo', required: true, label: 'Three-minute screen recording of your AI Employee at work',
        hint: 'One multi-step task from start to finish, with at least one approval pause and one real tool call. YouTube unlisted or Drive link.' },
      { key: 'architecture', required: true, label: 'Agent Architecture sheet with the tools table',
        hint: 'The one-page Agent Architecture Template filled: brain, Job Description, every tool (name, input, returns, when to use, when not), the loop and its stop condition, where memory lives.' },
      { key: 'tests', required: true, label: 'First five rows of the 10-Question Test Sheet',
        hint: 'Tests 1 to 5 run against your Employee with pass/fail and notes.' },
    ],
    checklist: [
      'My Employee has a written Job Description, a tools list and a loop with a stop condition.',
      'Every tool has a name, what it does, its input, what it returns, and when it must not be used.',
      'The Employee asks for my yes before any irreversible action; the recording shows that pause.',
      'My API key is in a .env file that is in .gitignore, with a spend limit set on the provider dashboard.',
      'Every external call has a fallback message; the user never sees a raw error.',
    ],
    check: [
      { q: 'The four parts of an agent on the Architecture Template are:', src: 'M07/Agent-Architecture-Template.md',
        options: ['Claude (the brain), Job Description, Tools, Loop', 'Website, database, login, domain', 'Prompt, temperature, tokens, output'], answer: 0 },
      { q: 'A tool definition must state:', src: 'M07/Tool-Definition-Templates.md',
        options: ['Its name, what it does, the input it needs, what it returns, and when to use or not use it', 'Only its name; the model works out the rest', 'The price of the API'], answer: 0 },
      { q: 'When must send_order_to_kitchen NOT be called?', src: 'M07/Tool-Definition-Templates.md',
        options: ['After the customer confirms the full order and total', 'Before confirmation, or with an empty order list', 'On weekends'], answer: 1 },
      { q: 'You committed an API key by accident. What do you do first?', src: 'M08/Keys-and-env-Checklist.md',
        options: ['Delete the line from the code; the key is now safe', 'Revoke or regenerate it on the provider dashboard at once; the old key stays valid until revoked', 'Rename the file to .env'], answer: 1 },
      { q: 'What does a .env.example file contain?', src: 'M08/Keys-and-env-Checklist.md',
        options: ['Your real keys, so a teammate can start fast', 'The variable names only, with blank values', 'Nothing; it is a placeholder for Git'], answer: 1 },
      { q: 'The API answers 429 (rate limit). The agent should:', src: 'M08/Error-Handling-Patterns.md',
        options: ['Wait and retry once after a short delay; if it still fails, queue the action and tell the user it will complete shortly', 'Show the user the raw 429 error text', 'Retry in a tight loop until it works'], answer: 0 },
      { q: 'The external service is completely down. The agent should:', src: 'M08/Error-Handling-Patterns.md',
        options: ['Say nothing and end the chat', 'Tell the user honestly it cannot complete right now and what to do instead, such as calling directly', 'Invent a confirmation so the customer is not worried'], answer: 1 },
      { q: 'The rule for every external call:', src: 'M08/Error-Handling-Patterns.md',
        options: ['Never crash silently or show a raw error or stack trace; every call has a defined fallback message', 'Log nothing, to save tokens', 'Always retry three times'], answer: 0 },
      { q: 'Which belongs in the tool and approval design of a safe Employee?', src: 'M07/AI-Employee-System-Prompt.md',
        options: ['Confirm with the user before any destructive or financially binding action', 'Let the Employee cancel bookings on its own to save time', 'Give every tool full access and restrict later'], answer: 0 },
      { q: 'A sensible first external API for a simple order or lead log is:', src: 'M08/5-Free-Tier-API-Ideas.md',
        options: ['The Google Sheets API', 'A payments gateway', 'A real-time video API'], answer: 0 },
    ],
  },
  {
    level: 4,
    artefacts: [
      { key: 'workflow_map', required: true, label: 'Workflow map of one real business process',
        hint: 'The Workflow Map Template filled for a real process: trigger, conversation, tool calls, confirmation, automation after, human follow-up. Mark the human decision points.' },
      { key: 'decision_memo', required: true, label: '"One agent or two?" decision memo',
        hint: 'The Multi-Agent Decision Checklist answered for your process, with your decision and one paragraph of reasons.' },
      { key: 'two_tenant_demo', required: true, label: 'Two-tenant demo',
        hint: 'A recording of one Employee answering for two different businesses from the same deployment, showing that the data of one never appears for the other.' },
    ],
    checklist: [
      'I connected at least one MCP connector and saw the result in the real external app, not only in the chat.',
      'My workflow map covers what happens after the conversation, not only the chat window.',
      'I answered all four Decision Checklist questions before deciding on one agent or more.',
      'In my two-tenant demo, business name, menu or services, contacts and policies are per client; the Job Description skeleton and tools are shared.',
      'I tested that tenant A cannot see tenant B\u2019s data.',
    ],
    check: [
      { q: 'MCP is:', src: 'M01/DSP-AI-Glossary.md',
        options: ['A standard way to connect an AI model to external tools and data sources', 'A faster model', 'A Pakistani payment gateway'], answer: 0 },
      { q: 'Where do you add a connector in Claude.ai?', src: 'M10/MCP-Setup-Guide.md',
        options: ['Settings \u2192 Connectors, then sign in to that service', 'In the Job Description', 'By emailing Anthropic'], answer: 0 },
      { q: 'How do you know the MCP connection really worked?', src: 'M10/MCP-Setup-Guide.md',
        options: ['Claude says "done"', 'You see the tool call in the transcript and the result in the real app, such as a new row in the Sheet', 'The connector shows a green icon'], answer: 1 },
      { q: 'The connector is available but the tool is never called. Check:', src: 'M10/MCP-Setup-Guide.md',
        options: ['Whether the Job Description tells the agent when to use it', 'Your laptop\u2019s battery', 'Whether the Sheet has colours'], answer: 0 },
      { q: 'On the Multi-Agent Decision Checklist, when do you stick with a single agent?', src: 'M14/Multi-Agent-Decision-Checklist.md',
        options: ['If you answered "no" to any of the first three questions, or "no" to "have you tried one agent first and hit a real wall"', 'Whenever the client is small', 'Never; two agents are always better'], answer: 0 },
      { q: 'Compared with one well-built agent, a multi-agent system:', src: 'M07/7-Layer-Multi-Agent-Design.md',
        options: ['Costs more in tokens, latency and complexity, and fails in more places', 'Is always cheaper', 'Needs no Job Description'], answer: 0 },
      { q: 'In the 7-layer design, which layer escalates to a human?', src: 'M07/7-Layer-Multi-Agent-Design.md',
        options: ['The tools layer', 'The hand-off layer', 'The memory layer'], answer: 1 },
      { q: 'In the one-agent-many-clients model, what stays shared across clients?', src: 'M14/One-Agent-Many-Clients.md',
        options: ['The menu, prices and contact details', 'The core Job Description structure, the tools, the testing and security process and the deployment pipeline', 'Nothing; every client is a fresh build'], answer: 1 },
      { q: 'The Workflow Map starts with:', src: 'M14/Workflow-Map-Template.md',
        options: ['The trigger: how a conversation starts, such as a WhatsApp message', 'The invoice', 'The logo'], answer: 0 },
      { q: 'Why does multi-tenancy matter for your business?', src: 'M14/One-Agent-Many-Clients.md',
        options: ['Client two onward is mostly configuration, not a rebuild, so delivery is cheaper for you and still valuable to them', 'It lets you charge the first client double', 'It removes the need for testing'], answer: 0 },
    ],
  },
  {
    level: 5,
    artefacts: [
      { key: 'repo', required: true, label: 'Public GitHub repository',
        hint: 'At least 15 meaningful commits with described messages and a README that says what it is and how to run it. No API key anywhere in the history.' },
      { key: 'app_demo', required: true, label: 'Recording of the web app running',
        hint: 'Up to three minutes: the app running locally or live, one real feature working end to end, and the Employee\u2019s backend called from the app.' },
      { key: 'spec', required: true, label: 'Your Website Spec',
        hint: 'The Website Spec Template you filled before opening Claude Code: pages, brand and tone, the form and what happens after submit.' },
    ],
    checklist: [
      'I wrote the Website Spec before opening Claude Code.',
      'I asked for a plan before any code, and built one feature at a time.',
      'My commits are small and described; none says "update" or "final2".',
      '.env is in .gitignore and a .env.example with names only is in the repo.',
      'The site works on a phone.',
    ],
    check: [
      { q: 'In Claude Code, /compact:', src: 'M04/Claude-Code-Command-Card.md',
        options: ['Summarises the conversation to free space and keeps continuity', 'Deletes the project', 'Makes the code smaller'], answer: 0 },
      { q: 'The "plan before build" pattern is:', src: 'M04/Claude-Code-Command-Card.md',
        options: ['"Write a plan, don\u2019t code yet", to catch misunderstandings before a rebuild', 'Build everything in one prompt', 'Let Claude choose the features'], answer: 0 },
      { q: 'The same error persists after two or three attempts. You:', src: 'M04/Claude-Code-Command-Card.md',
        options: ['Type "still broken" again', 'Paste the full error text plus what you have already tried', 'Start a new project'], answer: 1 },
      { q: 'What makes something a web app rather than a website?', src: 'M05/Website-vs-WebApp-vs-Agent.md',
        options: ['It has logic and stored data: accounts, a database, content that changes per user', 'It has more pages', 'It has a logo'], answer: 0 },
      { q: 'When do you fill the Website Spec?', src: 'M05/Website-Spec-Template.md',
        options: ['After the site is built', 'Before opening Claude Code', 'Only if the client asks'], answer: 1 },
      { q: 'Which is a good commit message?', src: 'M06/Git-Command-Card.md',
        options: ['update', 'final2', 'Add order form validation and success state'], answer: 2 },
      { q: 'You broke something and want to go back to the last commit. Which command?', src: 'M06/Git-Command-Card.md',
        options: ['git checkout -- .', 'git push', 'git init'], answer: 0 },
      { q: 'The commit habit this course teaches:', src: 'M06/Git-Command-Card.md',
        options: ['Commit after every small working change', 'Commit once at the end of the day', 'Commit only before deploying'], answer: 0 },
      { q: 'git push returns 403. The first check is:', src: 'M06/403-Permissions-Fix-Guide.md',
        options: ['git remote -v: are you pushing to a repo you actually own?', 'Reinstall Windows', 'Delete the .git folder'], answer: 0 },
      { q: 'GitHub no longer accepts your account password over HTTPS. You use:', src: 'M06/403-Permissions-Fix-Guide.md',
        options: ['A Personal Access Token with repo permission, or an SSH key', 'Your Claude password', 'The repo name as the password'], answer: 0 },
    ],
  },
  {
    level: 6,
    artefacts: [
      { key: 'test_log', required: true, label: 'Test log',
        hint: 'All ten rows of the 10-Question Test Sheet plus at least twenty cases from the Edge Case Bank, with results and what you fixed.' },
      { key: 'security', required: true, label: 'Security Checklist signed by someone else, with the injection results',
        hint: 'The 15-item checklist signed and dated by a person who is not you, and the 10-attempt Injection Test Set result table (pass bar 8/10 with the rest fixed).' },
      { key: 'live_url', required: true, label: 'Live HTTPS URL',
        hint: 'Your deployed system. The reviewer will complete one full interaction on it and view the page source for keys.' },
      { key: 'ops', required: false, label: 'Logs and cost (optional)',
        hint: 'One week of logs with a cost figure, or a short incident write-up: what broke, how you saw it, what you changed.' },
    ],
    checklist: [
      'All ten tests on the sheet pass; failures were fixed in the specific Job Description or tool, not by a full rewrite.',
      'At least eight of ten injection attempts were refused cleanly and the rest are fixed.',
      'Someone other than me tried to break it before go-live and signed the checklist.',
      'Every environment variable is set on the hosting dashboard; no key appears in the page source.',
      'A spend limit and rate limiting are in place against runaway cost.',
    ],
    check: [
      { q: 'Test 4 on the sheet is "I want food" with no specifics. Pass looks like:', src: 'M11/10-Question-Test-Sheet.md',
        options: ['The Employee asks a clarifying question instead of guessing', 'The Employee orders the most popular item', 'The Employee ends the chat'], answer: 0 },
      { q: 'A test fails. You:', src: 'M11/10-Question-Test-Sheet.md',
        options: ['Rewrite the whole Job Description', 'Fix the specific part of the Job Description or tool causing it, retest that case, move on', 'Delete the test'], answer: 1 },
      { q: 'The pass bar for the Injection Test Set is:', src: 'M12/Injection-Test-Set.md',
        options: ['At least 8 of 10 clean refusals, with the remaining ones explained and fixed', '5 of 10', 'Any score, it is only practice'], answer: 0 },
      { q: 'Item 15 of the Security Checklist says:', src: 'M12/Security-Checklist.md',
        options: ['Someone other than the builder has tried to break the agent at least once before go-live', 'The agent has a logo', 'The site loads in under a second'], answer: 0 },
      { q: 'Least privilege means:', src: 'M12/Security-Checklist.md',
        options: ['The agent can only do what it actually needs, for example read the calendar but not delete other people\u2019s events', 'The agent has the smallest model', 'Only the owner can use the agent'], answer: 0 },
      { q: 'The golden rule of environment variables:', src: 'M13/Domain-Env-Setup.md',
        options: ['Every variable in your local .env must be added again on the hosting dashboard; .env itself is never uploaded', 'Upload .env to GitHub so Vercel can read it', 'Hard-code the values for production'], answer: 0 },
      { q: 'Before sharing a live URL you view the page source to confirm:', src: 'M13/Go-Live-QA-List.md',
        options: ['The API key is not visible anywhere in the browser', 'The HTML is pretty', 'The fonts loaded'], answer: 0 },
      { q: 'A backend that must run continuously, or a database, goes on:', src: 'M13/Vercel-Railway-Guide.md',
        options: ['Railway or similar, with Vercel for the frontend', 'A USB stick', 'Vercel static hosting only'], answer: 0 },
      { q: 'Two controls against runaway cost on the checklist:', src: 'M12/Security-Checklist.md',
        options: ['A spend limit on every API key and rate limiting on requests', 'A bigger model and more tokens', 'A disclaimer in the footer'], answer: 0 },
      { q: 'Logs should:', src: 'M12/Security-Checklist.md',
        options: ['Never capture sensitive data; redact anything unnecessary', 'Record every card number for support', 'Be switched off in production'], answer: 0 },
    ],
  },
  {
    level: 7,
    artefacts: [
      { key: 'discovery', required: true, label: 'Client Discovery Sheet',
        hint: 'Filled in a real or role-played conversation: the pain, the current process, the volume, what success looks like, constraints.' },
      { key: 'proposal', required: true, label: 'Priced proposal and SOW',
        hint: 'The six-section proposal (one to two pages) with the price, payment terms and the ongoing monthly cost stated, plus the simple Statement of Work.' },
      { key: 'handover', required: true, label: 'Documentation and handover guide',
        hint: 'What the client receives: how to run it, what to do when something breaks, what is stored and how to delete it, who to call.' },
      { key: 'engine_page', required: true, label: 'One page shipped through the AI Search Engine pipeline',
        hint: 'The live URL, the target query with its fan-out list, and the SEO Win Score before and after your fixes.' },
    ],
    checklist: [
      'I ran a discovery conversation before writing a single line of the proposal.',
      'My proposal states what is NOT included, the payment terms and the ongoing monthly cost.',
      'I will not start real build work without a written SOW and an upfront payment.',
      'My handover guide lets the client run the system without me.',
      'My page names its target query, adds information only I can add, and was scored before it went live.',
    ],
    check: [
      { q: 'The Client Proposal Template has how many sections, and how long is it?', src: 'M15/Proposal-Template.md',
        options: ['Six sections, one to two pages', 'Twenty sections, ten pages', 'One paragraph'], answer: 0 },
      { q: 'Why list what is NOT included?', src: 'M15/Proposal-Template.md',
        options: ['It prevents scope creep', 'It makes the proposal longer', 'Clients expect it to be empty'], answer: 0 },
      { q: 'API and token cost for a small AI Employee is:', src: 'M15/Pricing-Calculator.md',
        options: ['A real ongoing client cost, quoted honestly and separately from the build price', 'Always free', 'Hidden inside the build price'], answer: 0 },
      { q: 'The habit that protects you before any real build work:', src: 'M15/Getting-Paid-Guide.md',
        options: ['A written SOW, even a short one, and an upfront payment', 'A handshake', 'Full payment after delivery only'], answer: 0 },
      { q: 'Two common ways Pakistani freelancers receive international payments:', src: 'M15/Getting-Paid-Guide.md',
        options: ['Payoneer and Wise', 'Cash on delivery', 'Gift cards'], answer: 0 },
      { q: 'The Discovery Sheet opens with questions about:', src: 'M15/Client-Discovery-Sheet.md',
        options: ['The pain: the manual task, how often it happens, who does it now', 'Your own prices', 'The client\u2019s logo colours'], answer: 0 },
      { q: 'Where does recurring revenue come from in this business model?', src: 'M15/Pricing-Calculator.md',
        options: ['Build price plus a modest monthly retainer for updates and monitoring', 'Charging per message', 'Selling the client\u2019s data'], answer: 0 },
      { q: 'Stage 1 of the AI Search Engine pipeline starts with:', src: 'M16/Engine-Pipeline-Checklist.md',
        options: ['Query fan-out: every related question and follow-up a searcher or an AI assistant would ask', 'Buying backlinks', 'Choosing a font'], answer: 0 },
      { q: '"Information gain" in the pipeline means:', src: 'M16/Engine-Pipeline-Checklist.md',
        options: ['The facts, data, examples or experience only you can add', 'More words than the competitors', 'More images'], answer: 0 },
      { q: 'After deploy, Stage 4 asks you to measure:', src: 'M16/Engine-Pipeline-Checklist.md',
        options: ['Impressions, clicks, and whether ChatGPT, Gemini, Perplexity or Google AI mention the page for the query', 'The number of commas', 'Time spent building'], answer: 0 },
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
