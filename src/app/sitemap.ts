// app/sitemap.ts — includes all company pages and ALL blog posts.
//
// lastmod honesty (2026-09-10): every entry used to be `new Date()`, so each
// build told Google that all 72 URLs had changed this second. A sitemap whose
// lastmod is always "now" carries no signal, and crawlers discount the field
// entirely — which is the opposite of what a new page needs. Dates below are
// the real content-change dates: guides carry their own `updated` from the
// registry, blog posts their refit date, and the static pages the day their
// source last changed. Bump a date only when the page's content actually
// changes.
//
// Priorities (AI-crawler pass, 2026-09-06): the homepage is 1.0/daily, the
// educational product (/mastery) and the agency hub next, then the
// company pages. /academy is NOT listed: it is a 301 to /mastery
// (next.config.ts) and a redirecting URL in a sitemap only produces a
// Search Console error — /mastery is the entry that carries that intent.
import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'
import { getPostRefit } from '@/content/post-refits'
import { agency, liveGuides } from '@/config/site'
import { PAGE_LAST_MODIFIED as MASTERY_LAST_MODIFIED } from '@/app/mastery/seo'
import { PAGE_LAST_MODIFIED as FOUNDER_LAST_MODIFIED } from '@/app/sardar-ghaffar/seo'
import { PAGE_LAST_MODIFIED as SARDAR_LAST_MODIFIED } from '@/app/sardar/seo'
import { SARDAR_ENABLED } from '@/components/sardar/config'
import { PAGE_LAST_MODIFIED as AGENTS_LAST_MODIFIED } from '@/app/agents/seo'
import { PAGE_LAST_MODIFIED as AI_EMPLOYEES_LAST_MODIFIED } from '@/app/ai-employees/seo'
import { PAGE_LAST_MODIFIED as AI_BRAIN_LAST_MODIFIED } from '@/app/ai-brain/seo'
import { PAGE_LAST_MODIFIED as STUDIO_LAST_MODIFIED } from '@/app/studio/seo'
import { PAGE_LAST_MODIFIED as ABOUT_LAST_MODIFIED } from '@/app/about/seo'
import { PAGE_LAST_MODIFIED as PRICING_LAST_MODIFIED } from '@/app/pricing/seo'

const SITE = 'https://www.digitalservicesprogram.com'

/** Real content-change dates for the two pages whose content moves with the
 *  rest of the site rather than with their own file. */
// `/` moved 2026-09-23: §09 "What you build" now links the agents DSP runs
// for clients to /agents — the commercial page had no link from the
// homepage body at all. Before that, 2026-09-18: the fundamentals reading
// block (§13) added eight blog links to a page that previously linked none.
// 2026-12-15: THE ANSWER section links to /studio.
const HOME_UPDATED = '2026-12-15'
// `/blog` moved 2026-09-18 with the consolidation: the index lists 12 posts
// instead of 43, six of them with rewritten excerpts. `/` does not move —
// its reading block links the eight pillars, and all eight survived.
const BLOG_UPDATED = '2026-10-10'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: new Date(HOME_UPDATED), changeFrequency: 'daily', priority: 1 },
    // Real content-change date (see PAGE_LAST_MODIFIED). /mastery/enrol is
    // deliberately NOT listed: it is noindex (checkout page) and a sitemap
    // entry for a noindex URL only produces a Search Console error.
    { url: `${SITE}/mastery`, lastModified: new Date(MASTERY_LAST_MODIFIED), changeFrequency: 'weekly', priority: 0.95 },
    // Evergreen explainer of the sunset Agentic Lab — stays indexed, but
    // it is a history page now, not a priority landing page.
    { url: `${SITE}/academy/bootcamp`, lastModified: new Date('2026-08-30'), changeFrequency: 'monthly', priority: 0.5 },
    // Real content-change date (see src/app/ai-employees/seo.ts): the same
    // constant the page's WebPage node reports as dateModified.
    { url: `${SITE}/ai-brain`, lastModified: new Date(AI_BRAIN_LAST_MODIFIED), changeFrequency: 'weekly', priority: 0.95 },
    // The AI Brain at work: real jobs, the map, the 15 steps (src/app/studio/seo.ts).
    { url: `${SITE}/studio`, lastModified: new Date(STUDIO_LAST_MODIFIED), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/ai-employees`, lastModified: new Date(AI_EMPLOYEES_LAST_MODIFIED), changeFrequency: 'weekly', priority: 0.95 },
    ...agency.employees.map((e) => ({
      url: `${SITE}/ai-employees/${e.id}`,
      lastModified: new Date('2026-09-09'),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    // Real content-change date (see src/app/pricing/seo.ts): the same
    // constant the page's WebPage node reports as dateModified. Was
    // hard-coded 2026-08-30.
    { url: `${SITE}/pricing`, lastModified: new Date(PRICING_LAST_MODIFIED), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/agents/restaurant-ai`, lastModified: new Date('2026-08-30'), changeFrequency: 'weekly', priority: 0.9 },
    // Real content-change date (see src/app/agents/seo.ts): the same constant
    // the page's WebPage node reports as dateModified.
    { url: `${SITE}/agents`, lastModified: new Date(AGENTS_LAST_MODIFIED), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/channelops`, lastModified: new Date('2026-08-30'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/agents/case-studies`, lastModified: new Date('2026-08-30'), changeFrequency: 'monthly', priority: 0.7 },
    // Real content-change date (see src/app/about/seo.ts): the same constant
    // the page's AboutPage node reports as dateModified. Was hard-coded
    // 2026-09-10 while the page kept changing.
    { url: `${SITE}/about`, lastModified: new Date(ABOUT_LAST_MODIFIED), changeFrequency: 'monthly', priority: 0.8 },
    // The founder's entity page (Entity Lock, 2026-09-06) — byline target sitewide.
    { url: `${SITE}/sardar-ghaffar`, lastModified: new Date(FOUNDER_LAST_MODIFIED), changeFrequency: 'monthly', priority: 0.7 },
    // /sardar — the voice AI Employee demo and answer page (25 Sep: third
    //   commercial surface, so weekly/0.9 like the other two).
    ...(SARDAR_ENABLED ? [{ url: `${SITE}/sardar`, lastModified: new Date(SARDAR_LAST_MODIFIED), changeFrequency: 'weekly' as const, priority: 0.9 }] : []),
    { url: `${SITE}/blog`, lastModified: new Date(BLOG_UPDATED), changeFrequency: 'daily', priority: 0.9 },
    // Original research, collection end (Corroboration Engine, Day 6).
    { url: `${SITE}/survey`, lastModified: new Date('2026-09-10'), changeFrequency: 'weekly', priority: 0.8 },
    // Query-shaped guides (Corroboration Engine) — live entries of site.ts `guides`.
    ...liveGuides.map((g) => ({
      url: `${SITE}${g.path}`,
      lastModified: new Date(g.updated),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    { url: `${SITE}/contact`, lastModified: new Date('2026-07-20'), changeFrequency: 'monthly', priority: 0.5 },
  ]

  // Refit posts (src/content/post-refits.ts) carry their refit date — the
  // same one their BlogPosting.dateModified and visible byline show.
  const postPages: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: new Date(getPostRefit(p.slug)?.updated ?? p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...postPages]
}
