// src/app/mastery/client-project.ts: the copy for the international-clients
// sections of /mastery (owner, 1 Jan 2027), as data.
//
// The written example project and its build video were removed the same day
// (owner): the seven-level "Build a home tour app" demo is the one client
// project the page shows.

/** The six kinds of solution named under the hero. */
export const SOLUTIONS: readonly string[] = [
  'WhatsApp AI agent that books and sells',
  'Voice agent that answers the phone and takes orders',
  'Website with admin dashboard and CRM',
  'AI customer support',
  'Lead generation and follow-up system',
  'Presence in AI, so ChatGPT and Google recommend the client',
]

/** "What clients buy every month": the three AI Employees, Video Editor first. */
export const MONTHLY: readonly { name: string; label?: string; line: string }[] = [
  { name: 'Video Editor', line: 'Turns the client’s raw recordings into clean videos and short clips, every month.' },
  { name: 'Content Creator', line: 'Posts, scripts, captions and emails in the client’s voice.' },
  { name: 'SEO & AI Search Specialist', label: 'Presence in AI', line: 'Helps the client get found on Google, Google Maps and in answers from ChatGPT, Gemini and Perplexity. No ranking or citation is promised.' },
]

/** A real sample made by the Video Editor, as a Bunny video GUID. null until
 *  the owner supplies one: the page then shows nothing in its place. Never
 *  point this at a generated or invented sample. */
export const SAMPLE_VIDEO_GUID: string | null = null

/** The four client-work teams now live with the pack data (ai-brain.json), so
 *  every page and the 3D brain show the same four. */
export { TEAMS as GROUPS } from '@/content/message'
