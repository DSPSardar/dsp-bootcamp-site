'use client'
import { useState } from 'react'

/** An account detail with a copy button: typing an IBAN by hand is where payments go wrong. */
export default function Copy({ label, value }: { label: string; value: string }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1800) } catch { /* the text is selectable */ }
  }
  return (
    <div className="pay-row"><dt>{label}</dt><dd><span>{value}</span>
      <button type="button" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`}>{ok ? 'Copied' : 'Copy'}</button><span className="sr" role="status">{ok ? `${label} copied` : ''}</span></dd></div>
  )
}
