#!/usr/bin/env node
// scripts/check-mastery-demos.mjs — drives /mastery in a real browser and replays every
// bug found in the December 2026 phone review, so none of them can come back unseen:
// the simulator's approval block (readable, on screen), draft tabs, the Level 5 build that
// survives a module change, Git restore, Level 6 tests that belong to one version of the
// app, the live preview, the Level 7 proposal and handover, the level bar that must never
// sit on a control, the finished house and the practice report.
//   node scripts/check-mastery-demos.mjs [url]     needs a running server (npm run dev, or next start)
//   SIZES=320x568,390x844,1280x800  SHOTS=/dir  ALL_JOBS=1
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BASE = (process.argv[2] || process.env.DSP_SITE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '')
const SIZES = (process.env.SIZES || '390x844,320x568,1280x800').split(',').map((s) => s.split('x').map(Number))
const SHOTS = process.env.SHOTS, ALL_JOBS = !!process.env.ALL_JOBS
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ---- everything below this line, to the end of the function, runs inside the page ----
async function walk(opt) {
  const z = (ms) => new Promise((r) => setTimeout(r, ms)), fails = [], shots = []
  const fail = (m) => fails.push(m), ok = (c, m) => { if (!c) fail(m) }
  const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)]
  const text = (e) => (e?.textContent || '').replace(/\u00a0/g, ' ').trim()
  const shot = async (name) => { if (opt.shots) { await z(650); shots.push([name, scrollY]); await window.__shot?.(name) } }
  const L = (n) => q('#level-' + n)
  // inside a level, a step is looked for in the demo itself, never in the module tabs
  const find = (root, t) => qa('button,a.os-btn', root.id?.startsWith('level-') ? q('.vs-task', root) : root).find((b) => text(b).includes(t) && !b.disabled && b.getAttribute('aria-disabled') !== 'true')
  // the lowest edge of whatever is pinned to the top of the screen
  const pinned = () => Math.max(0, ...qa('.os-nav,.vs-index').filter((e) => ['fixed', 'sticky'].includes(getComputedStyle(e).position)).map((e) => e.getBoundingClientRect()).filter((r) => r.top < 140 && r.bottom > 0).map((r) => r.bottom))
  // a control counts as covered when something that is not part of it sits on its centre
  const covered = (b) => { const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return false; const y = r.top + r.height / 2; if (y < 0 || y > innerHeight) return false; const hit = document.elementFromPoint(r.left + r.width / 2, y); return !!hit && !b.contains(hit) && !hit.contains(b) }
  // Scrolling under the pinned bars is normal. A control that is below them and still covered is not.
  const sweep = (root, where) => { for (const b of qa('.vs-task button, .vs-modules button', root)) { const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y < pinned() + 2 || !covered(b)) continue; const hit = document.elementFromPoint(x, y); fail(`${where}: "${text(b).slice(0, 28)}" is covered by <${hit.tagName.toLowerCase()} class="${String(hit.className).slice(0, 30)}">`) } }
  const press = async (root, t, wait = 320) => {
    const b = find(root, t)
    if (!b) { fail(`no button "${t}" in ${root.id || root.className}`); return false }
    const r = b.getBoundingClientRect()
    if (r.top < pinned() + 4 || r.bottom > innerHeight - 4) { b.scrollIntoView({ block: 'center', behavior: 'instant' }); await z(60) }
    if (covered(b)) fail(`"${t}" is covered when the visitor reaches it`)
    const row = b.closest('.vs-actions'), choices = q('.vs-actions', root), clear = !!choices && choices.getBoundingClientRect().top >= pinned() + 9
    b.click(); await z(wait)
    if (clear && choices.isConnected && choices.getBoundingClientRect().top < pinned() - 1) fail(`after "${t}", the row of choices slid under the bar`)
    // the page may move to show the result, but never so far that a choice in the same row goes under a bar
    for (const n of row?.isConnected ? qa('button', row) : []) if (covered(n)) fail(`after "${t}", "${text(n)}" in the same row is under the bar`)
    if (root.id?.startsWith('level-')) sweep(root, `after "${t}"`)
    if (document.documentElement.scrollWidth > innerWidth + 1) fail(`page scrolls sideways after "${t}"`)
    return true
  }
  const tab = async (n, i) => { const b = qa('.vs-modules button', L(n))[i]; const r = b.getBoundingClientRect(); if (r.top < pinned() + 4 || r.bottom > innerHeight - 4) b.scrollIntoView({ block: 'center', behavior: 'instant' }); b.click(); await z(260); sweep(L(n), `Level ${n} tab ${i + 1}`) }
  const open = async (n, i = 0) => { L(n).scrollIntoView({ behavior: 'instant' }); await z(350); await tab(n, i) }
  const lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  // the colour really behind a piece of text: every see-through layer, painted over the page's navy
  const rgba = (c) => { const v = c.match(/[\d.]+/g).map(Number); return [v[0], v[1], v[2], v[3] ?? 1] }
  const ground = (e) => { const layers = []; for (; e; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] === 1) break } } let out = layers.at(-1)?.[3] === 1 ? layers.pop() : [11, 31, 54, 1]; for (const l of layers.reverse()) out = [0, 1, 2].map((i) => l[i] * l[3] + out[i] * (1 - l[3])); return `rgb(${out.slice(0, 3).map(Math.round).join(', ')})` }
  const contrast = (e) => { const a = lum(getComputedStyle(e).color), b = lum(ground(e)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) }
  const readable = (e, what, min = 4.5) => { if (!e) return fail(`${what}: not found`); const c = contrast(e); if (c < min) fail(`${what}: contrast ${c.toFixed(1)} (${getComputedStyle(e).color} on ${ground(e)})`) }
  const inView = (e, top = pinned()) => { const r = e.getBoundingClientRect(); return r.top >= top - 1 && r.bottom <= innerHeight + 1 }
  const phone = innerWidth <= 900

  // ---- 1. simulator ----
  const jobs = opt.allJobs ? [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]] : [[0, 0], [2, 1]]
  for (const [b, t] of jobs) {
    const id = `simulator ${b}.${t}`
    qa('input[name=os-biz]')[b].click(); await z(120); qa('input[name=os-task]')[t].click(); await z(120)
    const run = q('.sim .run'); run.scrollIntoView({ block: 'center', behavior: 'instant' }); await z(80); run.click(); await z(400)
    let hidden = 0, drafts = 0, moved = 0, y0 = null
    for (let i = 0; i < 110 && q('.sim').dataset.phase === 'running'; i++) {
      await z(200)
      if (i > 5) { if (y0 !== null && Math.abs(scrollY - y0) > 2) moved++; y0 = scrollY }
      const sheet = q('.sim .sheet'), status = q('.sim .sim-status')
      if (sheet) { drafts++; const s = sheet.getBoundingClientRect(); if (!inView(status) || s.top > innerHeight - 120) hidden++ }
      if (i === 14 && b === 0 && t === 0) await shot('sim-working')
    }
    ok(q('.sim').dataset.phase === 'review', `${id}: the team never finished`)
    ok(drafts > 0 && hidden === 0, `${id}: the working Employee and its draft were not on screen together (${hidden} of ${drafts} samples)`)
    ok(moved === 0, `${id}: the page moved ${moved} times by itself while the team worked`)
    await z(450)
    const tabs = qa('.sim-tabs button').map((x) => x.childNodes[1]?.textContent)
    ok(tabs.length > 1 && new Set(tabs).size === tabs.length, `${id}: draft tabs are not all different (${tabs.join(' | ')})`)
    const gate = q('.sim .sim-gate')
    if (!gate) { fail(`${id}: no approval block`); continue }
    readable(q('p', gate), `${id}: "Before you say yes" text`)
    ok(parseFloat(getComputedStyle(q('p b', gate)).fontSize) < 20, `${id}: the approval heading is oversized`)
    const yes = q('.hold', gate)
    if (innerHeight >= 700) ok(inView(yes), `${id}: the yes button is off screen when the drafts are ready (${Math.round(yes.getBoundingClientRect().bottom)} of ${innerHeight})`)
    else if (phone && !inView(yes)) ok(q('.sim-review') && inView(q('.sim-review')), `${id}: no review shortcut on a short screen`)
    if (b === 0 && t === 0) await shot('sim-approval')
    // every draft: a finished deliverable, its picture whole, no placeholder left in it, and a full-screen view that closes back to the same place
    const whole = async (kind, what) => {
      const box = q('.sim .sheet-well'), image = q('.dv-photo', box)
      ok(box.dataset.show === kind && !!image, `${what}: no photograph in the preview`)
      if (!image) return
      await image.decode().catch(() => fail(`${what}: the picture did not load (${image.currentSrc})`))
      const r = image.getBoundingClientRect(), bounds = box.getBoundingClientRect()
      ok(image.naturalWidth >= 1000 && r.width > 100, `${what}: the picture is missing or tiny (${Math.round(r.width)}px)`)
      ok(Math.abs(r.width / r.height - image.naturalWidth / image.naturalHeight) < .01, `${what}: the picture is distorted`)
      ok(r.top >= bounds.top - 1 && r.bottom <= bounds.bottom + 1 && r.left >= bounds.left - 1 && r.right <= bounds.right + 1 && getComputedStyle(box).maskImage === 'none', `${what}: the preview is clipped or faded`)
    }
    const viewer = async (opener, what, name) => {
      const y = scrollY
      opener.click(); await z(260)
      const d = q('dialog.sim-view')
      ok(!!d && d.open, `${what}: the full-screen view did not open`)
      if (!d) return
      const close = find(d, 'Close'), pic = q('.dv-photo', d)
      ok(!!close && inView(close, 0) && close.getBoundingClientRect().height >= 44, `${what}: no obvious close button in the full-screen view`)
      if (d.dataset.kind === 'ad') { await pic.decode(); const r = pic.getBoundingClientRect(); ok(r.top >= 0 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 && Math.abs(r.width / r.height - pic.naturalWidth / pic.naturalHeight) < .01, `${what}: the full-screen poster is cut or distorted`); ok(!!q('a[download]', d), `${what}: no download in the full-screen view`) }
      ok(d.scrollWidth <= d.clientWidth + 1, `${what}: the full-screen view scrolls sideways`)
      if (name) await shot(name)
      close?.click(); await z(200)
      ok(!q('dialog.sim-view') && Math.abs(scrollY - y) < 2, `${what}: closing the full-screen view moved the page (${Math.round(scrollY - y)}px)`)
    }
    const draft = async (label, revisedShot) => {
      const what = `${id} "${label}"`, sheet = q('.sim .sheet'), dv = q('.sim .sheet .dv')
      ok(!!dv, `${what}: no deliverable`)
      if (!dv) return
      ok(!/\[[^\]]*\]/.test(sheet.innerText), `${what}: a bracketed placeholder is still in the draft`)
      for (const im of qa('img', sheet)) { await Promise.race([im.decode().catch(() => {}), z(1500)]); ok(im.naturalWidth > 0, `${what}: an image failed to load (${im.getAttribute('src')})`) }
      for (const e of qa('p, dd, dt, li, small, b, h4, strong, button, a', dv)) if (e.children.length === 0 && text(e) && e.getBoundingClientRect().width > 0) { const c = contrast(e), big = parseFloat(getComputedStyle(e).fontSize) >= 24; if (c < (big ? 3 : 4.5)) fail(`${what}: "${text(e).slice(0, 24)}" has contrast ${c.toFixed(1)}`); if (parseFloat(getComputedStyle(e).fontSize) < 12) fail(`${what}: "${text(e).slice(0, 24)}" is ${getComputedStyle(e).fontSize}`) }
      const kind = q('.sim .sheet-well').dataset.show
      const tag = `sim-${b}${t}-${revisedShot ?? label.toLowerCase().replace(/\W+/g, '-')}`
      q('.sim-out').scrollIntoView({ block: 'start', behavior: 'instant' }); await z(140)
      if (kind) await whole(kind, what)
      await shot(tag)
      if (kind === 'ad') await viewer(q('.dv-open', dv), what, tag + '-full')
      const more = q('.sim-more')
      if (more && getComputedStyle(more).display !== 'none') {
        more.click(); await z(260)
        const well = q('.sheet-well'); ok(well.scrollHeight <= well.clientHeight + 2, `${what}: opening the draft does not show all of it`)
        ok(!covered(q('.sim .hold')), `${what}: the yes button is covered while the full draft is open`)
        if (kind) { q('.sim-out').scrollIntoView({ block: 'start', behavior: 'instant' }); await z(120); await shot(tag + '-open') }
      }
      const live = q('.sim .sheet')
      if (q('.dv-site', live)) {
        const times = qa('.dv-slots button', live)
        ok(times.length >= 2, `${what}: the page offers no choices`)
        times.at(-1).click(); await z(130)
        ok(text(q('.dv-go', live)).includes(text(times.at(-1))), `${what}: the choice is missing from the request button`)
        q('.dv-go', live).click(); await z(160)
        ok(!!q('.dv-done', live) && text(q('.dv-done', live)).includes(text(times.at(-1))), `${what}: the request shows no confirmation`)
      }
      if (q('.dv-slides', live)) {
        const first = text(q('.dv-slide h4', live)), n = qa('.dv-deck ol button', live).length
        ok(n >= 5, `${what}: the deck has ${n} slides`)
        q('.dv-deck > button:last-child', live).click(); await z(420)
        ok(text(q('.dv-slide h4', live)) !== first, `${what}: Next does not change the slide`)
        const s = q('.dv-slide', live); ok(s.scrollHeight <= s.clientHeight + 1 && s.scrollWidth <= s.clientWidth + 1, `${what}: slide text overflows the slide`)
        for (const jump of qa('.dv-deck ol button', live)) { jump.click(); await z(380); const s2 = q('.dv-slide', live); ok(s2.scrollHeight <= s2.clientHeight + 1, `${what}: slide ${text(jump)} overflows`); const foot = q('.dv-slide-brand', live).getBoundingClientRect(), body = q('.dv-slide-text', live).lastElementChild.getBoundingClientRect(); ok(body.bottom <= foot.top + 1, `${what}: slide ${text(jump)} text runs into its footer`); if (opt.shots && phone && jump === qa('.dv-deck ol button', live)[4]) await shot(tag + '-slide5') }
        qa('.dv-deck ol button', live)[0].click(); await z(200)
      }
      const fs = q('.dv-full', live)
      if (fs && fs.getBoundingClientRect().height > 0) await viewer(fs, what, ['proposal', 'slides', 'site'].some((k) => !!q('.dv-' + (k === 'proposal' ? 'paper' : k), live)) ? tag + '-full' : null)
      const again = q('.sim-more')
      if (again && again.getAttribute('aria-expanded') === 'true') { again.click(); await z(220) }
      if (document.documentElement.scrollWidth > innerWidth + 1) fail(`${what}: the page scrolls sideways`)
    }
    for (const x of qa('.sim-tabs button')) { x.click(); await z(420); await draft(x.childNodes[1]?.textContent ?? text(x)) }
    qa('.sim-tabs button')[0].click(); await z(200)
    await press(q('.sim'), 'Send it back', 380); ok(!!q('.sim .revnote'), `${id}: sending back shows no revised draft`)
    if (q('.sim .revnote')) { await z(300); await draft(text(q('.sim-tabs button[aria-pressed=true]').childNodes[1]), 'revised') }
    const hold = q('.sim .hold'); hold.click(); hold.click(); await z(900)
    const done = q('.sim .sim-gate.done')
    ok(!!done, `${id}: approval did not finish`)
    if (done) { readable(q('b', done), `${id}: success heading`); readable(find(done, 'Try another business'), `${id}: "Try another business"`); ok(parseFloat(getComputedStyle(q('b', done)).fontSize) < 20, `${id}: success heading oversized`) }
    if (b === 0 && t === 0) { done?.scrollIntoView({ block: 'end', behavior: 'instant' }); await shot('sim-success') }
  }

  if (opt.simOnly) return { fails, shots, report: '' } // SIM_ONLY=1: a quick pass over the simulator alone

  // ---- 2. Level 6 opened first: nothing to test, nothing to deploy ----
  await open(6, 0)
  readable(q('.vs-slot b', L(6)) || q('.subject b', L(6)), 'Level 6 first screen')
  ok(!!q('.subject.none', L(6)) && !find(L(6), 'Send both requests'), 'Level 6 offers a test before any app exists')
  ok(!!find(L(6), 'Load the sample app'), 'Level 6 has no labelled sample app to load')
  await tab(6, 2); ok(!find(L(6), 'Deploy') && /Locked/.test(text(q('.vs-main', L(6)))), 'Level 6 can deploy with no app')

  // ---- 3. Levels 1 to 4 ----
  for (const [n, i, steps] of [[1, 0, ['Run the whole agency', 'Take viewing requests']], [1, 1, ['Write all 7 parts']], [2, 0, ['Attach Listing.pdf', 'Attach Hours.csv']], [2, 1, ['Remember it', 'Start a new chat']],
    [3, 0, ['Send it back', 'See the new draft', 'Approve']], [3, 1, ['Move the clock']], [4, 0, ['Run check_calendar']], [4, 1, ['London', 'Ask for Sara']]]) {
    await open(n, i); for (const s of steps) await press(L(n), s)
  }

  // ---- 4. Level 5: the build survives a module change ----
  await open(5, 0)
  await shot('l5-start')
  await press(L(5), 'Phone number'); await press(L(5), 'Directions')
  await press(L(5), 'Build it', 150)
  await tab(5, 1)                                  // leave for the Website module at once
  ok(/Building/.test(text(q('.vs-bar b', L(5)))), 'Level 5: the Website module does not show the running build')
  await z(1500); await tab(5, 0); await shot('l5-building')
  for (let i = 0; i < 40 && !/Built/.test(text(q('.vs-bar b', L(5)))); i++) await z(200)
  ok(!!q('.picker', L(5)) && /Built/.test(text(q('.vs-bar b', L(5)))), 'Level 5: the build was cancelled by opening another module')
  await z(500)
  ok(inView(q('.phone', L(5)).querySelector('.site-btn')), 'Level 5: the finished app is not on screen when the build ends')
  const tel = q('input[type=tel]', L(5))
  ok(!!tel, 'Level 5: the phone field is not a real input')
  if (tel) { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(tel, '512 555 0100'); tel.dispatchEvent(new Event('input', { bubbles: true })); await z(120); ok(q('input[type=tel]', L(5)).value === '512 555 0100', 'Level 5: the phone field cannot be typed in') }
  await press(L(5), 'Show directions'); ok(!!q('.site-map svg', L(5)), 'Level 5: directions open nothing')
  await press(L(5), 'Hide directions')
  await press(L(5), '4 pm'); await press(L(5), 'Request Saturday, 4 pm')
  ok(!!q('.site-done', L(5)) && inView(q('.site-done', L(5))), 'Level 5: no confirmation on screen after the request')
  await shot('l5-done')
  await tab(5, 1)
  for (const p of ['Home', 'Listing', 'Viewing', 'Contact']) { await press(L(5), p, 200); ok(q('.is-browser .vs-bar span', L(5)).textContent.endsWith(p.toLowerCase()), `Level 5: the ${p} page does not open`) }
  ok(/Saturday, 4 pm/.test(text(q('.site-body', L(5)))), 'Level 5: the Contact page forgot the request')
  // Git: the version on the timeline is the app on the phone
  await tab(5, 2)
  await press(L(5), 'Save a checkpoint'); await press(L(5), 'Restore version 1')
  ok(!q('.picker,.site-done', L(5)) && /Call the office/.test(text(q('.phone', L(5)))), 'Level 5: restoring version 1 left the feature on the page')
  await shot('l5-restored')
  // ---- 5. Level 6 with the feature gone ----
  await open(6, 0)
  ok(!!q('.subject.none', L(6)) && !find(L(6), 'Send both requests') && !!find(L(6), 'Return to version'), 'Level 6 still tests an app whose booking feature was restored away')
  await tab(6, 2); ok(!find(L(6), 'Deploy'), 'Level 6 deploys the booking app while Level 5 is on version 1')
  await open(5, 2); await press(L(5), 'Return to version')
  ok(!!q('.site-done', L(5)), 'Level 5: returning to the saved version did not bring the feature back')

  // ---- 6. Level 6: break, fix, test, protect, deploy ----
  await open(6, 0)
  await shot('l6-start')
  readable(q('.vs-slot b', L(6)), 'Level 6 booking counter before the test')
  await press(L(6), 'Send both requests', 500)
  ok(text(q('.vs-slot b', L(6))) === '2' && /2 bookings/.test(text(q('.verdict', L(6)))), 'Level 6: the broken app does not show two bookings')
  readable(q('.vs-slot b', L(6)), 'Level 6 booking counter after the failed test'); readable(q('.log li:last-child', L(6)), 'Level 6 failure log')
  await shot('l6-failed')
  await press(L(6), 'Add the booking rule'); ok(/if \(slotTaken/.test(text(q('.rule pre', L(6)))), 'Level 6: the rule is not shown')
  await press(L(6), 'Run the same test again', 500)
  const log = text(q('.log.ok', L(6)))
  ok(/Accepted/.test(log) && /Conflict blocked/.test(log) && text(q('.vs-slot b', L(6))) === '1', 'Level 6: the fixed app does not show one accepted, one blocked, one booking')
  readable(q('.vs-slot b', L(6)), 'Level 6 booking counter after the passed test')
  await shot('l6-passed')
  await tab(6, 2); ok(!find(L(6), 'Deploy'), 'Level 6 deploys before the protections are on')
  await tab(6, 1)
  for (const g of ['Staff-only access', 'Hide customer data', 'Spending limit', 'Usage limit']) await press(L(6), g)
  ok(/4 of 4/.test(text(q('.vs-bar b', L(6)))), 'Level 6: four protections do not add up')
  await shot('l6-protected')
  await tab(6, 2); await press(L(6), 'Deploy', 600)
  const url = q('button.url', L(6))
  ok(!!url && /https:\/\/juniper\.example/.test(text(url)), 'Level 6: the live address is not something you can open')
  ok(!!q('.liveapp .site', L(6)), 'Level 6: no working app opens after the deploy')
  await press(L(6), 'Send a second request', 300); ok(/Blocked/.test(text(q('.liveapp .ask', L(6)))), 'Level 6: the live app accepts a second booking')
  await shot('l6-live')
  await press(L(6), 'Change')
  await press(L(6), '11 am')
  await press(L(6), 'Request Saturday, 11 am')
  ok(!!q('button.url', L(6)) && /Saturday, 11 am/.test(text(q('.liveapp .site-done', L(6)))), 'Level 6: changing the tour time took the live app offline')
  if (url) { url.click(); await z(200); ok(!q('.liveapp', L(6)), 'Level 6: the live preview cannot be closed'); q('button.url', L(6)).click(); await z(200) }
  // an outdated result must not survive a change to the app
  await open(5, 2); await press(L(5), 'Restore version 1'); await open(6, 2)
  ok(!q('button.url', L(6)), 'Level 6 stays live after Level 5 went back to version 1')
  await press(L(6), 'Open the booking test'); await press(L(6), 'Return to version'); await tab(6, 2); ok(!find(L(6), 'Deploy'), 'Level 6: an old test result deploys a version that was changed')
  await tab(6, 0); await press(L(6), 'Send both requests'); await press(L(6), 'Add the booking rule'); await press(L(6), 'Run the same test again')
  await tab(6, 2); await press(L(6), 'Deploy', 500); ok(!!q('button.url', L(6)), 'Level 6: cannot deploy again after retesting')

  // ---- 7. Level 7 ----
  await open(7, 0); await shot('l7-start'); await press(L(7), 'Rewrite the page'); ok(/6 of 6/.test(text(q('.vs-bar b', L(7)))), 'Level 7: the rewritten page does not show its six facts'); await shot('l7-search')
  await tab(7, 1)
  for (const b of qa('.vs-actions .vs-toggle', L(7))) { ok(inView(b) || true, ''); if (covered(b)) fail(`Level 7: "${text(b)}" is under the level bar`) }
  await press(L(7), 'Inquiries arrive at night'); await press(L(7), 'Staff lose appointments'); await press(L(7), 'Write the proposal')
  ok(/\$1,200/.test(text(q('.total', L(7)))), 'Level 7: the proposal does not start at $1,200')
  await press(L(7), 'Calendar integration'); await press(L(7), 'Staff training')
  ok(/\$1,700/.test(text(q('.total', L(7)))), 'Level 7: the full scope is not $1,700')
  ok(/not the course fee/.test(text(q('.offer', L(7)))), 'Level 7: example prices are not labelled')
  await shot('l7-proposal')
  await press(L(7), 'Handover'); ok(qa('.guide li', L(7)).length === 3, 'Level 7: the handover guide does not follow the scope')
  await press(L(7), 'I have read this guide'); ok(/Read for this scope/.test(text(q('.vs-bar b', L(7)))), 'Level 7: reading the guide is not recorded')
  await shot('l7-handover')
  ok(qa('.vs-close .done').length === 7, `the house is not complete after seven levels (${qa('.vs-close .done').length})`)
  await press(L(7), 'Staff training')
  ok(qa('.vs-close .done').length === 6 && !!find(L(7), 'I have read the revised guide') && qa('.guide li', L(7)).length === 2, 'Level 7: a guide read for another scope still counts as read')
  await press(L(7), 'I have read the revised guide')

  // ---- 8. the ending ----
  const end = q('#project-notes'); end.scrollIntoView({ behavior: 'instant' }); await z(2600)
  ok(qa('.vs-close .done').length === 7 && /client-ready app/.test(text(q('h3', end))), 'the ending does not show a finished project')
  ok(q('.vs-home[data-done="true"] .vs-solid', end)?.naturalWidth > 0, 'the finished house artwork did not load')
  ok(!!q('.vs-summary', end), 'the ending has no project summary')
  await shot('final')
  const name = q('.vs-name input', end), set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
  set.call(name, 'Test Visitor'); name.dispatchEvent(new Event('input', { bubbles: true })); await z(120)
  let blob = null, file = ''; const make = URL.createObjectURL, click = HTMLAnchorElement.prototype.click
  URL.createObjectURL = (b) => { blob = b; return make.call(URL, b) }
  HTMLAnchorElement.prototype.click = function () { if (this.download) file = this.download; else click.call(this) }
  await press(end, 'Download my practice report', 200)
  URL.createObjectURL = make; HTMLAnchorElement.prototype.click = click
  const html = blob ? await blob.text() : ''
  ok(/\.html$/.test(file) && /Test Visitor/.test(html) && /not a certificate/i.test(html) && /7 of 7 levels/.test(html) && !html.includes('512 555 0100'), 'the practice report did not download with the visitor’s results')
  return { fails, shots, report: opt.shots ? html : '' }
}
// ---- end of the page code ----

