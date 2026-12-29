# P. Conversion optimisation strategy — honest, measurable, no urgency tricks

## P.0 Where conversions are lost today (JUDGMENT from K1 evidence)

1. **The buyer cannot find the price or the action.** Price at 83 % of a 31-screen page; first in-flow Enrol at ≈12,900 px; the sitewide "Pricing" link goes to agency pricing.
2. **The page restates instead of advancing.** The two-part idea five times; the install steps three to four times; the support promise four times. A reader who understood at the top is still being told at the bottom.
3. **Proof that cannot be checked weakens proof that can.** Two unlinked headline credentials and two chips that do not match their sources sit beside genuinely strong, dashboard-sourced numbers.
4. **Checkout asks for trust before it gives any.** Pay first to a bank account and a personal-name wallet, upload a screenshot, no stated verification time, no card or international option for the "working abroad" segment the page targets.
5. **The strongest asset is hidden.** The curriculum and the portfolio outcome are the product; both sit in a collapsed accordion 8,000 px down.

## P.1 Funnel and the metric for each step

GA4 events already exist (`enrol_click`, `whatsapp_click` with `section` and `location`; `begin_enrol`). Add two: `price_view` (price box 50 % visible) and `enrol_submit` (form submitted) so the funnel reads:

`/mastery` view → video play → price_view → enrol_click (by section) → /mastery/enrol view → enrol_submit → approved (admin) → first lesson complete → AI Brain installed (day 5) → Level 1 gate.

Report weekly; the first three ratios tell which of the five losses above is biggest for *this* audience rather than guessing.

## P.2 The changes, ranked by expected effect ÷ effort

| # | Change | Effect | Effort | Owner rule touched |
|---|---|---|---|---|
| 1 | Move the demo video under the proof strip; show its length | High | Hours | Section order |
| 2 | Add "See the price ↓" in the hero and one Enrol after the stories | High | Hours | Read-first |
| 3 | Fix every unverifiable claim (K1 claims table): link or remove | High (trust) | Days + owner inputs | None |
| 4 | Show 537 enrolled with date; drop "400+"/"at least 10" from the strip | Medium | Hours | Proof wording |
| 5 | Replace "30+ hours" with the honest figure | Medium (trust) | Hours | None |
| 6 | Enrol page: state the verification SLA, show the refund rule and one student quote, add "paying from abroad? WhatsApp us" and, when possible, one card/international rail | High for diaspora | Days–weeks | None |
| 7 | Seven levels open on the page; curriculum accordion under them | Medium | Day | Curriculum collapsed |
| 8 | Cut the page to ≤ 18 phone screens (L.1) | Medium | Days | Section order |
| 9 | Student cards: equal heights, custom controls, one outcome line each (consented) | Low–medium | Day | None |
| 10 | FAQ: add the four buyer objections (K §15) | Medium | Hour | FAQ fixed at ten |
| 11 | Showcase page with live student projects | High (long-term) | Weeks | None |
| 12 | Urdu-script page `/mastery/urdu` | Medium (new segment) | Week | None |

## P.3 Testing plan (one variable at a time; the audience is small, so use sequential two-week periods rather than A/B splits unless traffic allows)

- **Period 1:** changes 1–2 (order + soft CTAs). Metric: video plays per view; price_view per view; enrol_click per view.
- **Period 2:** changes 3–5 (claims). Metric: enrol_click → enrol_submit (trust shows up here), WhatsApp question volume about "is this real?".
- **Period 3:** change 6 (checkout). Metric: enrol_submit per /enrol view; share of foreign-country submissions.
- **Period 4:** changes 7–8 (levels + length). Metric: scroll depth to price; time to first enrol_click.

Decide by direction and size, not p-values; write the result in the changelog so decisions are not re-litigated.

## P.4 What we will not do

Countdown timers, fake seat counts, "price rises Friday", income screenshots, testimonials without consent, stars without reviews, "as seen on" without a link. These would also contradict CLAUDE.md's locked rules, and the audience — Pakistani SMB owners and professionals abroad — is more sceptical of these than any other.

## P.5 WhatsApp as a conversion channel (the real one)

Most buyers will talk to Zara before paying. Give her (the JD in Agent Hub) the K-copy answers to the fourteen FAQs, the verification SLA, the refund rule verbatim and the graduation definition, so the WhatsApp conversation and the page never disagree. Track `whatsapp_click` by section to see which section raises the question.
