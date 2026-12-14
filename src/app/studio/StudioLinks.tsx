'use client'
// src/app/studio/StudioLinks.tsx: the page's two actions, and the wrapper
// that counts video plays. Each button fires the site-wide event (so /studio
// shows up in the same reports as every other page) plus its own studio_*
// event (so this page's buttons can be compared with /mastery's).
import { useRef } from 'react'
import { track } from '@/lib/track'

export function ZaraButton({ href, location }: { href: string; location: string }) {
  return (
    <a
      className="btn btn-gold"
      href={href}
      target="_blank"
      rel="noopener"
      onClick={() => {
        track('whatsapp_cta_click', { cta: `studio_${location}_zara` })
        track('studio_zara_click', { location })
      }}
    >
      Talk to Zara
    </a>
  )
}

export function BrainButton({ location, main = false, children = 'Get the AI Brain' }: { location: string; main?: boolean; children?: React.ReactNode }) {
  return (
    <a
      className={`btn ${main ? 'btn-gold' : 'btn-ghost'}`}
      href="/mastery"
      onClick={() => {
        track('academy_cta_click', { cta: `studio_${location}` })
        track('studio_mastery_click', { location })
      }}
    >
      {children}
    </a>
  )
}

/** Wraps a click-to-play video. Counts the first press of its play button. */
export function PlayTracker({ video, children }: { video: string; children: React.ReactNode }) {
  const counted = useRef(false)
  return (
    <div
      onClickCapture={(e) => {
        if (counted.current || !(e.target as Element).closest('button')) return
        counted.current = true
        track('studio_video_play', { video })
      }}
    >
      {children}
    </div>
  )
}
