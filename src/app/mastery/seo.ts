// src/app/mastery/seo.ts — the search-facing strings for /mastery, shared by
// the page's `metadata` export (title / description / canonical / OG /
// Twitter) and the JSON-LD graph in ./schema.ts, so the two never drift.
// They live outside page.tsx because Next only allows route exports from a
// page file, and ./schema.ts must not import the page (circular).
import { site, mastery } from '@/config/site'

// Title and description: WEBSITE-CONTENT.md section 6 (AI Branding System
// launch, 11 Dec 2026). page.tsx sets the title with `absolute`, so the root
// layout's '%s | DSP' template does not add a second suffix.
// 1 Jan 2027: the h1 no longer says "course" or "Urdu", so the title and the
// description must (owner).
export const SEO_TITLE = 'DSP AI Agent Mastery: AI Course in Urdu | Digital Services Program'
export const SEO_DESCRIPTION =
  'A course in Urdu and English: build AI-powered business solutions for international clients with an AI Brain and 18 AI Employees. No code needed.'

/** The Course node's description — longer than the meta description, for
 *  the JSON-LD Course and /llms.txt (GEO pass 2026-09-06). Every clause is
 *  visible on the page: the at-a-glance table, the #build section, the tools
 *  row and the "Who is this for" answer. */
export const COURSE_DESCRIPTION =
  `A self-paced AI agent training program taught in an Urdu and English mix. You install your own AI Brain with 18 AI Employees, then across ${mastery.modules} modules and about ${mastery.lectureHours} hours of video lessons build, secure, and deploy an AI agent to a live URL using Claude Code, Model Context Protocol (MCP), APIs, GitHub, and Vercel without prior manual coding experience.`

/** Absolute canonical URL of the landing page. */
export const CANONICAL = `${site.url}${mastery.url}`

