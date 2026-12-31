// The four teams of the AI Brain, as TEAMS.md in the AI Brain defines them
// (members in work order). /mastery shows these; ai-brain.json still groups the
// same 18 names in three for the other pages. page.tsx stops the build if a name
// here is not in the pack or the count is not the pack's.
export type Team = { key: string; name: string; outcome: string; employees: readonly string[] }
export const TEAMS4: readonly Team[] = [
  { key: 'attention', name: 'Get Attention', outcome: 'Create content and attract potential customers.',
    employees: ['Brand Strategist', 'SEO & AI Search Specialist', 'Social Growth Strategist', 'YouTube Growth Strategist', 'Content Creator', 'Poster Designer', 'Video Editor', 'Ads Reviewer'] },
  { key: 'clients', name: 'Get Clients', outcome: 'Research opportunities, follow up and prepare proposals.',
    employees: ['Competitor Analyst', 'Outreach Expert', 'Follow-up Manager', 'Proposal Writer'] },
  { key: 'deliver', name: 'Deliver the Work', outcome: 'Build professional solutions and deliver client projects.',
    employees: ['Brand Designer', 'Software Engineer', 'Presentation Designer'] },
  { key: 'run', name: 'Run the Business', outcome: 'Manage customers, communication and daily operations.',
    employees: ['Customer Support', 'PR & Reputation Manager', 'Personal Assistant'] },
]
/** The ten roles inside the Software Engineer (Skills/dev-team/SKILL.md). Roles, not employees. */
export const DEV_ROLES: readonly [string, string][] = [
  ['Requirements Analyst', 'The specification'],
  ['Architect', 'The architecture and the task list'],
  ['Database Engineer', 'The schema, migrations and seed data'],
  ['Backend Developer', 'A working, tested API'],
  ['Frontend Developer', 'Working screens, with screenshots'],
  ['QA Tester', 'The test report'],
  ['Code Reviewer', 'The review'],
  ['Security Checker', 'The security report'],
  ['Deploy Engineer', 'The deployment notes and the live link'],
  ['Docs Writer', 'The README, the owner guide and the support notes'],
]
