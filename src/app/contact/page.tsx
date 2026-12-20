// src/app/contact/page.tsx — V2 (19 Dec 2026): the /mastery look
// (MasteryShell). The booking form and its lead capture are unchanged.
import type { Metadata } from 'next'
import BookingForm from '@/components/BookingForm'
import { site } from '@/config/site'
import MasteryShell, { SeeMastery, TalkToZara, ZARA_HREF } from '@/components/mastery/MasteryShell'

const TITLE = 'Contact Digital Services Program | WhatsApp, Email, Islamabad'
const DESCRIPTION =
  'Contact Digital Services Program (DSP), an AI company in Islamabad, Pakistan: WhatsApp, email, registered office, or book a free intro session about DSP AI Agent Mastery.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/contact' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/contact', type: 'website' },
}

export default function ContactPage() {
  return (
    <MasteryShell navTitle="Contact">
      <header className="hero page-first"><div className="wrap">
        <div className="hero-copy">
          <p className="hero-label">CONTACT · DIGITAL SERVICES PROGRAM</p>
          <p className="hero-tagline">The miracle of AI: everyone is a programmer now. No code needed.</p>
          <h1>Get in touch.</h1>
          <p className="lead hero-sub">Ask about DSP AI Agent Mastery, book a free intro session, or just say salaam. We answer on WhatsApp every day.</p>
          <div className="cta-row hero-cta-top">
            <TalkToZara location="contact_hero" />
            <SeeMastery location="contact_hero" />
          </div>
        </div>
      </div></header>

      <section className="band"><div className="wrap">
        <div className="who" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: '28px' }}>
            <h2 style={{ fontSize: '28px' }}>Book a free intro session</h2>
            <BookingForm />
          </div>
          <div>
            <h3>Reach Digital Services Program</h3>
            <ul className="getlist">
              <li>WhatsApp: <a className="il" href={ZARA_HREF} target="_blank" rel="noopener">{site.whatsappDisplay}</a></li>
              <li>Email: <a className="il" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>Registered office: {site.addressLine}</li>
              <li>Training is online, in Urdu and English</li>
              <li>SECP-registered: Digital Services Program (Private) Limited</li>
            </ul>
          </div>
        </div>
      </div></section>
    </MasteryShell>
  )
}
