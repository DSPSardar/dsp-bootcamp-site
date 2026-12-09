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
  // Added 9 Dec 2026 (owner instruction): recorded by the student and sent to
  // Sardar on WhatsApp. He gives no name or city on camera, so none is shown.
  { guid: 'a8ec0ab2-8217-45aa-a9b6-aa6814fe98d3', name: 'DSP student', where: 'Built it for his own company',
    built: 'Website and dashboard for his company',
    line: 'Developers in Pakistan and India quoted him a lot of money. He followed Sardar’s website lessons instead, and now builds his company’s website and dashboard himself with AI. He says Sardar kept helping him for two months on a one-week course.', portrait: true },
  // Added 9 Dec 2026 (owner instruction). She gives her name on camera; it is
  // held back until the owner confirms its spelling.
  { guid: 'd888c480-e5d3-4164-b8f9-532ad2169f4d', name: 'DSP student', where: '12 years in EdTech',
    built: 'Upgraded her skills in agentic AI',
    line: 'After twelve years working in EdTech she took the DSP course to upgrade her skills in agentic AI. She says the course, the content, the teacher and the support are amazing, and recommends it.' },
  { guid: 'e50847ea-7fa4-4e26-ae72-1273fec6ae33', name: 'DSP student', where: 'Agentic Master Class',
    built: 'Agents, automation and prompt engineering, applied at work',
    line: 'Came for practical skills — AI agents, automation and prompt engineering — and says the training changed how she works.', portrait: true },
]
