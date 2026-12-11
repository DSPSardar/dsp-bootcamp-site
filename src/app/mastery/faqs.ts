// src/app/mastery/faqs.ts — the /mastery FAQ, as data.
//
// This array feeds the FAQPage node in ./schema.ts and MUST mirror the
// visible <section id="faq"> in ./page.tsx word for word (schema may only
// describe what a visitor can read). `npm run test:schema` diffs the
// two, so edit both together. Answers are plain text: no links, no markup
// (the graph is JSON-LD, not HTML) — put a link near the FAQ, not in it.
import { entity } from '@/config/site'

export type Faq = { q: string; a: string }

export const MASTERY_FAQS: readonly Faq[] = [
  // ── AI Branding System, 18 AI Employees (WEBSITE-CONTENT.md 4, Mastery FAQs) ──
  { q: 'What does the AI Branding System cover?',
    a: 'All 15 steps a branding agency delivers, from mission and logo to company profile, website, AI search, PR and reviews. Then 3 employees help turn the brand into clients. See /ai-brain#steps.' },
  { q: 'What is the difference between the AI Branding System and the course?',
    a: 'The system is your AI Brain and 18 AI Employees, ready to work for your brand. The course is 16 modules that teach you to build AI agents yourself, from zero to live. You get both.' },
  { q: 'When do I get the AI Brain?',
    a: 'As soon as you finish Module 1. Then your supervisor sets it up with you over 30 days. The rest of the course runs alongside, at your own pace.' },
  { q: 'Do I need coding?',
    a: 'No. The course is built for non-coders and taught in Urdu.' },
  { q: 'Can I get a refund?',
    a: 'Yes, during Module 1, before you download the AI Brain.' },
  { q: 'Can I use it for clients?',
    a: 'Yes. Module 15 and the agency starter kit show you how to sell the same services to businesses.' },
  { q: 'Will it get me sales or followers?',
    a: "It does the work and shows you the numbers. No one can honestly guarantee sales, followers or rankings, and we don't." },
  { q: 'How long do I have access?',
    a: 'Lifetime access to the modules. The supervisor is with you for the first 30 days.' },
  { q: 'I live outside Pakistan. Can I join?',
    a: 'Yes. Training is online, and most DSP students are overseas.' },
  { q: 'What is the AI Brain, and what are the 18 AI Employees?',
    a: 'The AI Brain is one place that holds who you are, how you work and your business details. You add it to Claude once and every chat starts where the last one stopped. 18 AI Employees come with it: four to get clients, ten for marketing and brand, and four to run the business. You say the name and give the task. It is included in the fee.' },
  { q: 'I have never coded. Can I really do this?',
    a: 'Yes. That is the audience this was built for. You describe what you want and Claude Code writes the code. Your job is to plan, direct, test and ship — which is what the program teaches. If you can write a clear WhatsApp message, you can write a Job Description.' },
  { q: 'How much time does it take?',
    a: 'About an hour a day for 30 days, or four sessions a week for eight weeks. Each module is one to three lectures plus a build. Lifetime access means you can go slower — the only thing that doesn\'t work is stopping.' },
  { q: 'Windows or Mac?',
    a: `Both. Setup guides for each are in Module 3, including the fixes for the common Windows issues we've solved across ${entity.studentsEnrolled} students.` },
  { q: 'Is PKR 30,000 really all I pay?',
    a: 'PKR 30,000 covers the entire program, lifetime. You will need a Claude account to build with during the modules — Module 3 walks you through setup and the free-tier route, and a paid Claude plan is optional if you choose to upgrade. GitHub and Vercel are free for what this program uses. No other purchase is required to finish.' },
  { q: 'What does "one month of supervised support" mean?',
    a: 'For your first 30 days you have a personal supervisor, and you\'re in the DSP group where questions are answered within one working day. On top of that there\'s a live session every weekend — bring your build, we debug your errors on the call, and every session is recorded.' },
  { q: 'What if I get stuck at midnight?',
    a: 'Post the error in the DSP group — questions are answered within one working day — and bring the build to the weekend live session, where we debug it with you on the call. Every lesson also ships with its slides and the Resource Vault prompts, so you can retry the step with the exact prompt the lecture used.' },
  { q: 'Is it in Urdu or English?',
    a: 'Lectures are taught in an Urdu–English mix, the way DSP teaches live. All templates, slides and downloads are in English.' },
  { q: 'Can I pay from Pakistan?',
    a: 'Yes — bank transfer, JazzCash or Easypaisa. Go to the enrol page, send the payment, upload the screenshot with your email, and we send your sign-in link once it\'s verified — usually within a few hours.' },
  { q: 'Do I get a recognised certificate?',
    a: 'Two kinds. The DSP Master certificate has a public verification page showing the live agent you built — that is proof of work, not attendance. Separately, Module 3 walks you through Claude Academy, the free training run by Anthropic — the US company that builds Claude — so you finish holding three of their course completion badges with your name on them — Claude 101, Claude Code 101 and Introduction to Claude Cowork. Those are issued by Anthropic, not by DSP. Neither is a university accreditation; what employers and clients actually check is the working agent behind the link.' },
  // ── Added Sept 2026 (Tier A spec §8): the fan-out sub-queries ──
  { q: 'Is this the right AI agent course for beginners, or should I start with Python?',
    a: 'You don\'t need Python. Module 4 (Vibe Coding) teaches you to direct Claude Code: you plan a feature, describe it, read and test the code it writes, commit, and move to the next one. You learn to read code long before you ever write it by hand — and most students never need to.' },
  { q: 'Which tools does the course use?',
    a: 'Claude, Claude Code, ChatGPT and Gemini (set up in Module 3), GitHub and Vercel (Modules 6 and 13), MCP servers (Module 10) and a vector store for RAG (Module 9). Everything runs on a free tier; the only paid upgrade anyone chooses is a Claude plan.' },
  { q: 'How is this different from the DSP live bootcamp?',
    a: 'Same curriculum, same guided build. The DSP Agentic Lab bootcamp was the live, cohort-based version and closed in August 2026 after six batches; these lectures were recorded in those cohorts. Mastery is the self-paced version: recorded lectures you start any day, plus one month of supervised support, the DSP group and a live weekend session.' },
  { q: 'Can I build an agent for my own business?',
    a: 'Yes. The course has one guided practice build — every module adds one capability to it so you are never guessing what to do next. Your capstone is your own agent for your own use case, built with the same method, and it is reviewed by the DSP team before the certificate is issued.' },
  { q: 'What jobs or income can this lead to?',
    a: 'Three routes we see most: freelance agent builds for local businesses, monthly automation retainers, or an AI Employee running inside your own business. Phase 4 includes the discovery sheet, pricing calculator, proposal and contract templates DSP uses with its own clients. Results depend on the work you put in; nothing here is a promise of income.' },
  { q: 'Can I learn to build AI agents without knowing English well?',
    a: 'Yes. The lectures explain everything in Urdu; only the tool names, prompts and code are in English, and the course gives you those as copy-paste templates. If you can read a WhatsApp message in English, you can follow this course.' },
  { q: 'Do I need a powerful laptop?',
    a: 'No. Any Windows or Mac machine from roughly the last six years with 8 GB of RAM is enough. Claude Code runs in a terminal, the model runs in Anthropic\'s cloud, and your agent is hosted on Vercel — the heavy work never happens on your machine.' },
]
