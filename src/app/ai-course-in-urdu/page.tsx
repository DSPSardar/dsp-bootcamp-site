// src/app/ai-course-in-urdu/page.tsx — the broad "AI course in Urdu" query.
//
// Added 2026-12-16. Google Pakistan (16 Dec) ranks DSP #1 for "AI agent
// course in Urdu" (/ai-agent-course-in-urdu) but nowhere in the top results
// for the wider "AI course in Urdu", where urduai.org and YouTube playlists
// lead. This page answers the wide query for a beginner who has not yet
// decided what kind of AI course they want: a free start (the 30-day Learn
// Claude in Urdu course), then the paid path (Mastery: the AI Branding System
// with the AI Brain and 18 AI Employees, plus the 16-module agent course).
// It links to /ai-agent-course-in-urdu for the agent-specific detail rather
// than repeating it, so the two pages do not compete for the same query.
import type { Metadata } from 'next'
import Link from 'next/link'
import Guide from '@/components/guides/Guide'
import { founder, mastery, waLink } from '@/config/site'
import type { Faq } from '@/lib/schema'
import { ogImage } from '@/lib/og'

const PATH = '/ai-course-in-urdu'
const TITLE = 'AI Course in Urdu for Beginners: Free Start, Then a Full System'
const SEO_TITLE = 'AI Course in Urdu for Beginners (No Coding) | DSP'
const DESCRIPTION =
  'Learn AI in Urdu with no coding: start free with a 30-day Claude course, then get the AI Brain and 18 AI Employees that work for your brand.'
const PUBLISHED = '2026-12-16'
const UPDATED = '2026-12-16'

const ANSWER =
  `Yes. You can learn AI in Urdu without any coding. Start free with DSP's 30-day Learn Claude in Urdu course. When you want a full system, ${mastery.name} (${mastery.priceDisplay} one-time, lifetime access) gives you the AI Branding System, one AI Brain and 18 AI Employees that work for your brand, plus ${mastery.modules} modules taught in Urdu and English and ${mastery.supportText}.`

const FAQS: Faq[] = [
  {
    q: 'Is there a free AI course in Urdu?',
    a: 'Yes. DSP\'s Learn Claude in Urdu is a free 30-day course for non-coders, one short lesson a day, written in Urdu. It starts with Claude basics and moves on to websites, AI agents and AI search. Other free Urdu options include YouTube playlists and Codanics\' courses.',
  },
  {
    q: 'Do I need coding to learn AI in Urdu?',
    a: 'No. DSP teaches you to tell the AI what you want in plain words, in English, Urdu or Roman Urdu. Claude does the technical work. If you want to become a Python developer, a Python course is the better path.',
  },
  {
    q: 'What is the AI Brain and what are the 18 AI Employees?',
    a: 'The AI Brain is one place that holds who you are, how you work and your business details. You add it to Claude once, and every chat starts from what it already knows. The 18 AI Employees come with it: four to get clients, ten for marketing and brand, and four to run the business. You say the name, give the task, and approve the work before anything goes out. Both are included in the Mastery fee.',
  },
  {
    q: 'How much does the full AI course in Urdu cost?',
    a: `${mastery.priceDisplay} one-time, with lifetime access. There is no monthly fee for the course. Your own AI tools (for example a Claude subscription) are separate. ${mastery.refundPolicy}`,
  },
  {
    q: 'Can I join from outside Pakistan?',
    a: 'Yes. The lessons are recorded, so you study at your own time from any country. Live support runs on Pakistan time. Confirm the payment option for your country with DSP on WhatsApp before paying.',
  },
  {
    q: 'Who teaches the course?',
    a: `${founder.name}, who has taught technology since 2002 in London, the UAE and Pakistan, and founded Digital Services Program in Islamabad. Supervisors guide every student for the first month, and students can send errors on WhatsApp for help debugging their own project.`,
  },
]

const URDU = [
  `جی ہاں، آپ اردو میں AI سیکھ سکتے ہیں اور اس کے لیے کوڈنگ آنا ضروری نہیں۔ شروع کرنے کے لیے DSP کا مفت ۳۰ دن کا کورس "Learn Claude in Urdu" ہے: روزانہ ایک چھوٹا سبق، اردو میں: پہلے Claude کی بنیادی باتیں، پھر ویب سائٹ، AI ایجنٹس اور AI سرچ۔`,
  `جب آپ اپنے کاروبار یا برانڈ کے لیے پورا نظام چاہیں تو ${mastery.name} میں آپ کو AI Branding System ملتا ہے: ایک AI Brain جو آپ کے بارے میں سب کچھ یاد رکھتا ہے، اور ۱۸ AI Employees جو کلائنٹس ڈھونڈنے، مارکیٹنگ اور کاروبار چلانے میں مدد کرتے ہیں۔ آپ نام لیتے ہیں، کام بتاتے ہیں، اور کچھ بھی باہر جانے سے پہلے آپ کی منظوری ہوتی ہے۔`,
  `فیس ${mastery.pkr.price} یک مشت ہے، تاحیات رسائی کے ساتھ۔ ساتھ میں ${mastery.modules} ماڈیول اردو اور انگریزی میں، ${mastery.supportDurationUrdu} سپروائزر کی رہنمائی، ہفتہ وار لائیو ڈیبگنگ سیشن، اور واٹس ایپ پر اپنے پروجیکٹ کی غلطیوں میں مدد۔ استاد ${founder.name} ہیں جو 2002 سے ٹیکنالوجی پڑھا رہے ہیں۔`,
]

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'article', url: PATH, title: SEO_TITLE, description: DESCRIPTION, images: [ogImage(SEO_TITLE, PATH)] },
}

