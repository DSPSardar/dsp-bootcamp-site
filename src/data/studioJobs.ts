// src/data/studioJobs.ts: the real jobs shown on /studio. Sardar fills this in.
//
// Rules:
//   - `request` is the exact words that were typed. Never reworded or invented.
//   - `result` is the real finished output, nothing mocked up.
//   - Nothing here may show +92 311 8122222, a client's private work, or a
//     person who has not agreed to be named.
//   - A field still starting with TODO keeps the page from going live: a
//     production build stops (see the guard at the bottom).
import { NUM } from './brandingSystem'

export type StudioRecording = {
  /** Bunny GUID. Also add it to PUBLIC_EMBED_GUIDS in src/lib/mastery/bunny.ts. */
  guid: string
  /** 16:9 still, e.g. /studio/poster-designer-poster.jpg */
  poster: string
  title: string
  description: string
  /** ISO date and ISO 8601 duration, for the VideoObject node. */
  uploadDate: string
  duration: string
}
export type StudioJob = {
  id: string
  /** Must be one of the 18, spelled as in ai-brain.json. */
  employee: string
  request: string
  /** One line: what it read from the AI Brain for this job. */
  read: string
  result: {
    kind: 'image' | 'video' | 'document'
    /** What the visitor is looking at; doubles as the image's alt text. */
    caption: string
    /** The result itself, or a still of the video. A file under /public/studio. */
    image?: { src: string; width: number; height: number }
    /** kind 'video': its Bunny GUID, also allow-listed like a recording's. */
    guid?: string
    /** kind 'document': the full text, when the result is words (a script). */
    text?: string
    /** Public link to the original, e.g. the page that was built. */
    href?: string
  }
  recording?: StudioRecording
}

export const STUDIO_JOBS: readonly StudioJob[] = [
  {
    id: 'poster',
    employee: 'Poster Designer',
    request: 'TODO: the exact words typed',
    read: 'TODO: what it read for this job',
    result: { kind: 'image', caption: 'TODO: poster, exported with +92 342 0580864' },
  },
  {
    id: 'reels',
    employee: 'Content Creator',
    request: 'TODO: the exact words typed',
    read: 'TODO: what it read for this job',
    result: { kind: 'document', caption: 'TODO: Reel script, without the 311 number' },
  },
  {
    id: 'video',
    employee: 'Video Editor',
    request: 'TODO: the exact words typed',
    read: 'TODO: what it read for this job',
    result: { kind: 'video', caption: 'TODO: finished video, without the 311 number' },
  },
]

for (const job of STUDIO_JOBS) {
  if (!NUM.has(job.employee)) throw new Error(`studioJobs.ts names "${job.employee}", who is not one of the AI Employees`)
}
const unfinished = STUDIO_JOBS.filter((job) => JSON.stringify(job).includes('TODO')).map((job) => job.id)
// NEXT_PHASE keeps `npm run dev` usable: a local .env may carry VERCEL_ENV=production.
if (unfinished.length && process.env.VERCEL_ENV === 'production' && process.env.NEXT_PHASE === 'phase-production-build') {
  throw new Error(`studioJobs.ts still has TODO in: ${unfinished.join(', ')}. Finish these before /studio goes live.`)
}
