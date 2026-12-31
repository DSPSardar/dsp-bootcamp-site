// src/app/mastery/faqs.ts — the /mastery FAQ, as data.
//
// This array feeds both the visible FAQ in ./page.tsx and the FAQPage node in
// ./schema.ts; edit it here only. `npm run test:schema` compares the graph with
// the built page. Answers are plain text: no links, no markup
// (the graph is JSON-LD, not HTML) — put a link near the FAQ, not in it.
import { mastery } from '@/config/site'

export type Faq = { q: string; a: string }

// The owner's ten questions (19 Dec 2026), plus three added on 30 Dec 2026
// (running cost, certificate recognition, after the 30 days). The same evening
// the owner's QA pass reworded three of the ten: the Part 1/Part 2 question
// (the seven levels replaced the part labels), and the two tool questions
// (no live lesson teaches ChatGPT or Gemini; Claude Code is not free). The
// fifteen questions removed on 19 Dec must not come back. Four on international
// clients were added on 1 Jan 2027 (see the note above them).
export const MASTERY_FAQS: readonly Faq[] = [
  { q: 'Do I need to know coding?',
    a: 'No. You describe what you want in plain words, and AI writes the code.' },
  { q: 'How much time do I need each day?',
    a: 'About an hour a day for 30 days. Lifetime access means you can go slower.' },
  { q: 'Do I need a powerful laptop?',
    a: 'No. Any Windows or Mac from roughly the last six years with 8 GB of RAM is enough. Setup guides for both are in Module 3.' },
  { q: 'Which tools does it use?',
    a: 'Claude, Claude Code, GitHub and Vercel. Everything except Claude Code has a free tier, and the running-costs table on this page says what each one costs. Your supervisor helps you set up the AI Brain in Claude.' },
  { q: 'Do I need a paid Claude plan?',
    a: 'Not for the AI Brain and the AI Employees: they run in a free Claude Project. Claude Code, used from Level 5, needs a paid Claude plan or prepaid API credit; the running-costs table on this page gives the current prices.' },
  { q: 'What language is it in?',
    a: 'Lectures are in Urdu and English. Templates, slides and downloads are in English.' },
  { q: 'What if I get stuck?',
    a: 'A supervisor helps you for the first 30 days, Sardar debugs your project on WhatsApp, and you can bring any problem to the weekend live session.' },
  { q: 'Do I use the AI Employees, or learn to build them?',
    a: 'Both. Your AI Brain and 18 AI Employees work for you from the first week. The seven levels then teach you to build websites, apps and AI agents yourself.' },
  { q: 'How do I pay?',
    a: 'Bank transfer, JazzCash or Easypaisa.' },
  { q: 'Can I get a refund?',
    a: `Yes. ${mastery.refundPolicy}` },
  { q: 'What does it cost to run the AI Employees each month?',
    a: 'They run inside Claude on your account: the free tier is enough to start and a paid plan is optional. When you deploy your own agent in Level 6 you measure its real cost per conversation and set a spending cap; the cost estimate is one of the twelve graduation deliverables.' },
  { q: 'Is the certificate recognised?',
    a: 'It is DSP\'s own certificate, not an accredited qualification. Its value is that anyone can open its verification page and see your live project, your code and the rubric it was marked against, which is more than a certificate of attendance can offer.' },
  { q: 'What happens after the 30 days?',
    a: 'The personal supervisor ends. The weekend live sessions, the group, Ustad and every module stay, for as long as the programme exists.' },
  // Added 1 Jan 2027 (owner, international-clients repositioning). Each answer
  // says only what Module 15 and its Client Acquisition Kit teach; the payment
  // answer repeats the "Getting paid from abroad" row of tools-costs.ts. The
  // last two are drafts awaiting the owner's wording. No price range: the
  // Pricing Calculator's dollar figures are not on this page.
  { q: 'How do I find international clients?',
    a: 'Module 15 teaches it: the lecture "10 Ways to Find Clients Worldwide", an outreach message pack for WhatsApp, LinkedIn and email, and a client discovery sheet. Your Outreach Expert finds prospects and drafts the first message; you check it and send it. No client is promised.' },
  { q: 'How do I receive payment from abroad?',
    a: 'Module 15 covers it. Payoneer opens accounts for freelancers in Pakistan and withdraws in PKR to a local bank or JazzCash. Wise does not open accounts for residents of Pakistan, but a client abroad can pay your Pakistani bank account through their own Wise account. Agree a written scope and an upfront payment before you start.' },
  { q: 'Is my English good enough?',
    a: 'Lectures are in Urdu and English. The outreach, proposal and contract templates are in English, and your AI Employees draft client messages in English for you to read and approve. You still need to understand what you send and to speak with the client yourself.' },
  { q: 'What should I charge for a first project?',
    a: 'Module 15\'s Pricing Calculator takes you through it: your hours for discovery, build, testing and deployment at your rate, extra for complexity, running costs quoted separately, and whether to add a monthly retainer. The course gives a method, not a fixed price, and no income is promised.' },
]
