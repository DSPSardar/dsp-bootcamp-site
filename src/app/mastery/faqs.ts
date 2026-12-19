// src/app/mastery/faqs.ts — the /mastery FAQ, as data.
//
// This array feeds the FAQPage node in ./schema.ts and MUST mirror the
// visible <section id="faq"> in ./page.tsx word for word (schema may only
// describe what a visitor can read). `npm run test:schema` diffs the
// two, so edit both together. Answers are plain text: no links, no markup
// (the graph is JSON-LD, not HTML) — put a link near the FAQ, not in it.
export type Faq = { q: string; a: string }

// Ten questions (owner copy, 19 Dec 2026). The other fifteen were removed
// from the page and from here on his instruction; do not add them back.
export const MASTERY_FAQS: readonly Faq[] = [
  { q: 'Do I need to know coding?',
    a: 'No.' },
  { q: 'How much time do I need each day?',
    a: 'About an hour a day for 30 days, or four sessions a week for eight weeks. Each module is one to three lectures plus a build. Lifetime access means you can go slower — the only thing that doesn\'t work is stopping.' },
  { q: 'What do I need: laptop, phone?',
    a: 'Any Windows or Mac machine from roughly the last six years with 8 GB of RAM is enough. Claude Code runs in a terminal, the model runs in Anthropic\'s cloud, and your agent is hosted on Vercel — the heavy work never happens on your machine.' },
  { q: 'Which tools does it work with?',
    a: 'It runs in Claude. Your supervisor helps you set it up.' },
  { q: 'Do I need a paid Claude plan?',
    a: 'PKR 30,000 covers the entire program, lifetime. You will need a Claude account to build with during the modules — Module 3 walks you through setup and the free-tier route, and a paid Claude plan is optional if you choose to upgrade. GitHub and Vercel are free for what this program uses. No other purchase is required to finish.' },
  { q: 'What language is it in?',
    a: 'Urdu and English.' },
  { q: 'What if I get stuck?',
    a: 'A supervisor for 30 days, Sardar on WhatsApp, weekend live sessions.' },
  { q: 'Which certificates do I get?',
    a: '3 Claude Academy badges and the DSP Master certificate.' },
  { q: 'How do I pay?',
    a: 'Bank transfer, JazzCash or Easypaisa.' },
  { q: 'Can I get a refund?',
    a: 'Yes, during Module 1, before you download the AI Brain.' },
]
