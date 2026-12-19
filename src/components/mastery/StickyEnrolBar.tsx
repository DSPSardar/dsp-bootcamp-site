'use client'
import { useEffect, useState } from 'react'
import { EnrolButton, WhatsAppButton } from './CtaButtons'

/** V3 · the sticky bar on phones (owner copy, 19 Dec 2026). No price in the bar
 *  (owner, 19 Dec 2026): it is "Enrol now" and the WhatsApp button only. It shows only
 *  after the visitor has scrolled past the hero, and it steps aside while the price block
 *  is in view (that block has its own Enrol button). CSS hides it on wider
 *  screens. While hidden it is `inert`, so its links cannot be tabbed to. */
export default function StickyEnrolBar({ enrolHref, whatsappHref }: { enrolHref: string; whatsappHref: string }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('.page-mastery .hero')
    const pricing = document.getElementById('pricing')
    if (!hero) return
    const update = () => {
      const heroGone = hero.getBoundingClientRect().bottom < 0
      const pr = pricing?.getBoundingClientRect()
      const priceVisible = pr ? pr.top < window.innerHeight && pr.bottom > 0 : false
      setShow(heroGone && !priceVisible)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className={`enrolbar${show ? ' show' : ''}`} inert={!show}>
      <EnrolButton href={enrolHref} section={0} location="sticky_bar" className="btn btn-gold enrolbar-main">Enrol now</EnrolButton>
      <WhatsAppButton href={whatsappHref} section={0} location="sticky_bar" className="enrolbar-wa" label="Talk to Zara on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.500 9.500 0 0 0-8.200 14.300L2.500 21.500l4.800-1.300A9.500 9.500 0 1 0 12 2.500zm0 1.800a7.700 7.700 0 1 1-3.900 14.300l-.300-.200-2.700.700.700-2.600-.200-.300A7.700 7.700 0 0 1 12 4.300zM8.900 7.600c-.200 0-.500.100-.700.300-.300.300-.900.900-.900 2.100 0 1.200.900 2.400 1 2.600.100.200 1.800 2.800 4.400 3.800 2.100.800 2.600.700 3 .600.500-.100 1.500-.600 1.700-1.200.200-.600.200-1.100.100-1.200-.100-.100-.200-.200-.500-.300l-1.700-.800c-.200-.100-.400-.100-.600.100l-.800 1c-.100.200-.300.200-.500.100-.300-.100-1.100-.400-2-1.300-.800-.700-1.300-1.500-1.400-1.800-.100-.200 0-.400.100-.500l.400-.500c.100-.100.200-.300.200-.400.100-.200 0-.300 0-.400l-.800-1.800c-.200-.400-.300-.400-.500-.400z"/></svg>
      </WhatsAppButton>
    </div>
  )
}
