'use client'
// One AI Employee in the list under the map (the map itself on a phone).
import { track } from '@/lib/track'
import StationDetail from './StationDetail'
import type { Station } from './stations'

export default function StationItem({ station }: { station: Station }) {
  return (
    <details
      id={station.id}
      onToggle={(e) => { if (e.currentTarget.open) track('studio_station_open', { station: station.name, source: 'list' }) }}
    >
      <summary>{station.name}</summary>
      <StationDetail station={station} />
    </details>
  )
}
