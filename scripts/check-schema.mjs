#!/usr/bin/env node
// scripts/check-schema.mjs — sanity-checks the /mastery JSON-LD graph and
// prints it, ready to paste into Google's Rich Results Test.
//
//   node scripts/check-schema.mjs            # checks → stderr, JSON → stdout
//   node scripts/check-schema.mjs > graph.json
//
// What it asserts (exit 1 on any failure):
//   1. the FAQ and syllabus text in the graph matches the text of the BUILT
//      page word for word (schema may only describe what a visitor can
//      read), so run `npm run build` first; the page is not noindex;
//   2. every `{ "@id": … }` reference points at a node defined in the graph;
//   3. required fields per type — Course: name, description, provider ·
//      Offer: price, priceCurrency · FAQPage: mainEntity non-empty ·
//      Person: name · Organization: name, url · WebSite/WebPage: name, url ·
//      VideoObject (if ever emitted): name, description, thumbnailUrl,
//      uploadDate;
//   4. locked-facts guards — no CourseInstance/Schedule/Offer with dates,
//      times, seats or a location (no cohorts exist), no aggregateRating /
//      review (no rating data on the page), no retired or private phone
//      number in any separator format, no HTML in any text field.
//
// Imports the real graph module (TypeScript) through Node's built-in type
// stripping plus ./lib/ts-resolve-hooks.mjs for the `@/` alias — needs
// Node 22.18+ (or `node --experimental-strip-types` on 22.6–22.17).
import { existsSync, readFileSync } from 'node:fs'
import { register } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const say = (line) => process.stderr.write(line + '\n')

// Node prints "Type Stripping is an experimental feature" on some versions;
// keep stderr to the checks themselves.
process.removeAllListeners('warning')
process.on('warning', (w) => { if (w.name !== 'ExperimentalWarning') say(`${w.name}: ${w.message}`) })

const [major, minor] = process.versions.node.split('.').map(Number)
const stripTypes = major >= 23 || (major === 22 && minor >= 18) || process.execArgv.includes('--experimental-strip-types')
if (!stripTypes) {
  say(`check-schema: Node ${process.versions.node} cannot import TypeScript directly — use Node 22.18+ or run: node --experimental-strip-types scripts/check-schema.mjs`)
  process.exit(2)
}

register('./lib/ts-resolve-hooks.mjs', import.meta.url)
const { masterySchema } = await import('../src/app/mastery/schema.ts')
const graph = masterySchema['@graph']
const nodeOfType = (t) => (Array.isArray(graph) ? graph.find((n) => n && n['@type'] === t) : undefined)

const failures = []
const check = (ok, message) => { if (!ok) failures.push(message) }
const pass = (message) => say(`  ✓ ${message}`)

