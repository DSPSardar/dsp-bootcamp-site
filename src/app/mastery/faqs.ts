// src/app/mastery/faqs.ts — the /mastery FAQ, as data.
//
// This array feeds the FAQPage node in ./schema.ts and MUST mirror the
// visible <section id="faq"> in ./page.tsx word for word (schema may only
// describe what a visitor can read). `npm run test:schema` diffs the
// two, so edit both together. Answers are plain text: no links, no markup
// (the graph is JSON-LD, not HTML) — put a link near the FAQ, not in it.
export type Faq = { q: string; a: string }

// The owner's ten questions (19 Dec 2026), plus three added on 30 Dec 2026
// (running cost, certificate recognition, after the 30 days). The same evening
// the owner's QA pass reworded three of the ten: the Part 1/Part 2 question
// (the seven levels replaced the part labels), and the two tool questions
// (no live lesson teaches ChatGPT or Gemini; Claude Code is not free). The
// fifteen questions removed on 19 Dec must not come back.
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
    a: 'Yes. Full refund if you ask during Module 1, before you download the AI Brain.' },
  { q: 'What does it cost to run the AI Employees each month?',
    a: 'They run inside Claude on your account: the free tier is enough to start and a paid plan is optional. When you deploy your own agent in Level 6 you measure its real cost per conversation and set a spending cap; the cost estimate is one of the twelve graduation deliverables.' },
  { q: 'Is the certificate recognised?',
    a: 'It is DSP\'s own certificate, not an accredited qualification. Its value is that anyone can open its verification page and see your live project, your code and the rubric it was marked against, which is more than a certificate of attendance can offer.' },
  { q: 'What happens after the 30 days?',
    a: 'The personal supervisor ends. The weekend live sessions, the group, Ustad and every module stay, for as long as the programme exists.' },
]
