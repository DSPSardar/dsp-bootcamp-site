// src/app/og/route.tsx — draws a page's 1200x630 share card (added 2026-12-13).
//
// Called through ogImage() in src/lib/og.ts as /og?t=<title>&p=<path>&s=<sub>.
// Layout follows the DSP poster template (AI Brain/Context/Brand.md): navy
// #0E2A47, white Chat Brain logo with the red node, the tagline "Lessons nahi,
// system." large and bold, the page title, one red #E0202B band with black
// text. Fonts are bundled .woff files (no runtime Google Fonts request).
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const FONT_DIR = join(process.cwd(), 'src/app/og/fonts')

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><path d="M24 10 H72 A16 16 0 0 1 88 26 V56 A16 16 0 0 1 72 72 H42 L22 88 L26 72 H24 A16 16 0 0 1 8 56 V26 A16 16 0 0 1 24 10 Z" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/><path d="M30 41 L48 25 L66 41 L48 57 Z" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/><line x1="30" y1="41" x2="66" y2="41" stroke="#FFFFFF" stroke-width="2.5"/><line x1="48" y1="25" x2="48" y2="57" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="30" cy="41" r="4.5" fill="#FFFFFF"/><circle cx="48" cy="25" r="4.5" fill="#FFFFFF"/><circle cx="66" cy="41" r="4.5" fill="#FFFFFF"/><circle cx="48" cy="57" r="4.5" fill="#FFFFFF"/><circle cx="48" cy="41" r="6.5" fill="#E0202B"/></svg>`
const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(LOGO).toString('base64')}`

const NAVY = '#0E2A47'
const RED = '#E0202B'

function clip(s: string | null, max: number): string {
  const v = (s ?? '').replace(/\s+/g, ' ').trim()
  return v.length > max ? `${v.slice(0, max - 1).trimEnd()}…` : v
}

/** Title size steps down with length so it always fits two to three lines. */
function titleSize(t: string): number {
  if (t.length <= 22) return 96
  if (t.length <= 40) return 76
  if (t.length <= 64) return 60
  return 48
}

export async function GET(req: Request) {
  const params = new URL(req.url).searchParams
  const title = clip(params.get('t'), 110) || 'Digital Services Program'
  const sub = clip(params.get('s'), 90)
  const path = clip(params.get('p'), 60)

  const [extra, semi, body] = await Promise.all([
    readFile(join(FONT_DIR, 'montserrat-latin-800-normal.woff')),
    readFile(join(FONT_DIR, 'montserrat-latin-600-normal.woff')),
    readFile(join(FONT_DIR, 'inter-latin-500-normal.woff')),
  ])

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: NAVY, color: '#FFFFFF', fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '48px 64px 0', flexGrow: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_SRC} width={52} height={52} alt="" />
            <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 14 }}>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 26, lineHeight: 1 }}>DSP</div>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 600, fontSize: 13, marginTop: 4, opacity: 0.85 }}>Digital Services Program</div>
            </div>
          </div>
          <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 38, lineHeight: 1.15, marginTop: 30, letterSpacing: -0.5 }}>The miracle of AI: everyone is a programmer now. No code needed.</div>
          <div style={{ display: 'flex', flexGrow: 1, flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: titleSize(title), lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
            {sub ? <div style={{ fontSize: 30, marginTop: 16, opacity: 0.92 }}>{sub}</div> : null}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', height: 84, marginTop: 20, padding: '0 64px', background: RED, color: '#000000', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 34 }}>
          Your AI Brain is waiting with 18 AI Employees.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', height: 76, padding: '0 64px', fontSize: 22, opacity: 0.85 }}>
          {`digitalservicesprogram.com${path}`}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Montserrat', data: extra, weight: 800, style: 'normal' },
        { name: 'Montserrat', data: semi, weight: 600, style: 'normal' },
        { name: 'Inter', data: body, weight: 500, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000, immutable' },
    },
  )
}
