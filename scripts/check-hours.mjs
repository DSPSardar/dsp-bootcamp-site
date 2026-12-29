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
//   node scripts/check-hours.mjs            # report; exit 1 only with --strict
//   node scripts/check-hours.mjs --strict   # exit 1 when the claim exceeds the lessons
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const strict = process.argv.includes('--strict')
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
const workloads = [...schema.matchAll(/PT(\d+)H/g)].map((m) => Number(m[1]))

console.error(`  lessons live on Bunny: ${live} min (${h(live)} h) in ${course.modules.reduce((n, m) => n + m.lessons.filter((l) => l.bunny && l.bunny.status === 'ready').length, 0)} lessons`)
console.error(`  lessons incl. unrecorded: ${planned} min (${h(planned)} h)`)
console.error(`  welcome videos: ${welcome} min · vault bonus classes: ${bonus} min (${h(bonus)} h) · archived lectures: ${archived} min (${h(archived)} h)`)
console.error(`  claimed on the site: lectureHours '${claim}+' · schema workload ${workloads.map((w) => `PT${w}H`).join(', ') || 'none'}`)

const failures = []
if (claim && claim * 60 > live) failures.push(`site claims ${claim}+ hours but only ${h(live)} h of lessons are live (${h(live + bonus)} h even with the bonus classes)`)
for (const w of workloads) if (w * 60 > live) failures.push(`schema says PT${w}H but only ${h(live)} h of lessons are live`)

if (failures.length) {
  failures.forEach((f) => console.error(`  ${strict ? '✗' : '⚠'} ${f}`))
  if (strict) process.exit(1)
} else console.error('  ✓ the hours claim is covered by live lessons')
