// The brain as a still, sized by hand rather than by next/image: four sections
// show it, so one URL per screen size means one download for the whole page.
// Both files come out of scripts/export-os-stills.mjs.
export default function HeroStill({ alt = '', first = false }: { alt?: string; first?: boolean }) {
  return (
    <>
    {/* React does not preload an <img> inside <picture>; without this the browser queues it behind the scripts */}
    {first && <link rel="preload" as="image" href="/mastery/os/hero-480.webp" media="(max-width: 900px)" fetchPriority="high" />}
    {first && <link rel="preload" as="image" href="/mastery/os/hero-1120.webp" media="(min-width: 901px)" fetchPriority="high" />}
    <picture>
      <source media="(max-width: 900px)" srcSet="/mastery/os/hero-480.webp" />
      <img src="/mastery/os/hero-1120.webp" alt={alt} width={1120} height={960} className="os-still" decoding="async" loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} />
    </picture>
    </>
  )
}
