import { AT_A_GLANCE } from '@/content/mastery/tools-costs'

/** What is not in the fee, said next to the fee. The full table is #costs on /mastery. */
export default function ToolsBeside({ costsHref = '#costs' }: { costsHref?: string }) {
  return (
    <div className="beside">
      <h3>Not in the fee: your tools</h3>
      <p>You pay these to the vendor, on your own account. DSP adds nothing.</p>
      <dl>{AT_A_GLANCE.map((r) => <div key={r.when}><dt>{r.when}</dt><dd><b>{r.cost}</b>{r.what}</dd></div>)}</dl>
      <p><a href={costsHref}>Every tool and its price</a></p>
    </div>
  )
}
