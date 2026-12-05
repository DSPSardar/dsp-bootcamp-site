import fs from 'node:fs'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { requireStudent } from '@/lib/mastery/auth'

/** Download of the DSP AI Brain starter pack (folder + 12 AI employees). Enrolled students only.
 *  The ZIP lives in the repo (it is ~32 KB of Markdown), so there is no bucket to keep in sync:
 *  replace src/content/mastery/downloads/DSP-AI-Brain.zip and bump `pack` in ai-brain.json. */
export async function GET() {
  await requireStudent()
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
