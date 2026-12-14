// src/app/studio/schema.ts: the JSON-LD for /studio. A WebPage, plus one
// VideoObject per screen recording in studioJobs.ts. A recording gets a node
// only because it carries a real title, poster, upload date and length; a job
// without a recording gets none. No ratings, nothing the page does not show.
import { site } from '@/config/site'
import { STUDIO_JOBS } from '@/data/studioJobs'
import { COURSE_ID } from '@/app/mastery/schema'
import { ORGANIZATION_ID, SCHEMA_CONTEXT, ref, type JsonLd } from '@/lib/schema'
import { OG_IMAGE, PAGE_LAST_MODIFIED, SEO_DESCRIPTION, SEO_TITLE } from './seo'

const URL = `${site.url}/studio`

const videos: JsonLd[] = STUDIO_JOBS.flatMap((job) =>
  job.recording
    ? [{
        '@type': 'VideoObject',
        '@id': `${URL}#video-${job.id}`,
        name: job.recording.title,
        description: job.recording.description,
        thumbnailUrl: `${site.url}${job.recording.poster}`,
        uploadDate: job.recording.uploadDate,
        duration: job.recording.duration,
        embedUrl: `${site.url}/api/video/${job.recording.guid}`,
        publisher: ref(ORGANIZATION_ID),
      }]
    : [],
)

const webPage: JsonLd = {
  '@type': 'WebPage',
  '@id': `${URL}#webpage`,
  url: URL,
  name: SEO_TITLE,
  description: SEO_DESCRIPTION,
  inLanguage: 'en',
  dateModified: PAGE_LAST_MODIFIED,
  primaryImageOfPage: `${site.url}${OG_IMAGE.url}`,
  publisher: ref(ORGANIZATION_ID),
  about: ref(COURSE_ID),
  ...(videos.length ? { video: videos.map((v) => ref(v['@id'] as string)) } : {}),
}

export const studioSchema = { '@context': SCHEMA_CONTEXT, '@graph': [webPage, ...videos] }
