# G. The DSP BUILD Method — signature teaching methodology

## G.0 Verdict on the proposed framework (JUDGMENT)

The five letters are right. Two things need fixing before it becomes a method rather than a slogan:

1. **"I — Integrate AI" is doing three jobs** (choose a model, give it knowledge, give it tools). Students will stall there. Keep the letter, but give it three named sub-steps so the word still carries the whole course.
2. **The method has no exit criteria.** A framework students can "explain" is one where each stage ends with a yes/no question. Each stage below ends with one.

A third, smaller fix: the current course formula *Agent = Claude + Job Description + Tools + Loop* (VERIFIED, `course.json.formula`) is a good *architecture* mnemonic but a weak *process*. Keep it inside stage I as "what you integrate"; BUILD is the process around it. Students should be able to say both in one breath: "BUILD is how I work; Brain + JD + Tools + Loop is what I build."

## G.1 The method, final form

> **BUILD: Business problem → Understand the workflow → Integrate AI → Launch and evaluate → Deliver and improve.**
> *Roman Urdu one-liner for the classroom:* "Pehle masla, phir kaam ka naqsha, phir AI jodo, phir chala kar jaancho, phir client ko do aur behtar karte raho."

| Stage | Question the student must answer before moving on | Minimum artefact | Taught in levels | Typical mistake it prevents |
|---|---|---|---|---|
| **B — Business problem** | *"Who loses time or money because of this, how much, and how will we know it is fixed?"* | Problem brief (Agent Idea Filter sheet: user, pain, frequency, success condition, what is out of scope) | L1, L7 | Building a chatbot because chatbots are exciting |
| **U — Understand the workflow** | *"What happens today, step by step, who decides, where does information live, and which steps must stay human?"* | Workflow map (swimlanes: human / Employee / tool) + data inventory (what data, where, how sensitive) | L1, L4 | Automating a process nobody has written down; leaking data the agent should never see |
| **I — Integrate AI** | *"Which model, with which knowledge, which tools, and which permissions?"* Sub-steps: **I-1 Brain** (model + context + knowledge), **I-2 Hands** (tools, APIs, MCP, schedules), **I-3 Guardrails** (permissions, approvals, limits) | Architecture on one page; Job Description; tool list with schemas; permissions table | L2–L5 | Giving an agent write access on day one; a JD with no refusal rules |
| **L — Launch and evaluate** | *"Does it pass the test set, is it secure, is it live, and what does it cost per day?"* | Test set + eval results; signed security checklist; live URL; cost sheet; logs | L6 | "It worked on my laptop"; a demo mistaken for a product |
| **D — Deliver and improve** | *"Can the client run it without me, how do we measure its value, and what changes next month?"* | Documentation and handover guide; ROI sheet; proposal/retainer; improvement log | L7 | Handing over a URL and disappearing |

## G.2 How BUILD appears in every lesson (PROPOSAL — production rule)

- Every lesson's title card shows the five letters with the current stage highlighted (a small, fixed graphic — one asset, reused).
- Beat 2 of the 12-beat lesson format ("introduce the business problem") always starts with **B** language: who, what loss, how we will know.
- Beat 6 ("explain why each decision matters") names the stage the decision belongs to: "yeh I-3 Guardrails ka decision hai".
- Each module page in `/app` shows "BUILD stages this module advances" — one line, from `course.json` (a new `build_stages` field per module, e.g. `["I-2","I-3"]`).
- Each level gate asks the student to write the five one-line answers for their own project. By Level 7 they have written them seven times; that repetition is the point.

## G.3 BUILD as the client conversation (L7)

The same five questions are the discovery call. The `Client-Discovery-Sheet.md` (VERIFIED, M15 vault) should be re-ordered into B/U/I/L/D sections so the student uses the method on a real client without learning a second framework. The proposal template follows the same five headings; the handover guide follows L and D. One framework, four documents.

## G.4 Teaching it so it sticks (Educational psychology — JUDGMENT)

- **Spaced retrieval.** The five questions reappear as the first question of every quiz.
- **Worked example → faded example → independent.** L1–L2 show BUILD fully worked (the café example); L3–L4 the student fills half; L5–L7 the student does it alone on their own business.
- **Dual coding.** One diagram (five boxes, three sub-boxes under I) appears on every slide deck's second slide. Never redrawn differently.
- **Elaboration in Urdu.** Students explain the method to a family member in Urdu and record 60 seconds — a Level 1 assignment that is cheap, memorable and produces social content with consent.

## G.5 Honesty clause (must be taught, not just stated)

Stage **L** has three honest labels the student must apply to anything they show a client:
- **Demo**: works on the builder's machine, on chosen inputs.
- **Prototype**: works for real users on a narrow task, inside a platform (e.g. Claude), without SLAs.
- **Production**: tested against a written set, secured, deployed, monitored, documented, with a known cost.

A graduate who labels their work correctly is more trustworthy than one who calls a demo a product. This clause is what lets an experienced AI engineer respect the course.

## G.6 One-paragraph version for the sales page and the certificate

"Every DSP graduate works the same way: find a business problem worth solving, map the workflow before touching AI, integrate the model, its knowledge, its tools and its limits, launch it and prove it with tests, then deliver it with documentation and keep improving it. We call it the DSP BUILD Method, and every project in the course is built with it."
