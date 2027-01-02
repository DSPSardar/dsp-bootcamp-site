import { createHash } from 'node:crypto'
import { welcomeVideoId, roadmapVideoId } from '@/lib/mastery/course'

const LIB = process.env.BUNNY_STREAM_LIBRARY_ID
const TOKEN_KEY = process.env.BUNNY_STREAM_TOKEN_KEY

/** Whether the Bunny env vars are present — pages hide players when not
 *  (e.g. a build without secrets). Server-only. */
export const bunnyConfigured = Boolean(LIB && TOKEN_KEY)

/** Site-relative embed path of the public welcome video, or null when it is
 *  not ready or Bunny is not configured — the landing page hides the player
 *  in that case. */
export const welcomeEmbedPath =
  welcomeVideoId?.status === 'ready' && bunnyConfigured ? `/api/video/${welcomeVideoId.guid}` : null

/** Site-relative embed path of the public roadmap video (00-W11), or null when it is not ready. */
export const roadmapEmbedPath =
  roadmapVideoId?.status === 'ready' && bunnyConfigured ? `/api/video/${roadmapVideoId.guid}` : null

/** Bunny GUID of the 76-second 3D film "AI Software House: One Human in the Loop" (3 Jan 2027),
 *  shown in Part 2 of the home page. Not a course lesson, so it is not in course.json. */
export const SOFTWARE_HOUSE_GUID = '19a8a506-abdf-4c8d-a747-2c7bd4766704'

/** Site-relative embed path of the software-house film, or null when Bunny is not configured. */
export const softwareHouseEmbedPath = bunnyConfigured ? `/api/video/${SOFTWARE_HOUSE_GUID}` : null

/** Signed embed URL for Bunny Stream with "Embed view token authentication" enabled.
 *  token = SHA256(token_key + video_id + expires) — valid for `ttlSeconds`. Server-only:
 *  TOKEN_KEY must never reach the client, so only server components and route
 *  handlers may import this module. */
export function signedEmbedUrl(
  videoId: string,
  ttlSeconds = 6 * 60 * 60,
  opts: { preload?: boolean } = {}
): string | null {
  if (!LIB || !TOKEN_KEY) return null // env not configured (e.g. build without secrets) — callers hide the player
  // Round `expires` to a fixed bucket so the URL is identical across re-renders of the
  // same page. WatchTracker calls router.refresh() at 80% watched; a fresh timestamp on
  // every render changed the iframe src and reloaded the player mid-lecture (students saw
  // the video "get stuck" a few minutes in). Still valid for at least `ttlSeconds`.
  const now = Math.floor(Date.now() / 1000)
  const expires = Math.floor(now / ttlSeconds) * ttlSeconds + 2 * ttlSeconds
  const token = createHash('sha256').update(TOKEN_KEY + videoId + expires).digest('hex')
  // `preload` defaults to true for lesson players (students expect instant
  // start); the public marketing embeds pass false so a landing-page visit
  // fetches no video data until play. Never autoplay.
  const q = new URLSearchParams({
    token,
    expires: String(expires),
    autoplay: 'false',
    preload: String(opts.preload ?? true),
    responsive: 'true',
  })
  return `https://iframe.mediadelivery.net/embed/${LIB}/${videoId}?${q}`
}

/** The only videos /api/video may sign for anonymous visitors: the public
 *  marketing embeds on /mastery. Everything else (lesson videos) is signed
 *  per-request inside the authenticated /app pages and must NOT be added
 *  here — this allowlist is what stops the route from becoming an open
 *  signing oracle for the paid course content.
 *  Keep in sync with the GUIDs used in src/app/mastery/page.tsx. */
const PUBLIC_EMBED_GUIDS = new Set(
  [
    welcomeVideoId?.status === 'ready' ? welcomeVideoId.guid : null,
    roadmapVideoId?.status === 'ready' ? roadmapVideoId.guid : null, // roadmap video, Part 2 of /mastery (2 Jan 2027)
    SOFTWARE_HOUSE_GUID, // AI Software House film, Part 2 of the home page (3 Jan 2027)
    'fe8541cb-ba74-43c2-b2b0-7cd7b2d139e3', // student story — Taha, MC Square (13 Dec 2026)
    'e50847ea-7fa4-4e26-ae72-1273fec6ae33', // student story — Agentic Master Class
    'a8ec0ab2-8217-45aa-a9b6-aa6814fe98d3', // student story — website and dashboard for his company
    'd888c480-e5d3-4164-b8f9-532ad2169f4d', // student story — EdTech professional, agentic AI
    '629c74ef-9842-4102-bd70-50c6b9a17137', // Anthropic badges — Mirza Talha Hussain
  ].filter((g): g is string => Boolean(g))
)

export function isPublicEmbed(videoId: string): boolean {
  return PUBLIC_EMBED_GUIDS.has(videoId)
}
