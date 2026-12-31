'use client'
import type { ComponentType } from 'react'
import type { DemoProps } from './demo-kit'
import { Approval, Brief, Clients, Files, Job, Mcp, Memory, Schedule } from './demos-a'
import { Break, Deploy, Feature, Git, Limits, Proposal, Search, Website } from './demos-b'
import './viewing-story.css'

// Keyed by the module number people see (moduleLabel), in teaching order.
const demos: Record<string, ComponentType<DemoProps>> = {
  '01': Job, '02': Brief, '03': Files, '04': Memory, '05': Approval, '06': Schedule, '07': Mcp, '08': Clients,
  '09': Feature, '10': Website, '11': Git, '12': Break, '13': Limits, '14': Deploy, '15': Search, '16': Proposal,
}
export default function ViewingStory({ module, ...props }: DemoProps & { module: string }) {
  const D = demos[module]
  return D ? <D {...props} /> : null
}
