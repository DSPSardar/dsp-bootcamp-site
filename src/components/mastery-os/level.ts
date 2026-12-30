'use client'
// The level a visitor has chosen, shared by the animated journey and the
// curriculum explorer. Scrolling past a level is not a choice; pressing its
// number, its "modules" link, or any link to the curriculum while it is on
// screen is.
import { useSyncExternalStore } from 'react'

let chosen = 0
const subs = new Set<() => void>()
export const level = {
  /** what the journey is showing right now */
  showing: 0,
  choose(i: number) { if (i !== chosen) { chosen = i; subs.forEach((f) => f()) } },
}
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useLevel = () => useSyncExternalStore(sub, () => chosen, () => 0)
