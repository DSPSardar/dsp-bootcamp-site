// src/app/mastery/graduation/page.tsx — the DSP Graduation Challenge, public.
//
// The twelve deliverables, the 100-mark rubric, the mandatory pass rules, the
// result bands and the review procedure, all read from
// src/content/mastery/rubric.ts, the same data the admin marking screen uses.
// Published so that a buyer, a student and anyone opening a certificate's
// verification page can read the standard the certificate was marked against
// (owner, 30 Dec 2026). Rendered in the guide shell, like /mastery/curriculum.
import type { Metadata } from 'next'
import Link from 'next/link'
import Guide from '@/components/guides/Guide'
import { BANDS, CERTIFICATE_IS, DELIVERABLES, MANDATORY, PROCEDURE, RUBRIC, RUBRIC_TOTAL } from '@/content/mastery/rubric'
import { mastery, site } from '@/config/site'
import type { Faq, JsonLd } from '@/lib/schema'
import { ogImage } from '@/lib/og'

const PATH = '/mastery/graduation'
const TITLE = 'The DSP Graduation Challenge: Deliverables, 100-Mark Rubric and Pass Rules'
const DESCRIPTION =
  'The final project of DSP AI Agent Mastery in full: twelve deliverables, the eleven-criterion 100-mark rubric, the six mandatory pass rules, the Pass, Merit and Distinction bands, and how review works.'
const PUBLISHED = '2026-12-30'
const UPDATED = '2026-12-30'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DSP` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'article', url: PATH, title: TITLE, description: DESCRIPTION, images: [ogImage(TITLE, PATH)] },
}

const ANSWER =
  `${mastery.graduationDefinition} Twelve deliverables, eleven criteria worth ${RUBRIC_TOTAL} marks, six mandatory rules; 60 passes, 75 is Merit, 90 is Distinction. Every rule is on this page.`

const FAQS: Faq[] = [
  { q: 'Who can submit the Graduation Challenge?',
    a: 'A student whose seven level gates have all been approved. Each gate is a submitted artefact plus a ten-question check, marked in the dashboard.' },
  { q: 'What is the pass mark?',
    a: 'Sixty out of one hundred, and every mandatory rule met: the working solution scores at least 9 of 15 on the reviewer\u2019s own input, security scores at least 6 of 10 with no secret in the repository history, the repository has 20 or more commits over 7 or more days, the live Q&A is attended, and the problem is your own or a real client\u2019s.' },
  { q: 'What happens if I do not pass?',
    a: 'The reviewer requests changes with a comment on every criterion. You can resubmit any time, as often as needed, at no cost. A submission is declined only for work that is not your own.' },
  { q: 'How long does the review take?',
    a: 'Within ten working days of a complete submission. The reviewer runs your live URL with their own input before marking.' },
  { q: 'What does the certificate prove?',
    a: CERTIFICATE_IS },
]

const URDU = [
  'گریجویشن چیلنج ماسٹری کا آخری پروجیکٹ ہے: اپنے کاروبار یا کسی حقیقی کلائنٹ کے مسئلے کا AI حل، خود بنایا، ٹیسٹ کیا، محفوظ کیا، لائیو کیا اور تجویز کے ساتھ پیش کیا۔ کورس کی مثال یا کسی AI ایمپلائی کا نیا نام قبول نہیں۔',
  'بارہ ڈیلیوریبلز، گیارہ معیار، سو نمبر۔ ساٹھ پر پاس، پچھتر پر میرٹ، نوے پر ڈسٹنکشن۔ ناکامی پر دوبارہ جمع کروانے کی کوئی حد اور کوئی فیس نہیں۔ یہ DSP کا اپنا سرٹیفکیٹ ہے، کوئی تسلیم شدہ ڈگری نہیں۔',
]

const extraLd: JsonLd = {
  '@type': 'ItemList',
  '@id': `${site.url}${PATH}#rubric`,
  name: 'DSP Graduation Challenge rubric',
  numberOfItems: RUBRIC.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: RUBRIC.map((c) => ({ '@type': 'ListItem', position: c.n, name: `${c.name} (${c.max} marks)`, description: c.excellent })),
}

