import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))

// V3 primary nav (owner ruling 15 Sep 2026), identical on both shells:
// AI Employees · Pricing · Mastery · Case Studies · About · Blog
// (Agent Hub, a homepage anchor, replaced by Pricing on 19 Dec 2026: the
// V7 homepage has no #agent-hub section.)
// + one CTA [Talk to Zara] → WhatsApp (agency.zaraDemoWaNumber). /academy/bootcamp and /contact are out of nav but stay
// live via the footers. /agents and /channelops now redirect to /mastery
// (owner ruling 19 Dec 2026: one product, one price).
const navSources = [
  'src/components/Nav.tsx', // blog/contact shell
  'src/components/site/SiteHeader.tsx', // company shell
]

{
  const nav = readFileSync(join(root, 'src/content/nav.ts'), 'utf8')
  const missing = ['/ai-brain', '/ai-employees', '/pricing', '/mastery', '/agents/case-studies', '/about', '/blog'].filter((href) => !nav.includes(`href: '${href}'`))
  if (missing.length > 0) { console.error(`src/content/nav.ts: missing required nav links: ${missing.join(', ')}`); process.exitCode = 1 }
  const os = readFileSync(join(root, 'src/components/mastery-os/Nav.tsx'), 'utf8')
  if (!os.includes("from '@/content/nav'")) { console.error('src/components/mastery-os/Nav.tsx: the /mastery menu must read src/content/nav.ts'); process.exitCode = 1 }
}

const requiredLinks = [
  '/ai-employees',
  '/pricing',
  '/mastery',
  '/agents/case-studies',
  '/about',
  '/blog',
]

// The single nav CTA: label + Zara's WhatsApp line from config.
const requiredCtaLabel = 'Talk to Zara'
const requiredCtaHref = 'agency.zaraDemoWaNumber'

// Headings that must never return to a nav or footer (owner ruling 15 Sep 2026).
const bannedHeadings = ['DSP Academy', 'Agentic Lab</h3>', 'AI Agents</h3>', '>Academy<']

// Both footers must keep the pages that left the header reachable.
const footerSources = {
  'src/components/site/SiteFooter.tsx': ['/contact', '/academy/bootcamp'],
  'src/components/Footer.tsx': ['/contact'],
}

let failed = false

for (const file of navSources) {
  const source = readFileSync(join(root, file), 'utf8')

  // Since 1 Jan 2027 the list lives in src/content/nav.ts; a menu must read it
  // and must not keep a copy of its own.
  if (!source.includes("from '@/content/nav'") || !source.includes('SITE_NAV')) {
    console.error(`${file}: must read its links from src/content/nav.ts (SITE_NAV)`)
    failed = true
  }
  if (/href: '\//.test(source)) {
    console.error(`${file}: keeps its own nav links; they belong in src/content/nav.ts`)
    failed = true
  }

  if (!source.includes(requiredCtaLabel)) {
    console.error(`${file}: nav CTA must be labelled "${requiredCtaLabel}"`)
    failed = true
  }
  if (!source.includes(requiredCtaHref)) {
    console.error(`${file}: nav CTA must link Zara's WhatsApp line (agency.zaraDemoWaNumber)`)
    failed = true
  }
}

for (const [file, hrefs] of Object.entries(footerSources)) {
  const source = readFileSync(join(root, file), 'utf8')
  const missing = hrefs.filter((href) => !source.includes(`"${href}"`) && !source.includes(`'${href}'`))
  if (missing.length > 0) {
    console.error(`${file}: footer must keep out-of-nav pages reachable: ${missing.join(', ')}`)
    failed = true
  }
}

for (const file of [...navSources, ...Object.keys(footerSources)]) {
  const source = readFileSync(join(root, file), 'utf8')
  const hit = bannedHeadings.find((h) => source.includes(h))
  if (hit) {
    console.error(`${file}: nav/footer heading "${hit}" was retired — do not reintroduce it`)
    failed = true
  }
}

if (failed) {
  console.error('Site navigation must work from every page.')
  process.exit(1)
}
