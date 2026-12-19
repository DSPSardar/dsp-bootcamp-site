// The Contact page renders its own header and footer through MasteryShell
// (19 Dec 2026, the /mastery look sitewide), so this layout only passes
// the page through.
export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
