'use client'
// Small shared pieces for the sixteen module demos. Each demo reads the same way:
// a question, the controls, then the thing they change, all in one screen.
import type { ReactNode } from 'react'
import type { Change, Demo } from './agency'

export type DemoProps = { d: Demo; change: Change; go: (i: number) => void }

export function Task({ title, say, why, children }: { title: string; say?: ReactNode; why: ReactNode; children: ReactNode }) {
  return <div className="vs-task"><div className="vs-head"><h4>{title}</h4>{say && <p className="vs-say">{say}</p>}</div>{children}<p className="vs-why">{why}</p></div>
}
export function Row({ children, label }: { children: ReactNode; label?: string }) {
  return <div className="vs-actions" role={label ? 'group' : undefined} aria-label={label}>{children}</div>
}
/** The next step, one per screen. `quiet` is the way back. One component for both, so keyboard focus stays put when a step turns into its undo. */
export function Act({ children, onClick, disabled, quiet }: { children: ReactNode; onClick: () => void; disabled?: boolean; quiet?: boolean }) {
  return <button type="button" className={quiet ? 'vs-alt' : 'vs-main'} aria-disabled={disabled || undefined} onClick={() => { if (!disabled) onClick() }}>{children}</button>
}
/** `one` marks a choice of one from the group; without it the button switches one thing on or off. */
export function Toggle({ children, on, onClick, one }: { children: ReactNode; on: boolean; onClick: () => void; one?: boolean }) {
  return <button type="button" className={one ? 'vs-toggle one' : 'vs-toggle'} aria-pressed={on} onClick={onClick}><i aria-hidden="true" />{children}</button>
}
/** What the controls change. `say` is the one-line result, read out to screen readers. */
export function Surface({ kind, label, say, state, children }: { kind: string; label: string; say: string; state?: 'ok' | 'bad' | 'wait'; children: ReactNode }) {
  return <div className={'vs-surface is-' + kind} data-state={state}>
    <div className="vs-bar"><span>{label}</span><b role="status" key={say}>{state && <Mark ok={state === 'ok' ? true : state === 'bad' ? false : null} />}{say}</b></div>
    {children}
  </div>
}
export function Mark({ ok }: { ok: boolean | null }) {
  return <svg className={'vs-mark ' + (ok === null ? 'wait' : ok ? 'ok' : 'bad')} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d={ok === null ? 'M4 8h8' : ok ? 'M3.5 8.4l3 3 6-6.6' : 'M4.4 4.4l7.2 7.2M11.6 4.4l-7.2 7.2'} />
  </svg>
}
export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')
