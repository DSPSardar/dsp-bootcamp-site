// The practice report a visitor can keep: one page they can print, built in the
// browser from their own choices. It is a record of the website demo and says so.
// It is not a certificate, and it must never look like one.
import { fee, usd, scope, summary, type Demo } from './agency'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
export function report(d: Demo, names: string[], who: string, when = new Date()) {
  const s = summary(d, names), n = s.levels.filter((l) => l.done).length, name = who.trim().slice(0, 40)
  const day = when.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Practice report: a tour booking app for Juniper Realty in Austin, Texas</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#F3EFE8;color:#17202E;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:800px;margin:0 auto;background:#fff}header{background:#0B1F36;color:#fff;padding:34px 40px 28px}
header p{margin:0;color:#E5A488;font-size:13px;letter-spacing:.04em}h1{margin:6px 0 10px;font-size:30px;line-height:1.15;letter-spacing:-.02em}
header div{display:flex;flex-wrap:wrap;gap:6px 26px;font-size:14px;color:#D5DCE6}
.note{margin:0;padding:14px 40px;background:#FBEFE8;border-bottom:1px solid #EFD3C4;font-size:14px}
section{padding:26px 40px 6px}h2{margin:0 0 12px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#9E4526}
.bar{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:0 0 6px}.bar i{height:8px;border-radius:4px;background:#E2DCD2}.bar .on{background:#C15F3C}
.lv{display:grid;grid-template-columns:34px 1fr;gap:0 14px;padding:14px 0;border-top:1px solid #E7E1D8;break-inside:avoid}
.lv>b{width:30px;height:30px;border-radius:50%;border:1.5px solid #B9B0A2;display:grid;place-items:center;font-size:14px;color:#5B5549}.lv.done>b{background:#1F7A54;border-color:#1F7A54;color:#fff}
h3{margin:2px 0 0;font-size:17px;line-height:1.25}h3 span{font-weight:400;color:#5B5549;font-size:14px}.lv small{color:#9E4526;font-weight:600;font-size:13px}
ul{margin:6px 0 0;padding-left:18px;font-size:14.5px}li{margin:2px 0}.todo li{list-style:none;margin-left:-18px;padding-left:28px;position:relative}.todo li::before{content:"";position:absolute;left:0;top:3px;width:15px;height:15px;border:1.5px solid #5B5549;border-radius:3px}
.own p{margin:0 0 4px;font-weight:600}.own i{display:block;height:34px;border-bottom:1px solid #B9B0A2;margin-bottom:14px}
footer{padding:22px 40px 34px;font-size:13px;color:#5B5549;border-top:1px solid #E7E1D8;margin-top:20px}footer b{color:#17202E}
@media(max-width:560px){header,section,footer,.note{padding-inline:20px}h1{font-size:24px}}
@media print{body{background:#fff}header{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><main>
<header><p>DSP AI AGENT MASTERY 2027 · PRACTICE REPORT</p><h1>Maple House · Austin, Texas</h1>
<div>${name ? `<span>Prepared for <b>${esc(name)}</b></span>` : ''}<span>${esc(day)}</span><span>${n} of 7 levels finished in the demo</span></div></header>
<p class="note"><b>This is not a certificate.</b> It records what you did in the interactive demonstration on the DSP website. Nothing was sent, booked or deployed, and every price is an example price. Course certificates are earned by enrolled students inside DSP AI Agent Mastery.</p>
<section><h2>Your progress</h2><div class="bar">${s.levels.map((l) => `<i${l.done ? ' class="on"' : ''}></i>`).join('')}</div>
${s.levels.map((l) => `<div class="lv${l.done ? ' done' : ''}"><b>${l.done ? '&#10003;' : l.n}</b><div><small>${esc(l.outcome)}</small><h3>Level ${l.n}: ${esc(l.name)} <span>${l.done ? 'finished in the demo' : 'not finished'}</span></h3><ul>${l.lines.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('\n')}</section>
<section><h2>Juniper Realty · Example proposal in USD</h2><ul>${scope(d).map((w) => `<li>${esc(w.name)}: ${usd(w.fee)}</li>`).join('')}<li><b>Example total: ${usd(fee(d))}</b>. Illustrative project prices, not the course fee. Hosting and AI usage are separate.</li></ul></section>
<section><h2>Still to do in the demo</h2><ul class="todo">${s.todo.length ? s.todo.map((t) => `<li>${esc(t)}</li>`).join('') : '<li>Nothing. You finished all seven levels of the demo.</li>'}</ul></section>
<section class="own"><h2>Your own project</h2><p>Which job happens every day in a business you know?</p><i></i><p>What goes in, and what should come out?</p><i></i><p>Which three messages will you test it with?</p><i></i><p>Who must approve before anything is sent?</p><i></i></section>
<footer><b>DSP AI Agent Mastery 2027.</b> A record of a website demonstration, made in your browser and stored nowhere else. It is not a certificate and not proof of course completion. www.digitalservicesprogram.com/mastery</footer>
</main></body></html>`.replaceAll('\u00a0', ' ')
}
