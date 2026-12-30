import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Copy from '@/components/mastery-os/Copy'
import ToolsBeside from '@/components/mastery-os/ToolsBeside'
import { mastery, site, agency } from '@/config/site'
import brain from '@/content/mastery/ai-brain.json'
import { display, mono } from '../fonts'
import EnrolForm from './EnrolForm'
import '../os.css'
import './enrol.css'

// Same shell as /mastery (.os), so paying feels like the next page of the same
// site. The form, its fields, the submit target and every payment detail are
// unchanged from the 11 Dec 2026 page; the refund line is the one sentence in
// site.ts and the tool costs come from tools-costs.ts.
const N = brain.pack.employees
const ZARA_HREF = `https://wa.me/${agency.zaraDemoWaNumber ?? site.whatsappNumber}?text=${encodeURIComponent('Hi Zara!')}`

export const metadata: Metadata = {
  title: { absolute: 'Enrol in DSP AI Agent Mastery' },
  description: 'Enrol in DSP AI Agent Mastery: AI Brain with 18 AI Employees, 16 modules, 30 days with a supervisor.',
  alternates: { canonical: '/mastery/enrol' },
  // Transactional page showing payment/bank details — keep out of search.
  robots: { index: false, follow: false },
}

export default function EnrolPage() {
  const p = mastery.pkr
  return (
    <div className={`os os-enrol ${display.variable} ${mono.variable}`}>
      <a className="os-skip" href="#main">Skip to content</a>
      <header className="en-bar wrap">
        <a className="os-logo" href="/mastery"><b>DSP</b><span>AI Agent Mastery</span></a>
        <a href="/mastery">← Back to the program</a>
      </header>
      <main id="main" className="wrap en-grid">
        <div className="en-head">
          <h1>Enrol in DSP AI Agent Mastery</h1>
          <p>Send the fee, attach the screenshot, and start Module 1 as soon as our team confirms it.</p>
        </div>

        <aside className="en-side" aria-label="What you are paying for">
          <div className="en-card">
            <Image src="/mastery/os/brain.webp" alt="" width={470} height={360} className="en-brain" priority unoptimized />
            <p className="amount">{p.price}<span>one time</span></p>
            <h2>You get</h2>
            <ul>
              <li>Your AI Brain and {N} AI Employees (unlocks after Module 1)</li>
              <li>{mastery.modules} modules, from zero to a live AI agent</li>
              <li>30 days with a personal supervisor, then weekend live sessions, the group and Ustad for as long as the programme exists</li>
              <li>Lifetime access, the {mastery.certificateName} after the Graduation Challenge, and three Anthropic badges</li>
            </ul>
            <p className="refund"><b>{mastery.refundPolicy}</b></p>
          </div>
          <ToolsBeside costsHref="/mastery#costs" />
        </aside>

        <ol className="en-steps">
          <li>
            <h2><span className="sr">Step 1: </span>Send {p.price}</h2>
            <div className="pay">
              <section aria-label="Bank transfer">
                <h3>Bank transfer</h3><p>{p.bank.name}, {p.bank.branch}</p>
                <dl><Copy label="Account title" value={p.bank.title} /><Copy label="Account number" value={p.bank.account} /><Copy label="IBAN" value={p.bank.iban} /></dl>
              </section>
              <section aria-label="JazzCash">
                <h3>JazzCash</h3><p>Mobile account</p>
                <dl><Copy label="Account title" value={p.jazzCash.title} /><Copy label="JazzCash number" value={p.jazzCash.number} /></dl>
              </section>
            </div>
            <p>Paying from JazzCash? Send to the JazzCash account above. Easypaisa works with the IBAN via &quot;bank transfer&quot; in the app.</p>
          </li>
          <li>
            <h2><span className="sr">Step 2: </span>Tell us where to send your access</h2>
            <p>We verify the payment, then email you a sign-in link. No password to remember.</p>
            <EnrolForm />
          </li>
          <li>
            <h2><span className="sr">Step 3: </span>What happens next</h2>
            <p>After you submit, our team confirms your payment and sends your login. Start Module 1 straight away.</p>
            <p>Questions? WhatsApp <a href={ZARA_HREF} target="_blank" rel="noopener">{site.whatsappDisplay}</a> or <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </li>
        </ol>
      </main>
      <footer className="os-foot"><div className="wrap"><p>© 2026 <Link href="/">{site.companyLine}</Link></p></div></footer>
    </div>
  )
}