/* ── 1. Schema text mirrors the visible page ──────────────────────────── */
// The page renders its FAQ and modules from faqs.ts / curriculum.ts, the same
// modules the graph reads, so comparing source with source would prove nothing.
// This reads the HTML the build produced: what a visitor and a crawler get.
const htmlFile = join(root, '.next/server/app/mastery.html')
if (!existsSync(htmlFile)) {
  say('check-schema: no built page at .next/server/app/mastery.html — run `npm run build` first')
  process.exit(2)
}
const html = readFileSync(htmlFile, 'utf8')
const text = (s) => s.replace(/<!--.*?-->/g, '').replace(/<[^>]*>/g, '')
  .replace(/&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
/** One section of the built page, up to the next top-level section id. */
const section = (id, next) => {
  const a = html.indexOf(`<section id="${id}"`), b = html.indexOf(`<section id="${next}"`)
  check(a >= 0 && b > a, `built page: could not find section #${id} before #${next}`)
  return a >= 0 && b > a ? html.slice(a, b) : ''
}

const visibleFaqs = [...section('faq', 'start').matchAll(/<details[^>]*><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/gs)]
  .map(([, q, a]) => ({ q: text(q), a: text(a) }))
const emittedFaqs = (nodeOfType('FAQPage')?.mainEntity ?? []).map((q) => ({ q: q?.name, a: q?.acceptedAnswer?.text }))
check(visibleFaqs.length > 0, 'no FAQ found on the built page')
check(visibleFaqs.length === emittedFaqs.length, `the graph's FAQPage has ${emittedFaqs.length} questions, the page shows ${visibleFaqs.length}`)
visibleFaqs.forEach((v, i) => {
  const f = emittedFaqs[i]
  if (!f) return
  check(f.q === v.q, `FAQ ${i + 1} question differs from the page:\n      page:  ${v.q}\n      graph: ${f.q}`)
  check(f.a === v.a, `FAQ ${i + 1} answer differs from the page:\n      page:  ${v.a}\n      graph: ${f.a}`)
})
if (visibleFaqs.length && visibleFaqs.length === emittedFaqs.length) pass(`FAQ: ${emittedFaqs.length} Q/A pairs compared with the built page`)

// #certificates follows #curriculum since 1 Jan 2027 (the graduation section moved up the page).
const visibleModules = [...section('curriculum', 'certificates').matchAll(/<article><span class="no">(.*?)<\/span><div><h3>(.*?)<\/h3><p>(.*?)<\/p>/gs)]
  .map(([, code, title, outcome]) => ({ code: text(code), title: text(title), outcome: text(outcome) }))
const emittedSyllabus = nodeOfType('Course')?.syllabusSections ?? []
check(visibleModules.length > 0, 'no curriculum modules found on the built page')
check(visibleModules.length === emittedSyllabus.length, `the graph's Course has ${emittedSyllabus.length} syllabusSections, the page shows ${visibleModules.length} modules`)
visibleModules.forEach((v, i) => {
  const m = emittedSyllabus[i]
  if (!m) return
  check(m['@type'] === 'Syllabus', `syllabusSections[${i}] is not a Syllabus`)
  check(m.name === `${v.code} ${v.title}`, `Syllabus ${i + 1} name differs from the page: "${v.code} ${v.title}" vs "${m.name}"`)
  check(m.description === v.outcome, `Syllabus ${v.code} description differs from the page's outcome line:\n      page:  ${v.outcome}\n      graph: ${m.description}`)
})
if (visibleModules.length && visibleModules.length === emittedSyllabus.length) pass(`Syllabus: ${emittedSyllabus.length} modules compared with the built page`)

const embedded = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => m[1])
check(embedded.includes(JSON.stringify(masterySchema)), 'the built page does not carry this graph (stale build, or masterySchema is not rendered)')
check(!/<meta name="robots" content="[^"]*noindex/.test(html), '/mastery is set to noindex')

/* ── 2. Graph integrity: every @id reference resolves ─────────────────── */
check(masterySchema['@context'] === 'https://schema.org', '@context must be https://schema.org')
check(Array.isArray(graph) && graph.length > 0, '@graph must be a non-empty array')

