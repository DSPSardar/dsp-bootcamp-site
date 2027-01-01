// One message on every page (owner, 1 Jan 2027). Fails when a main page stops
// reading the shared copy, or when a retired heading or team name comes back.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const read = (p) => readFileSync(join(root, p), 'utf8')
let failed = false
const fail = (m) => { console.error(m); failed = true }

const message = read('src/content/message.ts')
const heading = /export const HEADING = '([^']+)'/.exec(message)?.[1]
const subline = /export const SUBLINE = '([^']+)'/.exec(message)?.[1]
if (!heading || !subline) fail('src/content/message.ts: HEADING and SUBLINE must be plain strings')

// 1. Every main page shows the message from the shared file.
const band = ['src/app/ai-brain/page.tsx', 'src/app/ai-employees/page.tsx', 'src/app/pricing/page.tsx', 'src/app/about/page.tsx']
for (const f of [...band, 'src/app/mastery/page.tsx']) if (!read(f).includes('<OneMessage')) fail(`${f}: must show the <OneMessage /> band (Part 1 and Part 2)`)
for (const f of ['src/app/page.tsx', 'src/app/mastery/page.tsx']) {
  const s = read(f)
  if (!s.includes("from '@/content/message'") || !s.includes('<h1>{HEADING}</h1>')) fail(`${f}: the h1 must be {HEADING} from src/content/message.ts`)
}

// 2. Nobody types the heading, the sub-line or a team name by hand.
const brain = JSON.parse(read('src/content/mastery/ai-brain.json'))
const teamNames = brain.teams.map((t) => t.name)
if (teamNames.length !== 4) fail(`ai-brain.json: expected four teams, found ${teamNames.length}`)
const members = brain.teams.flatMap((t) => t.employees)
if (members.length !== brain.pack.employees || new Set(members).size !== members.length) fail('ai-brain.json: the teams must hold every AI Employee exactly once')
const retired = ['Marketing and brand', 'YOUR AI WORKFORCE', 'BUILD IT YOURSELF', 'in three teams', 'three orbits']
const allowed = new Set(['src/content/message.ts', 'src/content/mastery/ai-brain.json'])
const walk = (d) => readdirSync(join(root, d)).flatMap((n) => { const p = `${d}/${n}`; return statSync(join(root, p)).isDirectory() ? walk(p) : [p] })
for (const f of [...walk('src/app'), ...walk('src/components'), ...walk('src/content')]) {
  if (!/\.(tsx?|json)$/.test(f) || f.includes('tutor-index') || f.includes('posts.json') || f.startsWith('src/app/app/') || allowed.has(f)) continue
  const s = read(f)
  if (heading && s.includes(heading)) fail(`${f}: types the site heading by hand; import HEADING from src/content/message.ts`)
  if (subline && s.includes(subline)) fail(`${f}: types the sub-line by hand; import SUBLINE from src/content/message.ts`)
  for (const r of retired) if (s.includes(r)) fail(`${f}: "${r}" was retired on 1 Jan 2027`)
  for (const t of teamNames) if (s.includes(`'${t}'`) || s.includes(`"${t}"`)) fail(`${f}: types the team name "${t}" by hand; read TEAMS from src/content/message.ts`)
}

// 3. The levels have one list of names.
const levels = [...read('src/content/mastery/levels.ts').matchAll(/n: (\d), name: '([^']+)'/g)].map((m) => m[2])
if (levels.length !== 7) fail(`levels.ts: expected seven levels, found ${levels.length}`)

if (failed) process.exit(1)
console.log(`one message: heading, sub-line, ${teamNames.length} teams, ${members.length} AI Employees and ${levels.length} levels are single-sourced`)
