import course from '@/content/mastery/course.json'
import { signedEmbedUrl } from '@/lib/mastery/bunny'

type W = { file: string; title?: string; bunny?: { guid: string; status: string } }

const welcome = (prefix: string) => {
  const w = (course.welcome as W[]).find((l) => l.file.startsWith(prefix))
  return w?.bunny && w.bunny.status === 'ready' ? signedEmbedUrl(w.bunny.guid) : null
}

const frame = (src: string, title: string) => (
  <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 12, overflow: 'hidden', marginTop: 12 }}>
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="accelerometer; gyroscope; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
    />
  </div>
)

/** "Start here" at the top of the student dashboard. Two videos, in this order (Sardar, 2 Jan 2027):
 *  1. the roadmap (00-W11): what to do on day one, after every lecture, with the supervisor, and how the first client comes;
 *  2. the dashboard walkthrough (00-W10 since 16 Dec 2026, also the public /mastery video; was 00-W04): where everything is.
 *  Sardar's rule (12 Oct 2026): never swap these videos unless he asks.
 *  Always shown open with the players visible. Server-only: the embed URLs are signed here. */
export default function StartHere({ started }: { started: boolean }) {
  const roadmap = welcome('00-W11')
  const tour = welcome('00-W10')
  if (!roadmap && !tour) return null
  return (
    <section className="panel" id="start-here">
      <div className="eyebrow">Start here</div>
      {roadmap && (
        <>
          <h2 style={{ margin: '6px 0 0' }}>{started ? 'Your roadmap: AI Explorer to AI Entrepreneur' : 'Watch this first: your roadmap'} <span className="muted">· 15 min</span></h2>
          <p className="muted" style={{ marginTop: 12 }}>
            What to do in your first 24 hours, what to do after every lecture, how to use your supervisor, and how the first client comes. Seven levels, one road.
          </p>
          {frame(roadmap, 'Your roadmap: AI Explorer to AI Entrepreneur')}
        </>
      )}
      {tour && (
        <>
          <h2 style={{ margin: roadmap ? '28px 0 0' : '6px 0 0' }}>{roadmap ? 'Then: how this dashboard works' : started ? 'How this course works' : 'Watch this first: how to do this course'} <span className="muted">· 9 min</span></h2>
          <p className="muted" style={{ marginTop: 12 }}>
            Your AI Brain, the 18 AI Employees, how the course unlocks, and where your slides and downloads are. Watch it once before Module 1.
          </p>
          {frame(tour, 'How to do the DSP AI Agent Mastery course')}
        </>
      )}
    </section>
  )
}