const defined = new Map()
const referenced = []
const typed = []
const walk = (node, path) => {
  if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`))
  if (!node || typeof node !== 'object') return
  const keys = Object.keys(node)
  if (keys.length === 1 && keys[0] === '@id') return referenced.push({ id: node['@id'], path })
  if (node['@type']) typed.push({ node, path })
  if (node['@id']) {
    check(!defined.has(node['@id']), `@id defined twice: ${node['@id']} (${defined.get(node['@id'])} and ${path})`)
    defined.set(node['@id'], path)
  }
  for (const k of keys) walk(node[k], `${path}.${k}`)
}
walk(graph, '@graph')
for (const r of referenced) check(defined.has(r.id), `${r.path} references ${r.id}, which is not defined in the graph`)
if (referenced.every((r) => defined.has(r.id))) pass(`Links: ${referenced.length} @id references resolve to ${defined.size} defined nodes`)

/* ── 3. Required fields per type ──────────────────────────────────────── */
const REQUIRED = {
  Organization: ['name', 'url'],
  WebSite: ['name', 'url'],
  WebPage: ['name', 'url', 'dateModified', 'author'],
  Person: ['name'],
  Course: ['name', 'description', 'provider'],
  CourseInstance: ['courseMode'],
  Offer: ['price', 'priceCurrency'],
  FAQPage: ['mainEntity'],
  Question: ['name', 'acceptedAnswer'],
  Answer: ['text'],
  Syllabus: ['name', 'description'],
  VideoObject: ['name', 'description', 'thumbnailUrl', 'uploadDate'],
}
const has = (node, key) => {
  const v = node[key]
  return v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)
}
// Entity types are checked where they are defined (top level of the graph);
// a nested mention such as Course.provider is a bare @id reference, and the
// inline nested Organizations (credential issuers) are name-only by design.
const ENTITY_TYPES = new Set(['Organization', 'WebSite', 'WebPage', 'Person', 'Course', 'FAQPage'])
const isTopLevel = (path) => /^@graph\[\d+\]$/.test(path)
const typeCounts = {}
for (const { node, path } of typed) {
  const types = [].concat(node['@type'])
  for (const t of types) {
    typeCounts[t] = (typeCounts[t] ?? 0) + 1
    if (ENTITY_TYPES.has(t) && !isTopLevel(path)) continue
    for (const key of REQUIRED[t] ?? []) check(has(node, key), `${path} (${t}) is missing required "${key}"`)
  }
}
pass(`Required fields present on: ${Object.entries(typeCounts).map(([t, n]) => (n > 1 ? `${t}×${n}` : t)).join(', ')}`)

/* ── 4. Locked-facts guards ───────────────────────────────────────────── */
const json = JSON.stringify(masterySchema)
for (const { node, path } of typed) {
  const types = [].concat(node['@type'])
  // Anything that would describe a timetable, a venue or a seat count is a
  // cohort claim; a self-paced instance has none of them.
  if (types.includes('CourseInstance') || types.includes('Schedule') || types.includes('Offer'))
    for (const key of ['startDate', 'endDate', 'startTime', 'endTime', 'byDay', 'byMonth', 'byMonthDay', 'repeatCount', 'validFrom', 'validThrough', 'location', 'eventAttendanceMode', 'maximumAttendeeCapacity', 'remainingAttendeeCapacity', 'inventoryLevel'])
      check(!(key in node), `${path} carries "${key}" — no cohorts exist; a self-paced instance must not advertise one`)
  if (types.includes('Course')) check(!('aggregateRating' in node) && !('review' in node), `${path} carries rating/review data that is not on the page`)
}
// Phone separators are stripped before matching so "+92-311-8122222",
// "0311 8122222" and "(0311) 8122222" are all caught; the public number
// (923420580864) is allowed.
const compact = json.replace(/[\s()+.\-]/g, '')
check(!/923253966799|3253966799|923118122222|3118122222/.test(compact), 'graph mentions a retired or private phone number (see CLAUDE.md locked facts)')
check(!/15-Day|5-day/i.test(json), 'graph mentions a retired programme format (see CLAUDE.md locked facts)')
// Every string in the graph must be plain text — JSON-LD is not HTML.
const walkStrings = (node, path, fn) => {
  if (Array.isArray(node)) return node.forEach((n, i) => walkStrings(n, `${path}[${i}]`, fn))
  if (node && typeof node === 'object') return Object.entries(node).forEach(([k, v]) => walkStrings(v, `${path}.${k}`, fn))
  if (typeof node === 'string') fn(node, path)
}
walkStrings(graph, '@graph', (s, path) => check(!/<[a-z][^>]*>/i.test(s), `${path} carries HTML markup`))
check(!/CourseInstance/.test(json) || (json.match(/"CourseInstance"/g) ?? []).length === 1, 'more than one CourseInstance — there is exactly one self-paced instance')
pass('Locked facts: no cohort dates/times/seats/location, no ratings, no retired or private numbers, no HTML in any string')

/* ── Result ───────────────────────────────────────────────────────────── */
if (failures.length) {
  say(`\ncheck-schema: ${failures.length} problem${failures.length === 1 ? '' : 's'}`)
  for (const f of failures) say(`  ✗ ${f}`)
  process.exit(1)
}
say(`check-schema: OK — ${graph.length} top-level nodes (${graph.map((n) => n['@type']).join(', ')})\n`)
process.stdout.write(JSON.stringify(masterySchema, null, 2) + '\n')
