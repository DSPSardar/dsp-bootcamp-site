#!/usr/bin/env node
// scripts/check-level-demos.mjs — the seven-level demo on /mastery must stay honest:
// one demo per module in teaching order, no release before every check passes, results
// that expire when what they tested changes, and example prices that are never the
// real course fee. Exit 1 on any failure.
import { readFileSync } from 'node:fs'
import { register } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
process.removeAllListeners('warning')
process.on('warning', (w) => { if (!/ExperimentalWarning|DeprecationWarning/.test(w.name)) console.error(`${w.name}: ${w.message}`) })
register('./lib/ts-resolve-hooks.mjs', import.meta.url)
const { labels, actions, slots, work, start, update, finished, ready, picker, notes, fee, duplicateTest, overBudget } = await import('../src/components/mastery-os/agency.ts')
const { LEVELS } = await import('../src/content/mastery/levels.ts')
const read = (f) => readFileSync(join(root, f), 'utf8')

const failures = []
const check = (ok, message) => { if (!ok) failures.push(message) }

// one demo and one tab name per module
const count = LEVELS.reduce((a, l) => a + l.modules.length, 0)
const story = read('src/components/mastery-os/ViewingStory.tsx')
for (let i = 1; i <= count; i++) check(new RegExp(`'${String(i).padStart(2, '0')}': \\w+`).test(story), `module ${i} has no demo`)
check(labels.length === LEVELS.length && actions.length === LEVELS.length, 'every level needs tab names and an action')
LEVELS.forEach((l, i) => check(labels[i]?.length === l.modules.length, `level ${l.n} has ${l.modules.length} modules but ${labels[i]?.length} tab names`))

// Level 6: nothing is released until the test, the access rule and the limit all pass
let d = start
const go = (patch) => (d = update(d, patch))
check(!finished(d).some(Boolean), 'a new visitor has finished nothing')
go({ version: 'new' }); go({ slot: slots[1] }); go({ run: 'ruled' }); go({ privacy: true }); go({ cap: true }); go({ deployed: true })
check(!ready(d) && !d.deployed, 'a rule that was never tested again must not deploy')
go({ run: 'passed' }); go({ deployed: true })
check(d.deployed, 'three passing checks must allow the release')
go({ version: 'saved' })
check(d.deployed, 'committing the same version keeps its test result')
for (const [patch, why] of [[{ slot: slots[0] }, 'another time'], [{ version: 'old' }, 'an older version'], [{ cap: false }, 'no spending limit'], [{ privacy: false }, 'an open buyer list']])
  check(!update(d, patch).deployed, `${why} must take the release offline`)
check(overBudget(d) && duplicateTest(slots[0], false).bookings === 2 && duplicateTest(slots[0], true).bookings === 1, 'the double booking test must fail without the rule and pass with it')

// Level 5: v1 removes the picker, v2 brings it back with the visitor's time
const v1 = update(d, { version: 'old' }), v2 = update(v1, { version: 'saved' })
check(!picker(v1) && picker(v2) && v2.slot === slots[1], 'restoring v1 then v2 must remove the picker and bring it back')

// Level 3: no approval, no row
check(!finished(update(start, { nine: true }))[2], '9 am without an approval must not finish Level 3')
check(!update(update(update(start, { draft: 'approved' }), { nine: true }), { draft: 'back' }).nine, 'sending a reply back must undo the 9 am run')

// example prices: never the course fee, always labelled
const real = Number(/feePkr:\s*([\d_]+)|priceDisplay:\s*'PKR ([\d,]+)'/.exec(read('src/config/site.ts'))?.slice(1).find(Boolean)?.replace(/[_,]/g, ''))
check(real > 0, 'could not read the course fee from site.ts')
const totals = [false, true].flatMap((sync) => [false, true].map((training) => fee({ ...start, sync, training })))
for (const n of [...work.map((w) => w.fee), ...totals]) check(n !== real, `example price ${n} is the real course fee`)
const text = notes(d, LEVELS.map((l) => l.name))
check(/simulation/.test(text) && /example price/.test(text), 'the saved notes must say it was a simulation with example prices')

if (failures.length) { failures.forEach((f) => console.error(`  ✗ ${f}`)); process.exit(1) }
console.error(`  ✓ ${count} demos in teaching order; release gate, versions, approval and example prices hold`)
