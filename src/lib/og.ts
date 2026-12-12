// src/lib/og.ts — per-page share images (added 2026-12-13).
//
// Facebook, WhatsApp and LinkedIn show whatever og:image a page names. Every
// page used to name the same sitewide /og-card.png, so every shared link showed
// the same card. ogImage() points a page at /og (src/app/og/route.tsx), which
// draws a 1200x630 card from the page's own title: navy, white logo, the
// tagline, the title, one red band. Brand rules: AI Brain/Context/Brand.md.

/** Drop the trailing " | DSP" / ", DSP" brand suffix a <title> carries. */
function cleanTitle(title: string): string {
  return title.replace(/\s*(\||,|—|-)\s*DSP\s*$/i, '').trim()
}

/**
 * Share-image entry for `openGraph.images`.
 * @param title the page title (the brand suffix is stripped)
 * @param path  the page path, printed small on the card
 * @param sub   optional one-line subtitle
 */
export function ogImage(title: string, path?: string, sub?: string) {
  const q = new URLSearchParams({ t: cleanTitle(title) })
  if (path) q.set('p', path)
  if (sub) q.set('s', sub)
  return { url: `/og?${q.toString()}`, width: 1200, height: 630, alt: cleanTitle(title) }
}
