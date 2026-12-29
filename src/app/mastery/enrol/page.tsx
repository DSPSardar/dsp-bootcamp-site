import type { Metadata } from 'next'
import { mastery, site, agency } from '@/config/site'
import brain from '@/content/mastery/ai-brain.json'
import EnrolForm from './EnrolForm'
import '../mastery.css'

// Fonts cascade from the root layout's next/font trio — no local loads.
// Text from WEBSITE-CONTENT.md section 5 (heading, summary box, the lines
// under the form) and section 6 (title, description), 11 Dec 2026: 18 AI
// Employees. The form, its fields, the submit target and every payment detail
// are unchanged.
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
    <div className="page-mastery">
      <section style={{ paddingTop: '56px' }}><div className="wrap" style={{ maxWidth: 900 }}>
        <a className="muted" href="/mastery">← Back to the program</a>
        <div className="eyebrow" style={{ marginTop: 18 }}>Enrol · pay in PKR</div>
        <h1 style={{ fontSize: 'clamp(30px,4vw,46px)' }}>Enrol in DSP AI Agent Mastery</h1>

        <div className="panel" style={{ marginTop: 24 }}>
          <p className="md"><b>You get:</b></p>
          <ul className="getlist">
            <li>Your AI Brain and {N} AI Employees (unlocks after Module 1)</li>
            <li>{mastery.modules} modules, from zero to a live AI agent</li>
            <li>30 days with a personal supervisor, then weekend live sessions, the group and Ustad for as long as the programme exists</li>
            <li>Lifetime access, the {mastery.certificateName} after the Graduation Challenge, and three Anthropic badges</li>
          </ul>
          <p className="md" style={{ marginTop: 12 }}><b>{p.price}, one time.</b></p>
          <p className="md">{mastery.refundPolicy}</p>
        </div>

        <div className="panel" style={{ marginTop: 32 }}>
          <h2>Step 1 — Send {p.price}</h2>
          <div className="dl" style={{ marginTop: 12 }}>
            <div style={{ padding: '16px 18px', border: '1px solid var(--line)', borderRadius: 10, lineHeight: 1.9 }}>
              <b>Bank transfer</b> — {p.bank.name}, {p.bank.branch}<br />
              <span className="muted">Account title</span> <span style={{ fontFamily: 'var(--mono)' }}>{p.bank.title}</span><br />
              <span className="muted">Account number</span> <span style={{ fontFamily: 'var(--mono)' }}>{p.bank.account}</span><br />
              <span className="muted">IBAN</span> <span style={{ fontFamily: 'var(--mono)' }}>{p.bank.iban}</span>
            </div>
            <div style={{ padding: '16px 18px', border: '1px solid var(--line)', borderRadius: 10, lineHeight: 1.9, marginTop: 12 }}>
              <b>JazzCash</b><br />
              <span className="muted">Account title</span> <span style={{ fontFamily: 'var(--mono)' }}>{p.jazzCash.title}</span><br />
              <span className="muted">JazzCash number</span> <span style={{ fontFamily: 'var(--mono)' }}>{p.jazzCash.number}</span>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 10 }}>Paying from JazzCash? Send to the JazzCash account above. Easypaisa works with the IBAN via &quot;bank transfer&quot; in the app.</p>
        </div>

        <div className="panel">
          <h2>Step 2 — Tell us where to send your access</h2>
          <p className="muted">We verify the payment, then email you a sign-in link. No password to remember.</p>
          <EnrolForm />
        </div>

        <div className="panel">
          <h2>What happens next</h2>
          <p className="md">After you submit, our team confirms your payment and sends your login. Start Module 1 straight away.</p>
          <p className="md" style={{ marginTop: 12 }}>Questions? WhatsApp <a href={ZARA_HREF} target="_blank" rel="noopener">{site.whatsappDisplay}</a> or <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </div></section>
    </div>
  )
}
