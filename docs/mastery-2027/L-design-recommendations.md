# L. Desktop and mobile design recommendations — /mastery

All measurements are from K1 (30 Dec 2026). The V4 colour ruling (one navy background, terracotta accent, bands as thin tints) is kept; these are changes within it.

## L.1 Length and rhythm (the biggest problem)

| Measured (VERIFIED) | Target |
|---|---|
| 15,062 px desktop / 25,108 px mobile (≈31 phone screens) | ≤ 9,000 px desktop / ≤ 15,000 px mobile (≈18 screens) |
| Price box at 12,443 px (83 % down) | ≤ 60 % down; a "See the price ↓" link in the hero |
| First in-flow Enrol at ≈12,900 px | After the student stories (~55 %) and in the price box |
| Demo video at 2,700 px | Directly under the proof strip |

How the length comes out: the Integration/Automation block (1,617 px) becomes a 300-px definition strip; the 28-card employee grid becomes a three-column name grid (~500 px); the two tables (30 days, comparison) become single-column cards on mobile; the "who it's for" six cards become one line of six chips above the stories; the FAQ moves to 14 compact rows with 44-px tap targets.

## L.2 Hierarchy

- One element is the largest on the page: the h1. The 104-px "AI Integration. AI Automation." display line is reduced to a section h2 or removed (K1: the largest text on the page is in section 3).
- Three type faces, not four: Instrument Serif for h1/h2, Inter for everything else, mono eyebrows dropped (12-px spaced capitals wrap badly on mobile). Urdu lines in Noto Nastaliq Urdu with `lang="ur"`.
- Sections alternate *one* of two treatments only: plain, or thin tint. Every third section carries a visual (video, grid, table) so the eye has landmarks.

## L.3 Colour and the CTA

Everything important is terracotta today (chips, numbers, eyebrows, links, buttons), so the button does not stand out. Keep terracotta for filled buttons (site rule) and move the *proof numbers and chips* to white/`--fg` with a terracotta hairline. Links keep `--t-accent-text`. The button is then the only solid terracotta block in any viewport.

## L.4 Navigation

- The two stacked navs cost 136 px of every desktop viewport. Collapse the sitewide header to a single line with the logo and "Talk to Zara" once the user scrolls; the page bar stays sticky.
- The sitewide "Pricing" link (agency pricing) is a trap on this page: label it "Agency pricing" in this context or hide it on `/mastery`.
- Sticky bar on mobile is good; add the price-box anchor as its second link.

## L.5 Mobile specifics (375 px)

- 25 of 56 tap targets < 44 px: FAQ `<summary>` rows (27 px) → 48 px min-height; the "See your 18 AI Employees ↓" link → button-sized.
- Tables that side-scroll inside a 375-px viewport (580 px and 900 px wide) → stacked cards under 600 px; keep the table markup for ≥ 600 px.
- Focus ring: replace the default blue `outline: auto` with a 2-px `--t-accent-text` ring plus offset; visible on navy.
- Lighthouse contrast failure in the employee feed aside → raise the text to `--fg` at 15 px.
- Video facade: show "9 min · captions" and a custom play control; student cards get the same custom controls and equal heights (fixed 9:16 frame with letterboxing for the landscape one).

## L.6 Performance (field INP 219 ms on mobile)

Lab scores are 100; the field INP failure is the one real problem. Likely causes: 953 DOM nodes, scroll-driven reveal observers, and the SARDAR launcher chunk loading after hydration. Actions: cut DOM nodes with the shorter page; load the launcher only after first interaction *and* an idle window; remove `[data-reveal]` on `/mastery` (the page is content, not a show); audit the 50 KiB unused JS (two first-party chunks) and the non-composited animation (likely the pulsing CTA ring).

## L.7 Components to add

- **Level rail** (7 steps, current one lit) — reused on `/mastery`, `/mastery/curriculum` and `/app`.
- **Proof cell with source** — figure, line, chip, and a small "source" link; one component so attribution is never forgotten.
- **Deliverable chips** (12) — for the Graduation section and the showcase.
- **Honesty label** — a tiny tag "Demo / Prototype / Production / Delivered" for every project card.

## L.8 What not to change

The navy ground, the serif headings, the facade pattern for video, the native `<details>` accordions (keyboard-operable), the noindex enrol page, the single price.
