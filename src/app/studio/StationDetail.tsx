import Link from 'next/link'
import type { Station } from './stations'

/** What one AI Employee does. Used by the phone list and the map panel. */
export default function StationDetail({ station, onNavigate }: { station: Station; onNavigate?: () => void }) {
  return (
    <>
      <p>{station.role}</p>
      <p><b>Reads from the AI Brain:</b> {station.reads}</p>
      {station.jobId && <p><a href={`#job-${station.jobId}`} onClick={onNavigate}>See a real job by the {station.name}</a></p>}
      <p><Link prefetch={false} href="/ai-employees#team">See all the AI Employees</Link></p>
    </>
  )
}
