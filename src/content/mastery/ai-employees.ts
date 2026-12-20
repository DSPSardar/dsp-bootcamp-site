// src/content/mastery/ai-employees.ts: one job line and one example request per
// AI Employee, keyed by the name in ai-brain.json. Shared by /ai-employees
// (cards and schema) and the /mastery employee grid, so the two pages can
// never describe an employee differently.
//
// Each employee's job line (WEBSITE-CONTENT.md 2, "The 18 AI Employees") and
// one example request (WEBSITE-CONTENT.md 3, "The team"), keyed by the name in
// ai-brain.json. A name with no entry here stops the build of every page that reads it.
export const EMPLOYEE_DETAIL: Record<string, { job: string; say: string }> = {
  'Outreach Expert': { job: 'finds the right prospects and drafts the first message.', say: 'Find 20 restaurants in my city and draft a first message.' },
  'Competitor Analyst': { job: 'studies your competitors and shows the gap you can win.', say: 'Study my top three competitors and show me the gap.' },
  'Proposal Writer': { job: 'turns a call into a clear proposal with a price.', say: 'Turn my call notes into a proposal with a price.' },
  'Follow-up Manager': { job: 'tracks every lead and drafts the next message, so nobody is forgotten.', say: "Who haven't I replied to this week?" },
  'Brand Strategist': { job: 'sets your mission, values, positioning, story and names, and checks every quarter that the brand still matches.', say: 'Write my mission, values and positioning.' },
  'Content Creator': { job: 'posts, scripts, captions and emails in your voice.', say: "Write this week's five posts in my voice." },
  'Social Growth Strategist': { job: 'what to post, when, and why.', say: 'What should I post this month, and when?' },
  'YouTube Growth Strategist': { job: 'video ideas, titles, descriptions and thumbnails.', say: 'Give me a title and thumbnail idea for this video.' },
  'Ads Reviewer': { job: 'reads your ad results and says what to stop, keep and test.', say: 'Read my ad results and tell me what to stop.' },
  'SEO & AI Search Specialist': { job: 'helps you get found on Google, Google Maps, and in answers from ChatGPT, Gemini and Perplexity, and runs your Presence in AI loop every week.', say: 'How do I show up when people ask ChatGPT about my service?' },
  'PR & Reputation Manager': { job: 'replies to reviews, writes press releases, tracks what people say about you, and drafts crisis replies.', say: "Reply to this week's Google reviews." },
  'Brand Designer': { job: 'your logo, colours and brand rules, kept in one place.', say: 'Set my colours, fonts and logo rules.' },
  'Poster Designer': { job: 'clean, on-brand posters and social graphics.', say: 'Make a clean poster for my new offer.' },
  'Video Editor': { job: 'turns raw recordings into clean videos and short clips.', say: 'Cut this recording into three short clips.' },
  'Personal Assistant': { job: 'plans your day and prepares you for meetings.', say: 'Plan my day and prepare me for my 3 pm meeting.' },
  'Customer Support': { job: 'drafts replies to questions and complaints.', say: 'Draft a reply to this complaint.' },
  'Software Engineer': { job: 'builds your website, apps and tools, with a full dev team behind it.', say: 'Build a booking app with an admin dashboard for my business.' },
  'Presentation Designer': { job: 'turns notes into a clear slide deck.', say: 'Turn these notes into a 10-slide deck.' },
}
// The job lines are written to follow the name ("Outreach Expert: finds…").
// On a card the line stands alone, so its first letter is capitalised.
export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