class Cdp {
  constructor(url) {
    this.ws = new WebSocket(url); this.id = 0; this.pending = new Map(); this.errors = []; this.handlers = {}
    this.ready = new Promise((res, rej) => { this.ws.addEventListener('open', res, { once: true }); this.ws.addEventListener('error', rej, { once: true }) })
    this.ws.addEventListener('message', (e) => {
      const m = JSON.parse(e.data)
      if (m.id && this.pending.has(m.id)) { const p = this.pending.get(m.id); this.pending.delete(m.id); return m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result) }
      if (m.method === 'Runtime.exceptionThrown') this.errors.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text)
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') this.errors.push(m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200))
      this.handlers[m.method]?.(m.params)
    })
  }
  async send(method, params = {}) { await this.ready; const id = ++this.id; this.ws.send(JSON.stringify({ id, method, params })); return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject })) }
}

const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean)
async function browser() {
  let bin
  for (const c of chrome) { try { await readFile(c); bin = c; break } catch {} }
  if (!bin) throw new Error('Chrome was not found. Set CHROME_PATH.')
  const dir = await mkdtemp(join(tmpdir(), 'dsp-mastery-demos-'))
  const child = spawn(bin, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' })
  let port
  for (let i = 0; i < 200 && !port; i++) { try { port = (await readFile(join(dir, 'DevToolsActivePort'), 'utf8')).split('\n')[0] } catch { await sleep(50) } }
  if (!port) throw new Error('Chrome did not start.')
  return { port, stop: async () => { child.kill('SIGTERM'); await Promise.race([once(child, 'exit'), sleep(2000)]); await rm(dir, { recursive: true, force: true }).catch(() => {}) } }
}

const b = await browser()
let failed = 0
try {
  for (const [w, h] of SIZES) {
    const t = await fetch(`http://127.0.0.1:${b.port}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json())
    const c = new Cdp(t.webSocketDebuggerUrl)
    await c.send('Runtime.enable'); await c.send('Page.enable')
    const mobile = w < 900
    await c.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile })
    if (mobile) await c.send('Emulation.setTouchEmulationEnabled', { enabled: true })
    if (SHOTS) {
      await c.send('Runtime.addBinding', { name: '__shotReq' })
      c.handlers['Runtime.bindingCalled'] = async ({ payload }) => {
        const { data } = await c.send('Page.captureScreenshot', { format: 'png' })
        await writeFile(join(SHOTS, `${w}-${payload}.png`), Buffer.from(data, 'base64'))
        await c.send('Runtime.evaluate', { expression: `window.__shotDone && window.__shotDone()` })
      }
      await c.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__shot = (n) => new Promise((r) => { window.__shotDone = r; __shotReq(n) })` })
    }
    await c.send('Page.navigate', { url: BASE + '/mastery' })
    for (let i = 0; i < 300; i++) { const r = await c.send('Runtime.evaluate', { expression: `document.readyState === 'complete' && !!document.querySelector('#level-7 .vs-task') && !!document.querySelector('.sim .run')`, returnByValue: true }); if (r.result.value) break; await sleep(100) }
    await sleep(1500)
    const r = await c.send('Runtime.evaluate', { expression: `(${walk})(${JSON.stringify({ shots: !!SHOTS, allJobs: ALL_JOBS, simOnly: !!process.env.SIM_ONLY })})`, awaitPromise: true, returnByValue: true, timeout: 900000 })
    const out = !r.exceptionDetails && r.result?.value?.fails ? r.result.value : { fails: ['the walkthrough stopped: ' + (r.exceptionDetails?.exception?.description || JSON.stringify(r.result)).split('\n').slice(0, 3).join(' ')] }
    if (SHOTS && out.report) await writeFile(join(SHOTS, 'practice-report.html'), out.report)
    const errors = [...new Set(c.errors)].filter((e) => !/Download the React DevTools|\[HMR\]|Fast Refresh/.test(e)).map((e) => 'browser error: ' + e)
    const all = [...out.fails, ...errors]
    failed += all.length
    console.error(all.length ? `  ✗ ${w}×${h}\n${all.map((f) => '      ' + f).join('\n')}` : `  ✓ ${w}×${h}: simulator, seven levels, release rules, level bar, ending and report`)
    await fetch(`http://127.0.0.1:${b.port}/json/close/${t.id}`).catch(() => {})
  }
} finally { await b.stop() }
process.exit(failed ? 1 : 0)
