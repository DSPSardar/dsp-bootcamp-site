# C. Critical problems and recommended solutions

Format per item: what is wrong · why it matters · how to fix · what the fixed version looks like · priority (P0 = before any marketing spend; P1 = this quarter; P2 = next).

### C1. The certificate is proof of watching (P0)
**Wrong (VERIFIED):** lessons complete at 80 % watched; no quiz, assignment or gate exists; the capstone form opened when M15 was "complete" and M15 is always open — a day-one student could submit; no admin review screen; nothing writes `mastery_certificates`; the "Rubric" file has no rubric; three capstone definitions.
**Why:** the page promises "a certificate that verifies what you built — not what you watched". The first engineer or employer who asks "how was it marked?" gets no answer. It also leaves the owner doing certificates by hand in Supabase.
**Fix:** J (rubric, procedure, one definition) + the working copy's review screen and gate fix + gates per level (X.2).
**Fixed looks like:** `/verify/DSP-AM-XXXX` shows "Merit, 81/100", the live project, the repo and the twelve checked deliverables.

### C2. "30+ hours" is not true of the course a buyer receives (P0)
**Wrong (VERIFIED by `test:hours`):** 882 live minutes = 14.7 h; the claim counts 11 h of bonus YouTube classes and 22 h of archived lectures.
**Why:** the owner's own rule — one unverifiable claim discredits the page; the schema repeats it to engines.
**Fix:** derive the figure from `course.json`; copy "about 15 hours of lessons today, plus 11 hours of bonus classes"; recording plan to 30 real hours (R).
**Fixed looks like:** `test:hours` (strict by default) passes in CI. **Applied 30 Dec 2026.**

### C3. Eight professional competencies are absent and fifteen only named (P0/P1)
**Wrong (VERIFIED, F):** databases, auth, automated testing, evaluation, logging/observability, production reliability, monitoring/maintenance, client documentation — absent; tool schemas, approvals, permissions, structured outputs, cost — named only. The sales page promises "web app — logins, data and dashboards".
**Why:** this is what the "experienced AI engineer" notices in one scroll of the curriculum.
**Fix:** the ten P0 lessons in F.1; M05 becomes "Websites and Web Apps"; M11/M12/M13 gain the L6 lessons.
**Fixed looks like:** 20+ of 27 competencies with a lesson *and* a graded artefact.

### C4. Unverifiable credentials sit in the highlight position (P0)
**Wrong (VERIFIED):** "Harvard University" chip and "Google and Claude verified AI trainer" appear three times with no link; the two linkable credentials (Gemini Certified Educator; Google/Kaggle) are never shown in copy; Skilljar badge links are dead (academy moved).
**Fix:** M.0 table; swap visible and verifiable; link academy.claude.com.

### C5. Proof chips do not match their sources (P0)
**Wrong (VERIFIED):** 4,377 leads is a 90-day reading (30 Nov 2026) wearing an "in 6 months" chip; "400+ certified" and "at least 10 companies" are owner-word figures with no date or source; 537 enrolled is not shown.
**Fix:** K §02; `distribution`/`agency.proof` entries carry `highlight` only when the period in `source` supports it; add a build-time check that a `proofPeriod` chip renders only on entries whose `period` covers six months.

### C6. The sales page hides the product and the action (P1)
**Wrong (VERIFIED):** 15,062/25,108 px; price at 83 %; first in-flow Enrol at ≈12,900 px; two-part idea stated five times; curriculum collapsed at 8,235 px; "Pricing" nav link goes elsewhere.
**Fix:** K (copy), L (design), P (sequence). Requires the four owner-rule changes in K.0.

### C7. Checkout gives no trust and no international path (P1)
**Wrong (VERIFIED):** pay-first to a bank account and a personal-name JazzCash wallet, upload a screenshot, no verification SLA; 13-country dropdown with no card/international rail.
**Fix:** state the SLA; company-name wallet where possible; one international option (or "WhatsApp us" with a real process); refund and a student quote on the enrol page.

### C8. Three lessons carry content that must not reach students as-is (P0)
**Wrong (VERIFIED by E1/E2):** the M12 recording's lower-third shows the private phone number; M16-L01 contains ranking-guarantee language ("number one… I promise", "100 % results") and demos the founder's private system; an M03 title says "Handled by Skydive".
**Fix:** re-export M12 without the lower-third; cut or re-record the M16 segments and change the outcome to "measured presence, no ranking guaranteed"; fix the title.

### C9. Progression inversions (P1)
**Wrong (VERIFIED):** RAG (04) before the first agent (05); Websites (10) publish via GitHub before Git (11); Levels 3–4 builds imply servers before coding is taught.
**Fix:** D.0 — re-scope M09 to rungs 1–3; teaching order M04 → M06 → M05; label L1–L4 builds "prototype inside Claude".

### C10. Running project drift (P1)
**Wrong (VERIFIED):** café in `course.json.project`, M04/M05/M06/M09/M14 builds and vault; "a real business" in M07's new lecture; capstone says "not the café".
**Fix:** one rule — the student's own business from the Idea Filter; café only as the worked demo. **Applied 30 Dec 2026** in data, pages and the M07 reference prompt header; the recorded lectures still demo the café, which is the intended use.

### C11. M10 (badge module) is 20 minutes of 2025 explainers, one duplicated (P1)
**Fix:** re-record per D Level 4; move the badge to the level gate.

### C12. Support is promised but unstructured (P1)
**Wrong (VERIFIED):** supervisor responsibilities not written; schema comment says 12 months; the 30-day table is brand-only.
**Fix:** N (roles, day plan, assessments, struggling-student playbook).

### C13. Tutor index has no transcripts (P2)
**Wrong (VERIFIED):** `tutor-index.json` holds vault and summaries only; one VTT and one transcript exist on disk.
**Fix:** run the existing mlx_whisper pipeline across live lessons; index chunks with timestamps; captions on Bunny as a side effect.

### C14. Housekeeping defects (P2)
Three promised downloads with no file; decks listed both live and archived; ElevenLabs deck in M08; `_Client-Acquisition-Kit` duplicates; docs URLs; "SEO Win Score" undefined; `supabase` 12-month comment (fixed); `price_usd` (fixed); two "Coming soon" lessons visible to students.
