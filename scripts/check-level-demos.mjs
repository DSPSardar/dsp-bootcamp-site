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
const { labels, actions, visitChange, agencies, usd, slots, work, guards, start, update, finished, ready, picker, building, latest, protections, notes, fee, scopeKey, handoverRead, heardRight, summary, outcomes, duplicateTest, overBudget } = await import('../src/components/mastery-os/agency.ts')
const { report } = await import('../src/components/mastery-os/report.ts')
const { BUSINESSES } = await import('../src/content/mastery/os-simulator.ts')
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

// Level 6: nothing is released until the app is there, the test passed on it, and all four protections are on
let d = start
const go = (patch) => (d = update(d, patch))
const all = Object.fromEntries(guards.map((g) => [g.key, true]))
check(!finished(d).some(Boolean), 'a new visitor has finished nothing')
check(guards.length === 4, 'Level 6 teaches four protections')
go({ version: 'new' }); go({ slot: slots[1] }); go({ run: 'ruled' }); go(all); go({ deployed: true })
check(!ready(d) && !d.deployed, 'a rule that was never tested again must not deploy')
go({ run: 'passed' }); go({ deployed: true })
check(d.deployed, 'passing every check must allow the release')
go({ version: 'saved' })
check(d.deployed, 'committing the same version keeps its test result')
{
  const first = visitChange(d.visitor, { booked: true, second: true })
  const moved = update(d, { visitor: visitChange(first, { slot: slots[0] }) })
  check(moved.deployed && moved.run === 'passed' && moved.visitor.slot === slots[0] && moved.slot === slots[1], 'changing a visit in the live demo must not invalidate the tested app')
  check(!moved.visitor.booked && !moved.visitor.second, 'a different time clears the old request and duplicate warning')
  const sent = update(moved, { visitor: visitChange(moved.visitor, { booked: true }) })
  check(sent.deployed && sent.visitor.booked && !sent.booked, 'the new request belongs only to the live preview')
  check(!update(sent, { version: 'old' }).visitor, 'restoring a different build must clear the preview')
}
check(agencies.map(a => a.city).join('/') === 'Austin/London/Dubai' && new Set(agencies.map(a => a.buyer)).size === 3, 'three cities must have separate buyer records')
for (const [patch, why] of [[{ slot: slots[0] }, 'another time'], [{ version: 'old' }, 'an older version'], [{ phone: true }, 'a new field on the form'], [{ map: true }, 'a new directions link'], ...guards.map((g) => [{ [g.key]: false }, `${g.name} switched off`])])
  check(!update(d, patch).deployed, `${why} must take the release offline`)
check(overBudget(d) && duplicateTest(slots[0], false).bookings === 2 && duplicateTest(slots[0], true).bookings === 1, 'the double booking test must fail without the rule and pass with it')
check(protections(update(start, { privacy: true, cap: true })) === 2, 'the shield fills one part per protection')

// Regression: Level 5 restored to version 1 has no booking feature, so Level 6 has nothing to test or deploy
{
  const old = update(d, { version: 'old' })
  check(!picker(old) && old.run === 'idle' && !ready(old) && !old.deployed, 'restoring version 1 must clear the test result and the release')
  const forced = update(update(old, { run: 'passed' }), { deployed: true })
  check(!forced.deployed, 'a passed test must not deploy an app that has no booking feature')
  check(!update(update(update(start, { run: 'passed', ...all }), { deployed: true }), {}).deployed, 'opening Level 6 with nothing built must not deploy')
  const sample = update(start, { version: 'saved', sample: true })
  check(picker(sample) && sample.run === 'idle' && sample.commits === 1, 'the sample app loads as a saved build with no test result')
  let s2 = sample
  for (const patch of [{ run: 'failed' }, { run: 'ruled' }, { run: 'passed' }, all, { deployed: true }]) s2 = update(s2, patch)
  check(s2.deployed, 'the sample app can be tested and deployed')
}

// Regression: a build keeps running when the visitor opens another module, and cannot deploy half-built
{
  let b = update(start, { build: 0 })
  b = update(b, { page: 1 }) // the Website module
  check(building(b) && b.build === 0, 'changing module must not cancel a build')
  check(!ready(update(b, { run: 'passed', ...all })), 'an app that is still building is not ready')
  b = update(b, { build: -1, version: 'new' })
  check(picker(b) && !building(b), 'a finished build has the time picker')
}

// Level 5: v1 removes the picker, v2 brings it back with the visitor's time, v3 holds later requests
const v1 = update(d, { version: 'old' }), v2 = update(v1, { version: 'saved' })
check(!picker(v1) && picker(v2) && v2.slot === slots[1] && v2.restored, 'restoring v1 then v2 must remove the picker and bring it back')
check(latest(v2) === 2 && latest(update(update(v2, { phone: true, version: 'new' }), { version: 'saved' })) === 3, 'a second checkpoint is version 3')
check(!finished(update(start, { version: 'saved' }))[4] && finished(update(update(start, { version: 'saved', slot: slots[0] }), { booked: true }))[4], 'Level 5 needs a saved version and a requested visit')
check(!update(update(update(start, { version: 'saved', slot: slots[0] }), { booked: true }), { slot: slots[1] }).booked, 'choosing another time clears the request')

