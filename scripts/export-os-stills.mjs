// Re-renders the still images behind the 3D stage (public/mastery/os/*.webp).
// Run after changing anything in src/components/mastery-os/engine:
//   npx next dev --webpack --port 3417
//   PUPPETEER=<path to puppeteer-core> node scripts/export-os-stills.mjs
import { mkdirSync } from 'node:fs'
import sharp from 'sharp' // ships with Next
const { default: puppeteer } = await import(process.env.PUPPETEER ?? 'puppeteer-core')
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 })
await page.goto(process.env.URL ?? 'http://localhost:3417/mastery?stage=export', { waitUntil: 'load', timeout: 60000 })
await page.evaluate(() => window.dispatchEvent(new Event('pointerdown')))
await page.waitForFunction(() => window.__os, { timeout: 20000 })
const dir = 'public/mastery/os'
mkdirSync(dir, { recursive: true })
const shots = [['hero', 'hero', 0, 1120, 960], ['sim', 'sim', 0, 1132, 920], ['team', 'team', 0, 1132, 760], ['final', 'final', 0, 1800, 760], ['final-phone', 'final', 0, 780, 860], ...[0, 1, 2, 3, 4, 5, 6].map((l) => [`level-${l + 1}`, 'levels', l, 1132, 800])]
for (const [name, act, level, w, h] of shots) {
  const data = await page.evaluate((act, level, w, h) => {
    const e = window.__os, box = document.createElement('div')
    box.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px`
    document.body.append(box)
    e.set({ focus: act === 'team' ? 0 : null, active: [], leave: 0, level }); e.dpr = 1
    e.attach(box, act); e.wave = 0; e.waveOn = false
    for (let i = 0; i < 40; i++) e.draw(0.05) // let eased values settle
    e.still(level, 0.0001)
    const url = e.canvas.toDataURL('image/png')
    e.detach(); box.remove()
    return url
  }, act, level, w, h)
  const buf = Buffer.from(data.split(',')[1], 'base64')
  // phones get a small file of their own: the 3D replaces it a moment later
  const out = name === 'hero' ? [['hero-480', 480, 34], ['hero-1120', 1120, 55]]
    : name === 'sim' || name === 'team' ? [[`${name}-480`, 480, 34], [name, 900, 50]]
    : [[name, w, 50]]
  for (const [file, width, quality] of out) {
    const { size } = await sharp(buf).resize(width).webp({ quality, alphaQuality: 60, effort: 6 }).toFile(`${dir}/${file}.webp`)
    console.log(file, Math.round(size / 1024) + ' KB')
  }
}
// the enrolment card: the brain alone, cropped from the simulator scene
{
  const { size } = await sharp(`${dir}/sim.webp`).extract({ left: 210, top: 40, width: 470, height: 360 }).webp({ quality: 45, alphaQuality: 60, effort: 6 }).toFile(`${dir}/brain.webp`)
  console.log('brain', Math.round(size / 1024) + ' KB')
}
await browser.close()
