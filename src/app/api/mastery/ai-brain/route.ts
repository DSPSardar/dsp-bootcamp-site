import fs from 'node:fs'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { requireStudent, isAdminUser } from '@/lib/mastery/auth'
import { aiBrainUnlocked } from '@/lib/mastery/access'

/** Download of the DSP AI Brain (18 AI Employees). Active students who have completed
 *  every lesson of Module 1, and admins. The page hides the button too, but this route is the real lock.
 *  The ZIP lives in the repo (it is ~32 KB of Markdown), so there is no bucket to keep in sync:
 *  replace src/content/mastery/downloads/DSP-AI-Brain.zip and bump `pack` in ai-brain.json. */
export async function GET() {
  const { sb, user } = await requireStudent()
  const admin = await isAdminUser(user.email)
  if (!admin) {
    // Same rule as the dashboard layout: only active enrolments get course material.
    const { data: profile } = await sb.from('mastery_profiles').select('status').eq('id', user.id).maybeSingle()
    if (profile?.status !== 'active') return NextResponse.json({ error: 'Your enrolment is not active yet.' }, { status: 403 })
    if (!(await aiBrainUnlocked(sb, user))) {
      return NextResponse.json({ error: 'The AI Brain download unlocks after you complete Module 1.' }, { status: 403 })
    }
  }
  const file = path.join(process.cwd(), 'src/content/mastery/downloads/DSP-AI-Brain.zip')
  if (!fs.existsSync(file)) return NextResponse.json({ error: 'The AI Brain pack is not up yet.' }, { status: 404 })
  const buf = fs.readFileSync(file)
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="DSP-AI-Brain.zip"',
      'Content-Length': String(buf.length),
      'Cache-Control': 'private, no-store',
    },
  })
}
