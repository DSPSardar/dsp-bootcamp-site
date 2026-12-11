// src/app/ai-brain/seo.ts — the search-facing strings for /ai-brain and the
// date its visible copy last changed. PAGE_LAST_MODIFIED feeds the sitemap's
// `lastModified` and the WebPage node's `dateModified`, so the two never
// disagree. A fixed date, never `new Date()`; bump it by hand on every
// visible-copy change to /ai-brain, in the same PR:
//   2026-12-11 · page created for the AI Branding System launch (copy:
//                WEBSITE-CONTENT.md section 3, titles from section 7)
export const SEO_TITLE = 'AI Branding System: AI Brain + 16 AI Employees'
export const SEO_DESCRIPTION =
  'One AI Brain, 16 AI Employees, your brand run by AI. Set up in 30 days with a supervisor. No coding needed.'
export const PAGE_LAST_MODIFIED = '2026-12-11T18:00:00+05:00'