export default function GraduationPage() {
  return (
    <Guide
      system
      path={PATH}
      title={TITLE}
      crumb="Graduation Challenge"
      parents={[{ name: mastery.shortName, path: mastery.url }]}
      eyebrow="The standard · Published in full · December 2026"
      answer={ANSWER}
      published={PUBLISHED}
      updated={UPDATED}
      description={DESCRIPTION}
      faqs={FAQS}
      urdu={URDU}
      extraLd={[extraLd]}
      related={[
        { path: mastery.url, title: `${mastery.name}` },
        { path: '/mastery/curriculum', title: 'The full curriculum: sixteen modules in seven levels' },
        { path: '/what-is-an-ai-employee', title: 'What Is an AI Employee?' },
      ]}
    >
      <h2>Why the rubric is public</h2>
      <p>
        A certificate is only worth what it was marked against. This page is the whole standard: what you hand in, how each part is marked, what fails you whatever the total, and what happens after review. Students read it in Module 1; buyers and employers can read it before anyone enrols.
      </p>

      <h2>The twelve deliverables</h2>
      <div className="table-scroll wide" tabIndex={0} role="region" aria-label="Scrollable table">
        <table>
          <thead><tr><th scope="col">#</th><th scope="col">Deliverable</th><th scope="col">Accepted when</th></tr></thead>
          <tbody>
            {DELIVERABLES.map((d) => (
              <tr key={d.n}><td>{d.n}</td><td><strong>{d.name}</strong></td><td>{d.accepted}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>The {RUBRIC_TOTAL}-mark rubric</h2>
      <p>Each criterion is marked in a band: Fail (0 to 39% of its marks) when the deliverable is missing or does not do what it claims, then Pass (40 to 59%), Good (60 to 79%) and Excellent (80 to 100%).</p>
      <div className="table-scroll wide" tabIndex={0} role="region" aria-label="Scrollable table">
        <table>
          <thead><tr><th scope="col">#</th><th scope="col">Criterion</th><th scope="col">Marks</th><th scope="col">Pass</th><th scope="col">Good</th><th scope="col">Excellent</th></tr></thead>
          <tbody>
            {RUBRIC.map((c) => (
              <tr key={c.n} id={`c${c.n}`}><td>{c.n}</td><td><strong>{c.name}</strong></td><td>{c.max}</td><td>{c.pass}</td><td>{c.good}</td><td>{c.excellent}</td></tr>
            ))}
            <tr className="is-dsp"><td /><td><strong>Total</strong></td><td><strong>{RUBRIC_TOTAL}</strong></td><td colSpan={3} /></tr>
          </tbody>
        </table>
      </div>

      <h2>Mandatory to pass</h2>
      <p>Any one of these missing means resubmit, whatever the total.</p>
      <ol>
        {MANDATORY.map((m) => <li key={m}>{m}</li>)}
      </ol>

      <h2>Results</h2>
      <ul>
        {BANDS.map((b) => <li key={b.name}><strong>{b.name}</strong>: {b.range}{b.note ? ` (${b.note})` : ''}.</li>)}
      </ul>

      <h2>How review works</h2>
      <ol>
        {PROCEDURE.map((p) => <li key={p}>{p}</li>)}
      </ol>

      <h2>What the certificate is</h2>
      <p>{CERTIFICATE_IS}</p>
      <p className="note">
        The same twelve deliverables and the same marks are in the student brief inside the course (Module 16 downloads) and in the marking screen the DSP team uses. Enrolment, price and the seven levels are on the <Link href={mastery.url}>{mastery.shortName} page</Link>.
      </p>
    </Guide>
  )
}