export default function AiCourseInUrduPage() {
  return (
    <Guide
      system
      path={PATH}
      course
      title={TITLE}
      crumb="AI Course in Urdu"
      eyebrow="Beginners · No coding · Urdu + English · Online worldwide"
      answer={ANSWER}
      published={PUBLISHED}
      updated={UPDATED}
      description={DESCRIPTION}
      faqs={FAQS}
      urdu={URDU}
      related={[
        { path: '/learn-claude-urdu', title: 'Learn Claude in Urdu: free 30-day course' },
        { path: '/ai-agent-course-in-urdu', title: 'AI Agents Course in Urdu' },
        { path: '/ai-brain', title: 'The AI Branding System: AI Brain and 18 AI Employees' },
        { path: mastery.url, title: mastery.name },
      ]}
    >
      <h2>Two ways to learn AI in Urdu</h2>
      <p>
        Most people searching for an AI course in Urdu want one of two things: to understand AI and start using it, or to put AI to work in their own business or career. DSP has a path for each, and you can start with the first for free.
      </p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Scrollable table">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Free start</th>
              <th scope="col">Full system</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Course</th>
              <td><Link href="/learn-claude-urdu">Learn Claude in Urdu</Link></td>
              <td><Link href={mastery.url}>{mastery.shortName}</Link></td>
            </tr>
            <tr>
              <th scope="row">Price</th>
              <td>Free</td>
              <td>{mastery.priceDisplay} one-time, lifetime</td>
            </tr>
            <tr>
              <th scope="row">Length</th>
              <td>30 short daily lessons</td>
              <td>{mastery.modules} modules, about {mastery.lectureHours} hours plus {mastery.bonusHours} hours of bonus classes, self-paced</td>
            </tr>
            <tr>
              <th scope="row">You leave with</th>
              <td>Confidence using Claude for daily work</td>
              <td>The AI Brain, 18 AI Employees, and your own live AI agent</td>
            </tr>
            <tr>
              <th scope="row">Support</th>
              <td>Self-study</td>
              <td>Supervisor for the first month, weekend live debugging, WhatsApp help</td>
            </tr>
            <tr>
              <th scope="row">Coding needed</th>
              <td>None</td>
              <td>None</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Start free: Learn Claude in Urdu</h2>
      <p>
        The <Link href="/learn-claude-urdu">30-day Learn Claude in Urdu course</Link> is written for people who have never used AI seriously. One short lesson a day starts with talking to Claude and giving it context, then moves on to websites, AI agents and AI search. An <Link href="/learn-claude">English edition</Link> covers the same lessons.
      </p>

      <h2>The full system: the AI Brain and 18 AI Employees</h2>
      <p>
        Learning AI is the first step. Getting results with it is the second. {mastery.name} gives you the <Link href="/ai-brain">AI Branding System</Link>:
      </p>
      <ul>
        <li><strong>One AI Brain.</strong> It holds who you are, how you work and your business details, so every Claude chat starts from what it already knows.</li>
        <li><strong>18 AI Employees.</strong> Four to get clients, ten for marketing and brand, and four to run the business. You say the name and give the task.</li>
        <li><strong>Your approval first.</strong> Each employee reads your AI Brain, does the job, and asks for your yes before anything goes out.</li>
      </ul>
      <p>
        Alongside the system, {mastery.modules} recorded modules teach you to build AI agents yourself, from an empty folder to a live link. The detail, module by module, is in the <Link href="/ai-agent-course-in-urdu">AI Agents Course in Urdu</Link> guide and the <Link href="/mastery/curriculum">full curriculum</Link>.
      </p>

      <h2>How the Urdu teaching works</h2>
      <p>
        Every lesson is explained in Urdu, the way {founder.name} has always taught: <strong>explain in Urdu, work in English</strong>. The reasoning, the examples and the mistakes are in Urdu. Tool names and prompts stay in English, because that is what the tools understand and what your clients will use. Roman Urdu readers follow the spoken lessons just as easily.
      </p>

      <h2>Support while you learn</h2>
      <ul>
        <li><strong>A supervisor</strong> guides you through every step for the first month.</li>
        <li><strong>Weekend live sessions</strong> where you bring your build and errors are fixed on the call.</li>
        <li><strong>WhatsApp help:</strong> send your error and get help debugging your own project.</li>
      </ul>

      <h2>Who this is for</h2>
      <ul>
        <li><strong>Students and job seekers</strong> who want an AI skill employers pay for.</li>
        <li><strong>Freelancers and business owners</strong> who want AI to find clients, create content and handle support.</li>
        <li><strong>Urdu speakers outside Pakistan</strong>, in the Gulf, the UK, North America and elsewhere. The lessons are recorded, so you study on your own time.</li>
        <li><strong>Not for you if</strong> you want to become a Python developer. A Python course is the better route for that.</li>
      </ul>

      <h2>How to start</h2>
      <ol>
        <li>Try the <Link href="/learn-claude-urdu">free 30-day course</Link> to see whether learning AI in Urdu works for you.</li>
        <li>Watch the short video on the <Link href={mastery.url}>Mastery page</Link> to see the AI Brain and the 18 AI Employees at work.</li>
        <li>In Pakistan, follow the <Link href="/mastery/enrol">enrolment steps</Link>. Outside Pakistan, <a href={waLink('I want to join the AI course in Urdu from outside Pakistan. Please confirm the payment option for my country.')}>ask DSP on WhatsApp</a> about payment first.</li>
      </ol>
    </Guide>
  )
}
