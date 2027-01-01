// The one site menu (owner, 1 Jan 2027: every page the same, back and forward
// from any page). The company header, the blog header and the /mastery menu
// all read this list; scripts/check-nav-links.mjs stops the build if one of
// them keeps its own copy.
export const SITE_NAV: readonly { label: string; href: string }[] = [
  { label: 'AI Brain', href: '/ai-brain' },
  { label: 'AI Employees', href: '/ai-employees' },
  { label: 'Mastery', href: '/mastery' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Case Studies', href: '/agents/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
]
