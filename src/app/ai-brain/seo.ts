// src/app/ai-brain/seo.ts — the search-facing strings for /ai-brain and the
// date its visible copy last changed. PAGE_LAST_MODIFIED feeds the sitemap's
// `lastModified` and the WebPage node's `dateModified`, so the two never
// disagree. A fixed date, never `new Date()`; bump it by hand on every
// visible-copy change to /ai-brain, in the same PR:
//   2026-12-11 · page created for the AI Branding System launch (copy:
//                WEBSITE-CONTENT.md section 3, titles from section 7)
//   2026-12-11 · 18 AI Employees, the 15 branding steps (#steps) and "Two
//                ways in" (copy: WEBSITE-CONTENT.md section 2, titles section 6)
export const SEO_TITLE = 'AI Branding System: 15 Steps, 18 AI Employees'
export const SEO_DESCRIPTION =
  'Full AI branding in 15 steps: strategy, identity, collateral, website, AI search, PR. One AI Brain, 18 AI Employees.'
export const PAGE_LAST_MODIFIED = '2026-12-11T21:00:00+05:00'