/** When the visible page last changed. One constant feeds three places —
 *  the sitemap's `lastModified`, the WebPage node's `dateModified`, and the
 *  "Last updated" byline — so they can never disagree.
 *  Deliberately a fixed date, not `new Date()` (which re-stamps every deploy
 *  and tells Google nothing) and not derived from git at build time (a
 *  metadata-only commit would bump it too). Bump it by hand, to the day the
 *  content change ships:
 *    2027-01-01 · international clients (owner): new h1, one example client
 *                 project replaces the simulator, "What clients buy every
 *                 month", the 18 AI Employees in four groups, the Graduation
 *                 Challenge moved up, four FAQs, "professionals" throughout
 *    2026-12-31 · redesign (owner): the travelling 3D AI Brain, a labelled
 *                 simulator, seven level scenes; new h1 and section order
 *    2026-12-27 · read first (owner): buttons only in the top bar, the price
 *                 box and the final section; hero pill and phone bar removed
 *    2026-12-27 · curriculum in five parts (owner): Build it and go live moves
 *                 before Presence in AI and Get paid; the build path follows
 *    2026-12-27 · page reordered into one story (owner: "it does not make
 *                 sense"): new h1, hero cards removed, demo video moved up,
 *                 the working day folded into Part 1, one 30-day section
 *    2026-12-27 · that block redone as one system in two parts (owner):
 *                 Part 1 the automation system, Part 2 idea to live
 *                 production; no "New" label; larger hero statement
 *    2026-12-26 · AI Integration + AI Automation block after the hero, the
 *                 pill above it, and both terms in the description
 *    2026-12-19 · final two-part copy (owner, same evening): the hero says
 *                 Mastery is a system in two parts and links to each; Part 1
 *                 (your AI workforce) and Part 2 (build it yourself, with the
 *                 six-step build path) are separate sections; student
 *                 stories move below them; the problem section is gone; ten
 *                 FAQs reworded, "Part 1 and Part 2" replaces "certificates"
 *    2026-12-19 · conversion rewrite (owner copy, MASTERY-CONVERSION-COPY.md):
 *                 the page goes to twelve sections with one action, Enrol
 *                 now. New hero and proof strip, student stories moved up
 *                 with Zafar, Romana and Riffat named, ten FAQs (was 25),
 *                 the long comparison tables, the Urdu paragraph, the free
 *                 lessons block and "488 paying students" removed
 *    2026-12-11 · 18 AI Employees and the 15 branding steps (WEBSITE-CONTENT.md
 *                 section 4): new hero label and line, the six-item proof
 *                 strip, Part 1 of "What you get", "Your first 30 days",
 *                 "DSP Mastery vs a typical AI course", the price block and
 *                 the new refund rule (during Module 1, before the AI Brain
 *                 download), nine content FAQs
 *    2026-12-11 · AI Branding System launch (WEBSITE-CONTENT.md section 5):
 *                 hero names the AI Branding System, 16 AI Employees
 *                 throughout, "What you get" in two parts plus credentials,
 *                 the DSP-vs-a-normal-course table above the live one, four
 *                 new FAQs, every main button "Enrol now" → /mastery/enrol
 *                 with "Talk to Zara" second, new title and description
 *    2026-12-10 · owner spec: hero leads with the result, proof strip
 *                 reordered (400+ certificates added), "What you get" block
 *                 added, card payment and dollar amounts removed, the old
 *                 21-certificate proof video and wall taken down, badge
 *                 count corrected to the course data
 *    2026-12-16 · public welcome video replaced: 00-W10, Sardar's nine-minute
 *                 dashboard walkthrough (edited), also the dashboard Start-here video
 *    2026-12-14 · public welcome video replaced again: 00-W09, the
 *                 five-minute avatar video (was 00-W08, which stays AI
 *                 Brain Lesson 1), new poster, video length in copy
 *    2026-12-14 · public welcome video replaced: 00-W08 "AI Brain with
 *                 18 AI Employees" (was 00-W07), video length in copy
 *    2026-12-07 · public welcome video replaced: 00-W07 "Build your AI
 *                 Brain" (was 00-W06), new poster and #welcome copy
 *    2026-12-05 · public welcome video replaced: 00-W06 "Meet your 12 AI
 *                 employees" (was 00-W05), new poster and #welcome copy
 *    2026-09-23 · Day 5 of the 30-day challenge: the freelancer card now
 *                 links "DSP's own agency" to /agents, the commercial page,
 *                 which until then had no link from /mastery
 *    2026-09-21 · #39 (2bcfef1, 17:21 PKT): the instructor section moved
 *                 directly after the curriculum — last of seven /mastery
 *                 copy commits (#36–#39 + the Ustad hero) that shipped
 *                 without this constant moving; corrected in #40
 *    2026-09-19 · e9beb66 "sell the 24/7 AI tutor": the hero and the
 *                 what-you-get block now sell Ustad, the 24/7 AI tutor in
 *                 the student dashboard. The copy shipped 19 Sept 16:15 PKT
 *                 but this constant was not bumped with it, so the sitemap
 *                 still advertised 17 Sept and IndexNow could not see the
 *                 page as changed. Second time the same rule was missed —
 *                 check this constant on every visible-copy PR
 *    2026-09-18 · blog consolidation: the Module 7 free-lesson card named
 *                 a post that was merged away. M07 is "JD + Tools + Loop"
 *                 and the agent loop now lives in what-is-an-ai-agent, so
 *                 that is Module 7's preview; Module 1 ("what an LLM and an
 *                 agent are") moves to the ML/DL/AI post, which absorbed
 *                 the LLM explainer
 *    2026-09-18 · the Pakistan student's card no longer says "the
 *                 bootcamp": the live program was sunset on
 *                 2026-08-30, and the same line renders on `/`,
 *                 where the wording is banned outright
 *    2026-09-16 · Corroboration Day 11: student count corrected to the
 *                 350 figure in entity.studentsEnrolled (was 338)
 *    2026-09-08 · Corroboration Day 3: sixteen modules stated, links to
 *                 /mastery/curriculum and /ai-agent-course-in-urdu
 *    2026-09-05 · Tier A on-page upgrade (question H2s, at-a-glance,
 *                 comparison, Urdu section, running costs, 6 new FAQs)
 *    2026-08-28 · 1b552c5 · M05-L01 replaced with the 17 Aug re-recording */
export const PAGE_LAST_MODIFIED = '2027-01-02T22:00:00+05:00'

// Fixed month names so the byline renders identically on every Node/ICU
// build (toLocaleDateString gives "Sep" on some, "Sept" on others).
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const [y, m, d] = PAGE_LAST_MODIFIED.slice(0, 10).split('-').map(Number)

/** "5 Sept 2026" — the byline under the hero. */
export const PAGE_UPDATED_DISPLAY = `${d} ${SHORT[m - 1]} ${y}`
/** "September 2026" — the "Updated …" note in the hero sub-line. */
export const PAGE_UPDATED_MONTH = `${LONG[m - 1]} ${y}`
