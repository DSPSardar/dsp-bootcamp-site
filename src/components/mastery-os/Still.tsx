// Stills of the 3D stage, one per composition, all rendered by
// scripts/export-os-stills.mjs. The hero is sized by hand because it is the
// page's largest paint; the others are lazy.
export default function Still({ name, w, h }: { name: string; w: number; h: number }) {
  return (
    <picture>
      <source media="(max-width: 900px)" srcSet={`/mastery/os/${name}-480.webp`} />
      <img src={`/mastery/os/${name}.webp`} alt="" width={w} height={h} className="os-still" loading="lazy" decoding="async" fetchPriority="low" />
    </picture>
  )
}

export function HeroStill({ alt = '', first = false }: { alt?: string; first?: boolean }) {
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
