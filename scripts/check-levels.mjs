#!/usr/bin/env node
// scripts/check-levels.mjs — the seven levels must cover every module of
// course.json exactly once, in teaching order, and name no module that does
// not exist. Exit 1 on any failure.
import { readFileSync } from 'node:fs'
import { register } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
process.removeAllListeners('warning')
process.on('warning', (w) => { if (w.name !== 'ExperimentalWarning') console.error(`${w.name}: ${w.message}`) })
register('./lib/ts-resolve-hooks.mjs', import.meta.url)
const { LEVELS } = await import('../src/content/mastery/levels.ts')
const course = JSON.parse(readFileSync(join(root, 'src/content/mastery/course.json'), 'utf8'))

const order = course.modules.map((m) => m.id)
const failures = []
const seen = new Map()
for (const l of LEVELS) for (const code of l.modules) {
  if (!order.includes(code)) failures.push(`level ${l.n} names ${code}, which is not in course.json`)
  if (seen.has(code)) failures.push(`${code} is in level ${seen.get(code)} and level ${l.n}`)
  seen.set(code, l.n)
}
for (const code of order) if (!seen.has(code)) failures.push(`${code} belongs to no level`)
// Levels must not interleave: every module of level n precedes every module of level n+1 in teaching order.
const flat = LEVELS.flatMap((l) => l.modules)
const sorted = [...flat].sort((a, b) => order.indexOf(a) - order.indexOf(b))
if (flat.join() !== sorted.join()) failures.push(`levels are not in teaching order — course.json order is ${order.join(' ')}, levels give ${flat.join(' ')}`)
if (LEVELS.length !== 7) failures.push(`expected 7 levels, found ${LEVELS.length}`)

if (failures.length) { failures.forEach((f) => console.error(`  ✗ ${f}`)); process.exit(1) }
console.error(`  ✓ 7 levels cover all ${order.length} modules once, in teaching order`)