// Level 7: the example proposal adds up, and the handover is read for one scope only
check(usd(fee(start)) === '$1,200' && fee({ ...start, sync: true, training: true }) === 1700 && fee({ ...start, sync: true }) === 1550, 'the example proposal must go from $1,200 to $1,700')
{
  let h = update(start, { specific: true })
  h = update(h, { handoverFor: scopeKey(h) })
  check(!finished(h)[6], 'skipping client discovery must not complete the handover')
  h = update(h, { night: true, lost: true })
  check(handoverRead(h) && finished(h)[6], 'reading the guide for the current scope finishes Level 7')
  h = update(h, { sync: true })
  check(!handoverRead(h) && !finished(h)[6], 'changing the scope after reading the guide must ask for it to be read again')
  h = update(h, { handoverFor: scopeKey(h) })
  check(finished(h)[6], 'reading the revised guide finishes Level 7 again')
  check(heardRight({ ...start, night: true, lost: true }) && !heardRight({ ...start, night: true, lost: true, logo: true }), 'discovery is right only with what the client said')
}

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

check(/not a certificate/i.test(text), 'the saved notes must say they are not a certificate')

// the practice report: the visitor's own results, honest labels, and their name made safe
{
  const names = LEVELS.map((l) => l.name), html = report(d, names, '<b>Ali</b>', new Date(2027, 0, 5))
  check(html.startsWith('<!doctype html>') && !html.includes('<b>Ali</b>') && html.includes('&lt;b&gt;Ali'), 'the report must escape the name the visitor types')
  check(/not a certificate/i.test(html) && /Illustrative project prices, not the course fee/.test(html) && /Nothing was sent/.test(html), 'the report must carry its honesty labels')
  check(names.every((n) => html.includes(n)) && !/https?:\/\/(?!www\.digitalservicesprogram)/.test(html.replace(/<style>[\s\S]*?<\/style>/, '')), 'the report names all seven levels and links nowhere else')
  check(!html.includes(d.tel || '\u0000') && summary(start, names).todo.length > 7 && outcomes.length === 7, 'the report lists what is left and never the sample phone number')
  let fin = start
  for (const patch of [{ job: 'clear', brief: true }, { listing: true, hours: true, saved: true }, { draft: 'approved' }, { nine: true }, { lookup: true, agency: 1 }, { build: 0 }, { build: -1, version: 'new' }, { slot: slots[1] }, { booked: true }, { version: 'saved' }, { run: 'failed' }, { run: 'ruled' }, { run: 'passed' }, all, { deployed: true }, { specific: true, night: true, lost: true, sync: true, training: true }]) fin = update(fin, patch)
  fin = update(fin, { handoverFor: scopeKey(fin) })
  check(finished(fin).every(Boolean) && summary(fin, names).todo.length === 0, 'the whole journey can be finished, and then nothing is left to do')
}

// CSS: the journey's short class names live only inside .vs-journey, and the simulator has its own
{
  const css = read('src/components/mastery-os/viewing-story.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '')
  const loose = [...css.matchAll(/(?:^|[{}])\s*([^{}@]+?)\s*\{/g)].flatMap((m) => m[1].split(/,(?![^(]*\))/)).map((x) => x.trim()).filter((x) => x && !/^(from|to|\d+%)/.test(x) && !x.includes('.vs-journey'))
  check(loose.length === 0, `viewing-story.css has rules that can leak onto the rest of the page: ${loose.slice(0, 4).join(' | ')}`)
  // and no page-wide rule may style a short name the journey uses (.os .was once pulled a card out of its grid)
  const names = new Set([...css.matchAll(/([^{}]+)\{/g)].flatMap((m) => [...m[1].matchAll(/\.([a-zA-Z][\w-]*)/g)].map((x) => x[1])).filter((n) => !n.startsWith('vs-') && !n.startsWith('os')))
  const wide = [...read('src/app/mastery/os.css').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{/g)].flatMap((m) => m[1].split(',')).map((x) => x.trim()).filter((x) => /^(\.os\s+)?\.[a-zA-Z][\w-]*(:[\w-]+(\([^)]*\))?)*$/.test(x) && names.has(x.replace(/^\.os\s+/, '').slice(1).split(':')[0]))
  check(wide.length === 0, `os.css styles a class name the seven levels also use: ${wide.join(', ')}`)
  const os = read('src/app/mastery/os.css') + read('src/components/mastery-os/simulator-mobile.css') + read('src/components/mastery-os/Simulator.tsx')
  check(!/(^|[^\w-])\.gate(?![\w-])|className="gate[" ]/.test(os), 'the simulator approval block must use .sim-gate, never the generic .gate')
  check(!/[^\w-]\.gate(?![\w-])|className="gate[" ]|'gate'/.test(css + read('src/components/mastery-os/demos-b.tsx')), 'the Level 6 counter must not use the generic .gate')
}

// simulator: every draft tab has its own name within a task
for (const b of BUSINESSES) for (const t of b.tasks) {
  const tabs = t.steps.filter((x) => x.sheet).map((x) => x.tab)
  check(tabs.every(Boolean) && new Set(tabs).size === tabs.length, `${b.id}/${t.id}: draft tabs must be named and different (${tabs.join(', ')})`)
}

if (failures.length) { failures.forEach((f) => console.error(`  ✗ ${f}`)); process.exit(1) }
console.error(`  ✓ ${count} demos in teaching order; release gate, versions, build, handover, report, scoped CSS and example prices hold`)
