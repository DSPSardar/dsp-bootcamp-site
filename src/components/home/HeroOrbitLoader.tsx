'use client'
import dynamic from 'next/dynamic'
import type { OrbitTeam } from './HeroOrbit'

// Loads the hero orbit as a client-only chunk after the hero text, so the
// headline stays the page's largest paint. The .orbit box has a fixed size
// in home.css, which is what the orbit fills when it arrives: no shift.
const HeroOrbit = dynamic(() => import('./HeroOrbit'), { ssr: false })

export default function HeroOrbitLoader(props: { teams: OrbitTeam[]; initial: string }) {
  return (
    <div className="orbit">
      <HeroOrbit {...props} />
    </div>
  )
}
