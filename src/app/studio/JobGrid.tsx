'use client'
// src/app/studio/JobGrid.tsx: the real-job cards. A finished job's result, and
// its screen recording if it has one, open large in a native <dialog>, which
// brings Escape, the focus trap and focus return with it.
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { StudioJob } from '@/data/studioJobs'
import { track } from '@/lib/track'

type Job = StudioJob & { team: string }
type Open = { job: Job; view: 'result' | 'recording' }

function Player({ guid, title }: { guid: string; title: string }) {
  return <iframe className="studio-player" src={`/api/video/${guid}`} title={title} allow="autoplay;encrypted-media;picture-in-picture" allowFullScreen />
}

/** `videos` is false when the video service is not configured: no dead players. */
export default function JobGrid({ jobs, videos }: { jobs: Job[]; videos: boolean }) {
  const [open, setOpen] = useState<Open | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (open) dialog.current?.showModal() }, [open])

  const show = (job: Job, view: Open['view']) => {
    setOpen({ job, view })
    track('studio_job_open', { job: job.id, view })
    // Opening a video here is its play button: the player starts in the window.
    if (view === 'recording' || job.result.kind === 'video') track('studio_video_play', { video: `${job.id}_${view}` })
  }

  const canOpen = ({ result: r }: Job) => Boolean(r.text || (r.kind === 'video' ? videos && r.guid : r.image))

  return (
    <>
      <div className="studio-jobs">
        {jobs.map((job) => {
          const { result } = job
          const openLabel = result.kind === 'video' ? 'Play video' : 'Open full size'
          const face = result.image
            ? <Image src={result.image.src} alt={result.caption} width={result.image.width} height={result.image.height} sizes="(max-width: 999px) 100vw, 360px" />
            : result.text
              ? <p className="job-sheet">{result.text}</p>
              : <span>{result.caption}</span>
          return (
            <article className="card" key={job.id} id={`job-${job.id}`}>
              <div className="job-result">
                {face}
                {canOpen(job) && (
                  <button type="button" aria-label={`${openLabel}: ${result.caption}`} onClick={() => show(job, 'result')}>
                    <span>{openLabel}</span>
                  </button>
                )}
              </div>
              <div className="job-text">
                <h3>{job.employee}</h3>
                <dl>
                  <div><dt>The request</dt><dd><q>{job.request}</q></dd></div>
                  <div><dt>Who did it</dt><dd>{job.employee}, {job.team} team</dd></div>
                  <div><dt>What it read from the AI Brain</dt><dd>{job.read}</dd></div>
                  <div><dt>The result</dt><dd>{result.caption}</dd></div>
                </dl>
                {videos && job.recording && (
                  <button type="button" className="job-watch" onClick={() => show(job, 'recording')}>Watch it being made</button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <dialog
        ref={dialog}
        className="studio-dialog"
        aria-labelledby="studio-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      >
        {open && (
          <div className="studio-dialog-in">
            <div className="studio-dialog-head">
              <h3 id="studio-dialog-title">{open.view === 'recording' ? open.job.recording?.title : open.job.result.caption}</h3>
              <button type="button" className="studio-x" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
            </div>
            {open.view === 'recording' && open.job.recording
              ? <Player guid={open.job.recording.guid} title={open.job.recording.title} />
              : open.job.result.kind === 'video' && open.job.result.guid
                ? <Player guid={open.job.result.guid} title={open.job.result.caption} />
                : open.job.result.text
                  ? <div className="job-sheet-full" tabIndex={0} role="region" aria-label={open.job.result.caption}>{open.job.result.text}</div>
                  : open.job.result.image && (
                    <Image src={open.job.result.image.src} alt={open.job.result.caption} width={open.job.result.image.width} height={open.job.result.image.height} sizes="(max-width: 1100px) 94vw, 1040px" />
                  )}
            {open.view === 'result' && open.job.result.href && (
              <a className="btn btn-gold btn-sm" href={open.job.result.href} target="_blank" rel="noopener">Open the original</a>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
