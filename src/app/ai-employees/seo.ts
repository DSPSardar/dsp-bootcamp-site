// src/app/ai-employees/seo.ts — when the visible /ai-employees page last
// changed. One constant feeds two places — the sitemap's `lastModified` and
// the WebPage node's `dateModified` — so they can never disagree (same rule
// as ../mastery/seo.ts and ../agents/seo.ts). A fixed date, never
// `new Date()`; bump it by hand on every visible-copy change to
// /ai-employees, in the same PR:
//   2026-09-24 · /ai-employees became the second commercial entity + answer
//                page: visible "What is an AI Employee?" definition reused as
//                the Service and WebPage description, buyer-led title that
//                names Pakistan, provider merged into the sitewide
//                Organization @id, areaServed Islamabad / Pakistan /
//                Worldwide, FAQ 5 → 9 with the buyer questions first.
//                sitemap.ts had hard-coded 2026-09-23 and the page emitted no
//                dateModified at all
//   2026-09-28 · the FAQ answer "Do you train teams..." still called DSP
//                "an AI agency and an AI agents training company" — the
//                pre-15-Sep positioning, three screens below this page's own
//                answer-first definition. Visible copy changed, so the date
//                moves with it (the PR-#26 rule)
//   2026-12-09 · repositioned by owner instruction: the page now presents the
//                AI Brain with its AI Employees (12 then) at the one Mastery price in
//                rupees, on the /mastery visual shell. The hired WhatsApp and
//                phone agents, the USD packages and the Service node left the
//                page; title, description, answer, FAQ and schema all changed
//   2026-12-11 · AI Branding System launch (WEBSITE-CONTENT.md section 4):
//                16 AI Employees, no price anywhere on the page (price box,
//                pay links and the cost FAQ removed), every main button is
//                "Get all 16" → /mastery, "folder" wording replaced by
//                "AI Brain", new title and description
//   2026-12-11 · 18 AI Employees (Brand Strategist, PR & Reputation Manager
//                added): new hero, one card per employee with an example
//                request, "Why they work together", the WhatsApp agents
//                pointer to /pricing, new final action, title and
//                description (WEBSITE-CONTENT.md sections 3 and 6)
export const PAGE_LAST_MODIFIED = '2026-12-11T21:00:00+05:00'
