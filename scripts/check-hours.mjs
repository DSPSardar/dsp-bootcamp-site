#!/usr/bin/env node
// scripts/check-hours.mjs — compares the hours the site CLAIMS
// (`mastery.lectureHours` in site.ts, and the PT..H workload in the /mastery
// schema) with the lesson time that actually exists in course.json.
//
// Every statistic on the site needs a primary source (CLAUDE.md). For the
// course length the primary source is course.json itself, so the claim may
// never exceed the sum of the live lessons' minutes. Archived lessons and the
// "vault bonus" classes are not shown to a buyer as the course and are not
// counted; they are reported separately so the gap is visible.
//
//   node scripts/check-hours.mjs            # strict: exit 1 when a claim exceeds the lessons
//   node scripts/check-hours.mjs --report   # report only, never fails
//
// Claims are whole hours, so a claim passes when it is at most the live time
// rounded to the nearest hour (14.7 h live → '15' passes, '16' fails). The
// schema derives its PT..H from mastery.lectureHours, so one figure is checked.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const strict = !process.argv.includes('--report')
const course = JSON.parse(readFileSync(join(root, 'src/content/mastery/course.json'), 'utf8'))
const site = readFileSync(join(root, 'src/config/site.ts'), 'utf8')
const schema = readFileSync(join(root, 'src/app/mastery/schema.ts'), 'utf8')

const mins = (lessons) => lessons.reduce((n, l) => n + (Number(l.minutes) || 0), 0)
const live = course.modules.reduce((n, m) => n + mins(m.lessons.filter((l) => l.bunny && l.bunny.status === 'ready')), 0)
const planned = course.modules.reduce((n, m) => n + mins(m.lessons), 0)
const archived = course.modules.reduce((n, m) => n + mins(m.archived ?? []), 0)
const bonus = mins(course.vault ?? [])
const welcome = mins(course.welcome ?? [])
const h = (m) => (m / 60).toFixed(1)

const claim = Number((site.match(/lectureHours:\s*'(\d+)\+?'/) || [])[1])
const bonusClaim = Number((site.match(/bonusHours:\s*'(\d+)\+?'/) || [])[1])
const derived = (schema.match(/PT\$\{mastery\.lectureHours\}H/g) || []).length
const workloads = [...schema.matchAll(/PT(\d+)H(?![MS])/g)].map((m) => Number(m[1]))
const roundH = (m) => Math.round(m / 60)

console.error(`  lessons live on Bunny: ${live} min (${h(live)} h) in ${course.modules.reduce((n, m) => n + m.lessons.filter((l) => l.bunny && l.bunny.status === 'ready').length, 0)} lessons`)
console.error(`  lessons incl. unrecorded: ${planned} min (${h(planned)} h)`)
console.error(`  welcome videos: ${welcome} min · vault bonus classes: ${bonus} min (${h(bonus)} h) · archived lectures: ${archived} min (${h(archived)} h)`)
console.error(`  claimed on the site: lectureHours '${claim}' · bonusHours '${bonusClaim}' · schema workload ${derived ? `PT\${lectureHours}H ×${derived}` : ''}${workloads.map((w) => `PT${w}H`).join(', ')}${derived || workloads.length ? '' : 'none'}`)

const failures = []
if (!claim) failures.push('mastery.lectureHours is missing or not a whole number')
if (claim > roundH(live)) failures.push(`site claims ${claim} hours but only ${h(live)} h of lessons are live (${h(live + bonus)} h even with the bonus classes)`)
if (bonusClaim > roundH(bonus)) failures.push(`site claims ${bonusClaim} bonus hours but the vault holds ${h(bonus)} h`)
if (!derived) failures.push('the /mastery schema no longer derives PT..H from mastery.lectureHours')
for (const w of workloads) if (w > roundH(live)) failures.push(`schema hard-codes PT${w}H but only ${h(live)} h of lessons are live`)

if (failures.length) {
  failures.forEach((f) => console.error(`  ${strict ? '✗' : '⚠'} ${f}`))
  if (strict) process.exit(1)
} else console.error('  ✓ the hours claim is covered by live lessons')
