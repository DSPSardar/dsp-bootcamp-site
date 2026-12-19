// src/app/mastery/students.ts — real student builds shown on /mastery, as data.
//
// Every entry is a student who appears ON CAMERA in the video that sits
// beside their card (the same recordings are lessons inside Module 15).
// Rules, from the Tier A spec §7: only real builds, and a name only with the
// student's consent — otherwise "DSP student". `built` and `line` may say
// nothing the student does not say on camera; do not add a stack, a URL or
// a number that has not been verified with them. To add a card: get consent,
// upload the video to Bunny, and append an entry.
export type StudentBuild = {
  /** Bunny video GUID — the card embeds /api/video/<guid>. Omit it when the
   *  recording is not on Bunny: the card then shows as text only, never as a
   *  dead player (two story videos were found deleted from Bunny on 9 Dec 2026). */
  guid?: string
  name: string
  where: string
  /** What they built or earned, in a few words (card label). */
  built: string
  /** Their story in one sentence, as told on camera. */
  line: string
  /** 9:16 recording. */
  portrait?: boolean
}

export const STUDENT_BUILDS: readonly StudentBuild[] = [
  // Order and wording: owner copy, 19 Dec 2026 (MASTERY-CONVERSION-COPY.md,
  // section 3). Zafar, Romana and Riffat agreed to be named (owner, 19 Dec
  // 2026); their cards were "DSP student" until then. Each `line` is the copy
  // file's sentence, word for word.
  { guid: 'a8ec0ab2-8217-45aa-a9b6-aa6814fe98d3', name: 'Zafar', where: 'Working professional',
    built: 'Website and dashboard for his company',
    line: 'Built his company’s website and dashboard himself, after developers quoted him high prices.', portrait: true },
  { guid: 'd888c480-e5d3-4164-b8f9-532ad2169f4d', name: 'Romana', where: 'UAE',
    built: 'Upgraded her skills in agentic AI',
    line: '12 years in EdTech, upgraded to agentic AI.' },
  { guid: 'e50847ea-7fa4-4e26-ae72-1273fec6ae33', name: 'Riffat', where: 'Saudi Arabia',
    built: 'Agents, automation and prompt engineering, applied at work',
    line: 'Applies AI agents, automation and prompt engineering at work.', portrait: true },
  // Taha's own edited video, sent to Sardar on WhatsApp (added 13 Dec 2026).
  // He gives his name, company and both client builds on camera; every claim
  // below is said or shown in the video. Text kept as it was.
  { guid: 'fe8541cb-ba74-43c2-b2b0-7cd7b2d139e3', name: 'Taha', where: 'Founder and CEO, MC Square',
    built: 'Booking systems and AI portals for real clients',
    line: 'Taha runs MC Square, a startup that builds websites, AI portals and booking systems. He shows a live booking system with a dashboard for ATW Tour & Travels and a factory portal for Hawk Batteries. He says Sir Ghaffar of DSP gave him the right direction at the right time, AI, and that the rest is hard work and learning.', portrait: true },
]
