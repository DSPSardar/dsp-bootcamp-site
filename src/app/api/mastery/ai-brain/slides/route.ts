import fs from 'node:fs'
import path from 'node:path'
import { NextResponse } from 'next/server'
import brain from '@/content/mastery/ai-brain.json'
import { requireStudent, isAdminUser } from '@/lib/mastery/auth'
import { aiBrainUnlocked, brainLessonAlwaysOpen } from '@/lib/mastery/access'

type SlideLesson = { id: string; slides?: { file: string; count: number } }

/** Slide deck (PDF) of one AI Brain lesson, e.g. ?l=L05. Same lock as the lesson itself: the first
 *  and last lessons are open to every active student, the others open after Module 1.
 *  The file name comes from ai-brain.json, never from the request. */
export async function GET(req: Request) {
  const { sb, user } = await requireStudent()
  const lessons = brain.lessons as SlideLesson[]
  const id = new URL(req.url).searchParams.get('l')
  const index = lessons.findIndex((l) => l.id === id)
  const slides = lessons[index]?.slides
  if (!slides) return NextResponse.json({ error: 'There are no slides for this lesson.' }, { status: 404 })

  if (!(await isAdminUser(user.email))) {
    const { data: profile } = await sb.from('mastery_profiles').select('status').eq('id', user.id).maybeSingle()
    if (profile?.status !== 'active') return NextResponse.json({ error: 'Your enrolment is not active yet.' }, { status: 403 })
    if (!brainLessonAlwaysOpen(index, lessons.length) && !(await aiBrainUnlocked(sb, user))) {
      return NextResponse.json({ error: 'These slides unlock after you complete Module 1.' }, { status: 403 })
    }
  }

  const file = path.join(process.cwd(), 'src/content/mastery/downloads/slides', slides.file)
  if (!fs.existsSync(file)) return NextResponse.json({ error: 'These slides are not up yet.' }, { status: 404 })
  const buf = fs.readFileSync(file)
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="DSP-${slides.file}"`,
      'Content-Length': String(buf.length),
      'Cache-Control': 'private, no-store',
    },
  })
}
